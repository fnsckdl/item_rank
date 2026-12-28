import { Garu } from "garu-ko";
import { restoreSpacing } from "garu-ko/text";
import { APPS, GOODS, isShortThing } from "./goods.ts";

// Reads an idea the way Korean grammar builds it: morphemes, then clauses, then the
// thing itself. "외국인 유학생에게 방을 구해주는 업체" is a 업체 that 구하(다) 방, for 유학생.
const garu = await Garu.load();

interface Noun {
  text: string;
  start: number;
  role: "object" | "subject" | "adverbial" | "of" | "topic" | "bare";
}

interface Clause {
  nouns: Noun[];
  adverbs: string[];
  /** 마르, 수리하: the dictionary form without 다. */
  verb: string;
  /** 수리 in 수리하다, 안전 in 안전하다. */
  verbNoun: string | null;
  /** 안전하다 tells what something is like, 수리하다 what is done. */
  quality: boolean;
  negative: boolean;
  /** Ends describing what follows (는, 은) rather than joining the next clause (고, 어도). */
  modifies: boolean;
  start: number;
  end: number;
}

export interface Sentence {
  text: string;
  clauses: Clause[];
  /** Nouns after the last clause: the thing itself comes last. */
  tail: Noun[];
}

const NOUNS = new Set(["NNG", "NNP", "NR", "SL", "SN", "SH", "XR", "XPN", "NNB", "NP",
  "IC", // 아이 is read as a cry
]);
const ROLES: Record<string, Noun["role"]> = {
  JKO: "object", JKS: "subject", JKB: "adverbial", JKG: "of", JX: "topic", JC: "bare",
};
// Endings on a noun that name no part of the thing: 왼손잡이용, 사람들끼리.
const LOOSE_SUFFIX = new Set(["들", "끼리", "용", "씩", "별", "님"]);

// Plain verbs for work that markets call by a noun.
const VERB_JOBS: Record<string, string> = {
  고치: "수리", 빨: "세탁", 치우: "청소", 꿰매: "수선", 빌리: "대여", 빌려주: "대여", 돌보: "돌봄",
};

const memory = new Map<string, Sentence>();
const MEMORY_LIMIT = 20_000;

export function parse(text: string): Sentence {
  const seen = memory.get(text);
  if (seen) return seen;

  const clauses: Clause[] = [];
  let nouns: Noun[] = [];
  let adverbs: string[] = [];
  let verb: Omit<Clause, "nouns" | "adverbs" | "modifies"> | null = null;
  let denied = false;
  let opening = -1; // where 안, 못 or 한 (한 손으로) began the clause
  // The analyzer gives every morpheme the span of its whole word.
  let word = -1;

  const close = (modifies: boolean) => {
    if (!verb) return;
    const start = Math.min(verb.start, opening < 0 ? verb.start : opening, ...nouns.map((n) => n.start));
    clauses.push({ ...verb, nouns, adverbs, modifies, start });
    nouns = [];
    adverbs = [];
    verb = null;
    denied = false;
    opening = -1;
    word = -1;
  };

  const analysis = garu.analyze(text);
  const tokens = (Array.isArray(analysis) ? analysis[0] : analysis).tokens;
  for (const [i, token] of tokens.entries()) {
    // An idea never ends in a particle: 지+도 at the end is 지도.
    if (i === tokens.length - 1 && token.pos.startsWith("J") && nouns.at(-1)?.start === token.start && !/[을를이가의]$/.test(token.text)) {
      nouns.at(-1)!.text += token.text;
      continue;
    }
    const { text: form, pos, start, end } = token;
    // 약 is read as "about", which no idea means by it.
    if (NOUNS.has(pos) || (pos === "MM" && form === "약")) {
      if (verb) close(false);
      const last = nouns.at(-1);
      // Parts written together are one word: 층간+소음, 밀+키트.
      if (last && word === start && last.role === "bare") last.text += form;
      else nouns.push({ text: form, start, role: "bare" });
      word = start;
    } else if (pos === "XSN") {
      // Only of its own word, 시간 재는, and as it is written: 지붕재 is read as 지붕+째.
      const noun = nouns.at(-1);
      if (noun?.start === start && !LOOSE_SUFFIX.has(form)) {
        const written = text.slice(start, end);
        noun.text = written.startsWith(noun.text) ? written.slice(0, noun.text.length + form.length) : noun.text + form;
      }
      if (LOOSE_SUFFIX.has(form)) word = -1;
    } else if (/^[ㄱ-ㅎ]$/.test(form) && pos.startsWith("J") && nouns.length > 0) {
      nouns.at(-1)!.text = text.slice(start, end); // 펜슬 is no shortened 펜스를
    } else if (ROLES[pos]) {
      if (nouns.length > 0) nouns.at(-1)!.role = ROLES[pos];
      word = -1;
    } else if (pos === "MAG" || pos === "MAJ") {
      if (verb) close(false);
      if (form === "안" || form === "못") {
        denied = true;
        if (opening < 0) opening = start;
      }
      else adverbs.push(form);
    } else if (pos === "MM") {
      if (verb) close(false);
      if (opening < 0) opening = start;
    } else if (pos === "XSV" || pos === "XSA") {
      const noun = nouns.pop();
      if (noun) verb = { verb: noun.text + form, verbNoun: noun.text, quality: pos === "XSA", negative: denied, start: noun.start, end };
    } else if (pos === "VV" || pos === "VA") {
      if (verb) close(false);
      verb = { verb: form, verbNoun: VERB_JOBS[form] ?? null, quality: pos === "VA", negative: denied || form === "없", start, end };
    } else if (pos === "VX" && verb) {
      if (form === "않" || form === "못하") verb.negative = true;
      verb.end = Math.max(verb.end, end);
    } else if (pos === "ETM" && verb) {
      verb.end = Math.max(verb.end, end);
      close(true);
    } else if ((pos === "EC" || pos === "EF" || pos === "ETN") && verb) {
      verb.end = Math.max(verb.end, end);
    }
  }
  if (verb) close(false);

  const sentence = { text, clauses, tail: nouns };
  if (memory.size >= MEMORY_LIMIT) memory.clear();
  memory.set(text, sentence);
  return sentence;
}

/** 스쿠버다이빙 and 블로그글쓰기 are nouns in a row, so no spaces are missing around a particle or an ending. */
function isCompound(word: string): boolean {
  const { clauses, tail } = parse(word);
  return clauses.length === 0 && tail.length === 1 && tail[0].text === word;
}

const single = new Map<string, boolean>();

/** 우두머리 and 드라이브 are words of their own, not a kind of 머리 or 라이브. */
export function isOneNoun(word: string): boolean {
  let one = single.get(word);
  if (one === undefined) {
    const analysis = garu.analyze(word);
    const { tokens } = Array.isArray(analysis) ? analysis[0] : analysis;
    one = tokens.length === 1 && NOUNS.has(tokens[0].pos);
    if (single.size >= MEMORY_LIMIT) single.clear();
    single.set(word, one);
  }
  return one;
}

/** Whether a word, or the word before its particle, is one we know. */
function isKnown(word: string): boolean {
  const bare = word.replace(/(을|를|이|가|은|는|와|과|으로|로|에서|에|의)$/, "");
  return [word, bare].some((w) => GOODS.has(w) || APPS.has(w));
}

/** AI기반 is two words, and K말차 is 말차. K팝 is listed as it stands. */
function headed(written: string, head: string, rest: string): string {
  if (isKnown(head + rest)) return head + rest;
  if (/^k$/i.test(head)) return isKnown(rest) ? rest : written;
  return isKnown(rest) || !/^(가|이|는|은|를|을|로|으로|의|와|과|에|도|한테)/.test(rest) ? `${head} ${rest}` : written;
}

/** What stands in brackets explains the rest, and the thing itself comes last: 숙소(차박, 텐트). */
function bracketsFirst(idea: string): string {
  const asides: string[] = [];
  const rest = idea.replace(/[([]([^()[\]]*)[)\]]/g, (_, aside: string) => {
    if (!/아님|아닌|제외|말고|빼고/.test(aside)) asides.push(aside.replace(/\s등\s*$/, ""));
    return " ";
  });
  return rest.trim() ? [...asides, rest].join(" ") : idea;
}

const SELLS = "판매|대여|렌탈|수리|발행|중개|구독";
const ONLY_WORK = /^(재?판매|구매|대여|렌탈|수리|제작|배송|배달|설치|관리|운영|중개|제공|유통|납품|기획|추천)$/;
const HEAD = /(앱|어플|플랫폼|사이트|프로그램|소프트웨어|툴|솔루션|서비스|시스템|업체|회사|가게|매장|전문점|센터|대행)$/;

/** The first business leads and what comes with it follows: 양념 판매 및 레시피 제공, 자전거 수리 + 교육. */
function mainLast(idea: string): string {
  idea = idea.replace(/(?<=제작|제조|생산|개발|디자인|수입)\s*(?:&|및|하고|해서|하여)\s*(?:(?:온라인|오프라인|인터넷|직접|해외|국내)\s*)?(?:판매|유통|납품|수출)(?:하기)?$/, "");
  const [, main, more] = idea.match(new RegExp(`^(.{2,}?)(?:\\s\\+\\s|(?<=${SELLS})\\s*(?:&|\\+|\\s및\\s)\\s*)([^&+]{2,})$`)) ?? [];
  return !main || ONLY_WORK.test(more) || HEAD.test(more) ? idea : `${more} ${main}`;
}

/** What another thing takes the place of is not in it: 플라스틱 대신 종이로 만든 빨대, 커피 말고 차. */
const instead = (idea: string) =>
  idea
    .replace(/(?:^|(?<=\s))\S+\s(?:대신에?|말고)\s+(?!(?:\S+\s)?\S*(?:주는|드리는))/g, "")
    .replace(/(?:^|(?<=\s))\S+[을를]\s대신(?:하는|할|한)\s+/g, "");

/** Fixes slips the analyzer cannot read, and spaces in words written in one go. */
export function tidy(idea: string): string {
  const tidied = instead(mainLast(bracketsFirst(idea)))
    .replace(/\s등\s*$/, "")
    .replace(/([,·/]\s*\S+)\s등[을의]?(?=\s)/g, "$1")
    .replace(/[·ㆍ/,()[\]&;|~→⇒×“”‘’"「」『』《》]+|(?<![A-Za-z+])\+/g, " ")
    .replace(/(^|\s)(한|두|세|네|여러|몇|\d+)\s?가지(?=[\s을를의로]|$)/g, "$1") // 가지 is an eggplant too
    .replace(/(?<![A-Za-z0-9])ai(?![A-Za-z0-9])/gi, "AI")
    .replace(/(?<![A-Za-z0-9])(AI|VR|AR|IoT|K)-?([가-힣]{2,})/gi, headed)
    .replace(/\s사기(?=\s(좋|편|쉬|쉽|딱|적당|괜찮))/g, "") // to buy, not fraud
    .replace(/준느|주느(?=\s|$)|주능/g, "주는")
    .replace(/하느(?=\s|$)|하능/g, "하는")
    .replace(/(?<=[가-힣][쳐려여워와아어해])(주는|드리는)/g, " $1") // the helping verb stands apart: 고쳐 주는
    .split(/\s+/)
    .map((w) => (w.length >= 5 && /^[가-힣]+$/.test(w) && !isKnown(w) && !isCompound(w) ? restoreSpacing(w) : w))
    .join(" ")
    .replace(/(빨리|빠르게|스스로|저절로|오래|혼자|쉽게|자동으로)(?=[가-힣]+(는|은|운)(\s|$))/g, "$1 ")
    .trim();
  return tidied || idea;
}

// Verbs that say nothing about the thing by themselves.
const PLAIN_VERBS = new Set([
  "하", "되", "있", "없", "주", "팔", "사", "만들", "만드", "쓰", "찾", "알리", "보", "열", "먹", "위하", "가", "오",
  "모이", "나누", "돕", "도와주", "도와드리", "구하", "넣", "들어가", "나오", "같", "좋", "걸", "걷", "받", "얻", "시키", "통하",
]);
const MAKING = new Set(["만들", "만드", "넣", "들어가"]);

interface Reading {
  /** In the order they matter: what is told apart first, the thing itself last. */
  words: string[];
  /** 수리 in "펜슬을 수리해주는 업체": what is done to an object for others. */
  job: string | null;
}

/**
 * The words that carry the idea. `skip` names those without meaning for a market (앱, 업체):
 * when the sentence ends in one, the thing is what that 앱 or 업체 deals with.
 */
export function read(idea: string, skip: (word: string) => boolean): Reading {
  const { tail, text, ...parsed } = parse(idea);
  // 먹을 수 있는 is one description, not 먹을 and 있는.
  const able = new Set<Clause>();
  const clauses = parsed.clauses.reduce<Clause[]>((all, clause) => {
    const before = all.at(-1);
    const can = /^(있|없)$/.test(clause.verb) && clause.nouns.length === 1 && clause.nouns[0].text === "수";
    if (!can || !before?.modifies) return [...all, clause];
    const joined = { ...before, negative: before.negative || clause.negative, end: clause.end, modifies: clause.modifies };
    able.add(joined);
    return [...all.slice(0, -1), joined];
  }, []);
  const keep = (n: Noun, short = isShortThing(n.text)) => (n.text.length >= 2 || short) && !skip(n.text);

  const perClause = clauses.map((clause) => {
    const making = MAKING.has(clause.verb);
    // 떡 파는 is about 떡, but 물 안 새는 and 혼자 밥 먹는 say something only as a whole.
    const whole = clause.verbNoun === null && (clause.negative || clause.adverbs.length > 0);
    const nouns = clause.nouns.filter((n) =>
      keep(n, (making && n.role !== "bare") || (!whole && n.role !== "adverbial" && isShortThing(n.text))),
    );
    const words = nouns.map((n) => n.text);
    const { verbNoun } = clause;
    // 상조회사 중에 안전한 곳 is about 상조회사.
    if (verbNoun && !skip(verbNoun) && (verbNoun.length >= 2 || isShortThing(verbNoun))) {
      if (clause.quality) words.unshift(verbNoun);
      else words.push(verbNoun);
    }
    return { clause, words };
  });

  // A description without a noun to look for stays whole: 빨리 마르는, 혼자 사는.
  const described: { words: string[]; clause: Clause }[] = [];
  let from: { start: number; adverbs: number; negative: boolean } | null = null;
  for (const { clause, words } of perClause) {
    if (!clause.modifies && words.length === 0) {
      from ??= { start: clause.start, adverbs: 0, negative: false };
      from.adverbs += clause.adverbs.length;
      from.negative ||= clause.negative;
      continue;
    }
    if (words.length === 0) {
      const firstAdverb = clause.adverbs.length ? text.lastIndexOf(clause.adverbs[0], clause.start) : -1;
      const start = Math.min(from?.start ?? clause.start, firstAdverb >= 0 ? firstAdverb : clause.start);
      const said = clause.adverbs.length > 0 || clause.nouns.some((n) => n.role === "bare" || n.role === "subject");
      const telling = able.has(clause) || from?.negative || clause.negative || said || !PLAIN_VERBS.has(clause.verb);
      const skipped = clause.nouns.some((n) => skip(n.text)); // 사람을 찾는
      if (telling && !skipped) words.push(text.slice(start, clause.end).trim());
    }
    from = null;
    described.push({ clause, words });
  }

  const last = tail.findLastIndex((n) => !skip(n.text)); // 빵 in 빵 가게
  const thing = tail.filter((n, i) => keep(n, i === last || undefined)).map((n) => n.text);
  if (thing.length > 0) return { words: [...described.flatMap((d) => d.words), ...thing], job: null };

  // The sentence ends in 앱 or 업체: find what it deals with, nearest clause first.
  for (let i = described.length - 1; i >= 0; i--) {
    const { clause, words } = described[i];
    const object = clause.nouns.findLastIndex((n) => n.role === "object" && !skip(n.text));
    const job = clause.verbNoun && !clause.quality && !skip(clause.verbNoun) ? clause.verbNoun : null;
    if (object < 0 && !job) continue;
    // The object with the nouns written before it: 안부 전화를.
    let first = object;
    while (first > 0 && clause.nouns[first - 1].role === "bare") first--;
    const about = object < 0 ? [] : clause.nouns.slice(first, object + 1).filter((n) => keep(n, n === clause.nouns[object])).map((n) => n.text);
    const rest = described.flatMap((d, j) => (j === i ? [] : d.words));
    const own = words.filter((w) => !about.includes(w) && w !== job);
    return { words: [...rest, ...own, ...about, ...(job ? [job] : [])], job: object >= 0 ? job : null };
  }
  return { words: described.flatMap((d) => d.words), job: null };
}

// Adverbs people use for one another.
const ADVERBS = [
  ["빨리", "빠르게", "금방", "금세", "신속", "빠른", "잘"],
  ["스스로", "저절로", "자동", "알아서"],
  ["혼자", "홀로", "1인"],
  ["오래", "오랫동안", "장시간"],
];

const phrases = new Map<string, Clause[] | null>();

/** The clauses of a described feature such as 빨리 마르는; null for a noun. */
export function phraseOf(word: string): Clause[] | null {
  const cached = phrases.get(word);
  if (cached !== undefined) return cached;
  const { clauses, tail } = parse(word);
  const found = clauses.length > 0 && tail.length === 0 && clauses.at(-1)!.modifies ? clauses : null;
  phrases.set(word, found);
  return found;
}

/** Any syllable with the same start and vowel, for 마르-, 말라 and 맵-, 매워 alike. */
function openSyllable(char: string): string {
  const base = char.charCodeAt(0) - ((char.charCodeAt(0) - 0xac00) % 28);
  return `[${String.fromCharCode(base)}-${String.fromCharCode(base + 27)}]`;
}

/** Whether a sentence says the same, in any ending and with the same yes or no. */
export function describes(sentence: string, phrase: string): boolean {
  if (sentence.includes(phrase)) return true;
  const wanted = phraseOf(phrase);
  if (!wanted) return false;
  // Reading a sentence takes milliseconds, so only those that could match are read.
  if (!wanted.every((c) => new RegExp(openSyllable(c.verb[0])).test(sentence))) return false;
  const said = parse(sentence).clauses;
  return wanted.every((w) =>
    said.some(
      (s) =>
        s.verb === w.verb &&
        s.negative === w.negative &&
        w.nouns.every((n) => sentence.includes(n.text)) &&
        w.adverbs.every((a) => {
          const alike = ADVERBS.find((group) => group.includes(a));
          return !alike || alike.some((x) => sentence.includes(x));
        }),
    ),
  );
}

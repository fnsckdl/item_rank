import type { Citations, Question, QuestionResult } from "./genrank";
import { sameAs } from "./goods.ts";
import { compact, extractKeywords } from "./idea.ts";
import { describes, phraseOf } from "./grammar.ts";
import { negationOf } from "./negation.ts";

// Points a service can be told apart by, read from the wording of AI answers.
// The third item, when given, is the stricter pattern for answers.
const TRAITS: [string, RegExp, RegExp?][] = [
  ["AI 활용", /\bAI\b|인공지능/i],
  ["무료 이용", /무료/],
  ["유료·구독", /유료|구독|결제|월 ?[\d,]+ ?원/],
  ["개인 맞춤", /맞춤|개인화/],
  ["전문가·1:1", /1:1|일대일|전문가|원어민|강사|상담/],
  ["커뮤니티", /커뮤니티|교류|모임/],
  // Answers often advise the reader to compare; only a comparison service counts.
  ["비교", /비교/, /비교 ?(서비스|사이트|플랫폼|공시|견적|검색)|비교해 ?(주|줍|줘|드)|한눈에 비교|한 ?번에 비교/],
  ["예약", /예약/],
  ["초보자용", /초보|입문|기초/],
  ["아이·가족용", /어린이|유아|자녀|키즈|(?<!우리 )아이(?![디폰템패콘])/],
  ["직장인용", /직장인|비즈니스/],
  ["오프라인", /오프라인|매장|방문/],
  ["검수·보증", /검수|정품|보증/],
  ["배송", /배송|배달/],
];

const ideaTraitsOf = (text: string) => TRAITS.filter(([, re]) => re.test(text)).map(([name]) => name);
const SENTENCE_END = /(?<=[.!?])\s+|(?<=[。！？])/;

const PARTICLE = "은|는|이|가|을|를|의|에|도|로|와|과|만|으로|에서|이나|부터|까지|용|들|이다|입니다";
const others = new Map<string, RegExp | null>();

/** Finds the other names of a thing, as words of their own: 스킨 for 토너, but not in 스킨케어. */
function otherNames(word: string): RegExp | null {
  let found = others.get(word);
  if (found === undefined) {
    const names = sameAs(word);
    found = names.length > 0 ? new RegExp(`(?<![가-힣])(?:${names.join("|")})(?:${PARTICLE})?(?![가-힣])`) : null;
    others.set(word, found);
  }
  return found;
}

// Letters and names that hold these words without meaning them: AirPods, email, 스마트폰.
const AI = /(?<![A-Za-z])AI(?![A-Za-z])|인공지능/i;
const EXACT = new Map([
  ["AI", AI],
  ["인공지능", AI],
  ["약", /(?<![예요계절청만공제조협언])약(?!\s?\d|속|간|정|관|혼|점|한|하)/],
  ["무인", /무인(?!양품)/], // MUJI
  ["스마트", /스마트(?!\s?(폰|스토어|워치|밴드|링(?![가-힣])|톡|글래스|안경|팜|TV|티비))/i],
]);

/** Whether a text says a word of the idea; "비교해 보세요" is advice, not a comparison service. */
export function says(text: string, word: string): boolean {
  const negation = negationOf(word);
  if (negation) return negation.said.test(text);
  if (phraseOf(word)) return text.split(SENTENCE_END).some((s) => describes(s, word));
  const strict = word === "비교" ? TRAITS.find(([name]) => name === word)?.[2] : undefined;
  if (strict) return strict.test(text);
  const exact = EXACT.get(word);
  if (exact) return exact.test(text);
  return compact(text).includes(compact(word)) || (otherNames(word)?.test(text) ?? false);
}
const answerTraitsOf = (text: string) =>
  TRAITS.filter(([, re, strict]) => (strict ?? re).test(text)).map(([name]) => name);

// Closing lines where the assistant talks to the reader, not about a brand.
const CHATTER = /알려 ?주(시면|세요)|골라 ?드|추천해 ?드릴|(까요|세요|나요)\?|상세 페이지로 이동|정확하지 않은 정보/;

/** Null unless search volume went into the score: estimates alone gave pet insurance a 0. */
function interestOf({ rank }: Question): number | null {
  return rank && (rank.basis === "combined" || rank.basis === "search_only") ? rank.score : null;
}

/** Questions closest to the idea first; `direct` says whether any shares its words. */
export function pickQuestions(idea: string, questions: Question[], limit = 8) {
  const active = questions.filter((q) => q.status === "active");
  const keywords = extractKeywords(idea).map((word) => {
    const said = new Set(active.filter((q) => says(q.text, word)));
    return { said, telling: 1 / Math.max(1, said.size) };
  });
  const scored = active
    .map((q) => {
      const found = keywords.filter((k) => k.said.has(q));
      // Of two questions with one word each, 운동 tells more than 이어폰 among earphones.
      return { q, hits: found.length, telling: found.reduce((n, k) => n + k.telling, 0) };
    })
    .sort(
      (a, b) =>
        b.hits - a.hits || b.telling - a.telling || (b.q.rank?.score ?? 0) - (a.q.rank?.score ?? 0),
    );
  return {
    picked: scored.slice(0, limit).map(({ q }) => ({ slug: q.slug, interest: interestOf(q) })),
    direct: (scored[0]?.hits ?? 0) > 0,
  };
}

const MODEL_NUMBER = /^(?=.{4,}$)[A-Za-z]+-?\d{2,}[A-Za-z0-9-]*$/;
const GRADE = /^(SPF|KF|IP|USB)/i; // many products share these

function nameMatcher(name: string): RegExp {
  const base = name.replace(/\s*\(.*?\)\s*/g, " ").trim() || name;
  // Answers space names freely: "Buds4 Pro" is "Buds 4 Pro".
  const pattern = base
    .split(/\s+|(?<=\p{L})(?=\d)/u)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s*");
  // A model number stands for the product: 앤커 사운드코어 P31i is 앤커 P31i.
  const code = base.split(/\s+/).find((w) => MODEL_NUMBER.test(w) && !GRADE.test(w));
  const names = code && code !== base ? `(?:${pattern}|${code})` : pattern;
  // Keeps "Speak" from matching "TrySpeak" and "Speaking".
  return new RegExp(`(?<![A-Za-z0-9])${names}(?![A-Za-z0-9])`, "i");
}

function clean(markdown: string): string {
  return markdown
    // Google marks its sources "(노써치 리뷰 _yaUma4KtLumhiLMP4cux8Q0_31 )".
    .replace(/\([^()\n]*_[\w-]{20,26}_\d{1,3}\s*\)/g, "")
    .replace(/\s*_[\w-]{20,26}_\d{1,3}\s+(?=(?:은|는|이|가|을|를|와|과|의|에|에서|도|로|으로)\s)/g, "")
    .replace(/_[\w-]{20,26}_\d{1,3}(?!\w)/g, "")
    .replace(/\(?\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)\)?/g, "") // links are source credits
    .replace(/\[강조 표시 (?:시작|끝)\]/g, "")
    .replace(/\[+([^\][]*)\]+[^\][]*\]\(/g, "$1 ") // half a link, cut at a line end
    .replace(/\[\d+(?:,\s*\d+)*\]/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/^[\s>#*•-]*(?:\d+\.\s+)?/gm, "")
    .replace(/\\(?=[^\w\s])/g, "") // markdown escapes: drop\-offs
    .replace(/[*_`|#]+/g, " ")
    .replace(/(?![©®™])[\p{Extended_Pictographic}\p{RI}\u{FE0F}\u{200D}]/gu, "") // answers decorate their lists
    .replace(/\s+/g, " ")
    // A shop card in the middle of an answer: "— $79.99 — 4.9★ (2700 reviews) — EarFun".
    .replace(/—\s*[$￥¥₩€][^—]{1,24}—\s*[\d.]+★[^—]{0,24}(?:—\s*)?/g, "")
    .trim();
}

/** What one answer says about one brand, or "" when it only lists the name. */
export function describeBrand(answer: string, name: string, otherNames: string[]): string {
  const target = nameMatcher(name);
  // Answers drop the maker: "Apple AirPods Pro 3" is also "AirPods Pro 3".
  const others = otherNames
    .filter((n) => !target.test(n))
    .flatMap((n) => (n.split(" ").length >= 3 ? [n, n.slice(n.indexOf(" ") + 1)] : [n]))
    .filter((n) => !target.test(n))
    .map(nameMatcher);
  const mentionsOther = (line: string) => others.some((re) => re.test(line));
  const lines = answer.split("\n").filter((l) => l.trim() && !/^[\s|:-]+$/.test(l));

  const parts: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (!target.test(lines[i])) continue;
    const text = clean(lines[i]);
    if (mentionsOther(lines[i])) {
      // A line about several brands: keep the sentences about this one alone.
      parts.push(...text.split(/(?<=[.!?])\s+|(?<=[。！？])/).filter((s) => target.test(s) && !mentionsOther(s)));
      continue;
    }
    if (text.length >= name.length + 20) parts.push(text);
    if (text.length < name.length + 40) {
      // A heading or a short bullet: the description follows it.
      const indent = (line: string) => line.search(/\S/);
      const isBullet = /^\s*[-*•]\s/.test(lines[i]);
      for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
        if (isBullet && indent(lines[j]) <= indent(lines[i])) break; // the next bullet, not a detail
        if (/^\s*#/.test(lines[j]) || mentionsOther(lines[j]) || target.test(lines[j])) break;
        parts.push(clean(lines[j]));
      }
    }
  }
  return [...new Set(parts)].filter((p) => p.length >= 10 && !CHATTER.test(p)).join(" ");
}

export function shorten(text: string, max = 170): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("다."), cut.lastIndexOf("요."));
  const full = cut.lastIndexOf("。"); // Japanese puts no space after it
  if (full > max / 3) return cut.slice(0, full + 1);
  if (!cut.includes(" ")) return `${cut}…`;
  return end > max / 3 ? cut.slice(0, end + 2).trim() : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export interface BrandComparison {
  id: string;
  slug?: string;
  name: string;
  models: number;
  shared: string[];
  different: string[];
  quote: { text: string; model: string } | null;
}

export function compareBrands(idea: string, result: QuestionResult, limit = 5) {
  const answers = result.responses.filter((r) => r.status === "ok" && r.response_text);
  const modelNames = new Map(result.models.map((m) => [m.model_id, m.name]));
  const mentions = new Map<string, { name: string; models: Set<string>; ranks: number }>();
  for (const answer of answers) {
    for (const e of answer.entities) {
      const m = mentions.get(e.id) ?? { name: e.name, models: new Set<string>(), ranks: 0 };
      m.models.add(answer.model_id);
      m.ranks += e.rank ?? 20;
      mentions.set(e.id, m);
    }
  }
  const slugs = new Map(result.entities.map((e) => [e.id, e.slug]));
  const allNames = [...mentions.values()].map((m) => m.name);

  const ideaTraits = ideaTraitsOf(idea);
  // Skipped: words naming a trait (예약, 비교), counted there, and words of the
  // question itself, which every brand in its answers has in common.
  const words = extractKeywords(idea).filter(
    (k) => ideaTraitsOf(k).length === 0 && !result.question.text.includes(k),
  );

  const brands: BrandComparison[] = [...mentions.entries()]
    .sort(
      ([, a], [, b]) =>
        b.models.size - a.models.size || a.ranks / a.models.size - b.ranks / b.models.size,
    )
    .flatMap(([id, m]) => {
      const texts = answers
        .filter((a) => m.models.has(a.model_id))
        .map((a) => ({
          model: modelNames.get(a.model_id) ?? a.model_id,
          text: describeBrand(a.response_text!, m.name, allNames.filter((n) => n !== m.name)),
        }))
        .filter((t) => t.text);
      if (texts.length === 0) return []; // nothing to compare on
      const all = texts.map((t) => t.text).join(" ");
      const traits = answerTraitsOf(all);
      // The most telling answer: names the most points, then the fullest.
      const value = (t: string) => answerTraitsOf(t).length + Math.min(t.length, 170) / 100;
      const best = texts.reduce((a, b) => (value(b.text) > value(a.text) ? b : a));
      return [
        {
          id,
          slug: slugs.get(id),
          name: m.name,
          models: m.models.size,
          shared: [...words.filter((w) => all.includes(w)), ...ideaTraits.filter((t) => traits.includes(t))],
          different: traits.filter((t) => !ideaTraits.includes(t)),
          quote: { text: shorten(best.text), model: best.model },
        },
      ];
    })
    .slice(0, limit);

  const count = (point: string, key: "shared" | "different") =>
    brands.filter((b) => b[key].includes(point)).length;
  return {
    brands,
    answers: answers.length,
    /** The idea's own points, rarest among the brands first. */
    ideaPoints: [...words, ...ideaTraits]
      .map((point) => ({ point, brands: count(point, "shared") }))
      .sort((a, b) => a.brands - b.brands),
    /** Points most brands are described by and the idea does not mention. */
    expected: TRAITS.map(([point]) => ({ point, brands: count(point, "different") }))
      .filter((p) => brands.length >= 2 && p.brands > brands.length / 2)
      .sort((a, b) => b.brands - a.brands),
  };
}

export type Openness = "open" | "contested" | "held";

// Our own reading of GenRank's counts, not a GenRank figure.
export function openness(share: number): Openness {
  if (share < 0.35) return "open";
  return share < 0.6 ? "contested" : "held";
}

/** GenRank scores a question 0 to 100 against others of its field, not as a head count. */
export function interestLevel(score: number): "high" | "medium" | "low" {
  if (score >= 67) return "high";
  return score >= 34 ? "medium" : "low";
}

export interface Lead {
  name: string;
  slug: string;
  mentions: number;
  trials: number;
  share: number;
}

/** How much of the answers to one question each brand is in over four weeks, the most first. */
export function standings(result: QuestionResult): (Lead & { id: string })[] {
  const totals = new Map<string, { mentions: number; trials: number }>();
  for (const cell of result.cells_4w.cells) {
    const t = totals.get(cell.entity_id) ?? { mentions: 0, trials: 0 };
    t.mentions += cell.mentions;
    t.trials += cell.trials;
    totals.set(cell.entity_id, t);
  }
  const named = new Map(result.entities.map((e) => [e.id, e]));
  return [...totals]
    .flatMap(([id, t]) => {
      const entity = named.get(id);
      if (!entity || t.mentions === 0) return [];
      return [{ id, name: entity.name, slug: entity.slug, ...t, share: t.mentions / t.trials }];
    })
    .sort((a, b) => b.share - a.share || b.mentions - a.mentions);
}

/** Best openings first: people ask it and no brand owns the answers. */
export function findOpenQuestions(results: QuestionResult[], interest: Map<string, number | null>) {
  const value = (q: { interest: number | null; lead: Lead }) =>
    (q.interest ?? 50) * (1 - q.lead.share); // unknown interest counts as average
  return results
    .flatMap((r) => {
      const [lead] = standings(r);
      const { slug, text } = r.question;
      return lead ? [{ slug, text, lead, interest: interest.get(slug) ?? null }] : [];
    })
    .sort((a, b) => value(b) - value(a));
}

export function sourceTypes(citations: Citations) {
  const answers = citations.answers.reduce((n, a) => n + a.answers, 0);
  if (answers === 0) return [];
  return citations.types
    .map((t) => ({
      type: t.type,
      share: t.by_model.reduce((n, m) => n + m.responses, 0) / answers,
    }))
    .filter((t) => t.share > 0 && t.type !== "other")
    .sort((a, b) => b.share - a.share)
    .slice(0, 4);
}

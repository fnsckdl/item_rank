import { findOpenQuestions, openness, says, type Lead, type Openness } from "./analysis.ts";
import type { QuestionResult } from "./genrank";
import { GOODS } from "./goods.ts";
import { phraseOf, read, tidy } from "./grammar.ts";
import { compact, twistsOf, type Understanding } from "./idea.ts";
import { takeNegatives } from "./negation.ts";

/** The user's idea turned into something people already ask AI for. */
export interface Variant {
  /** 디카페인 커피: short enough to search again. */
  name: string;
  /** The words of the name that the idea does not have. */
  changed: string[];
  question: string;
  slug: string;
  lead: Lead;
  openness: Openness;
  interest: number | null;
}

// What a question says to the AI rather than about the thing.
const ASKING = new Set([
  "추천", "어디", "뭐", "무엇", "브랜드", "제품", "순위", "곳", "것", "거", "업체", "서비스", "회사", "앱", "어플",
  "플랫폼", "중", "때", "수", "요즘", "제일", "가장", "인기", "비용", "가격", "합리적", "신뢰", "가성비", "종류", "정도",
]);
// Praise is no feature: everyone wants 가장 좋은, 맛있는, 믿을 만한.
const PRAISE = new Set([
  "좋", "맛있", "괜찮", "믿", "있", "만하", "저렴하", "싸", "잘하", "유명하", "뛰어나", "훌륭하", "예쁘", "되", "많", "하", "낫", "주",
]);

/** The question without its asking: "가장 좋은 AI 도구는?" → "가장 좋은 AI 도구". */
function bare(question: string): string {
  return question
    .replace(/^.*\s말고\s/, "") // what is not wanted
    .replace(/[?!.·,()]/g, " ")
    .trim()
    .replace(/\s*(은|는)?\s*(어디|뭐|무엇|어떤)[가-힣]*(\s+(있어|좋아|맛있어|믿을 만해))?$/, "")
    .replace(/(?<=[가-힣A-Za-z])(은|는)$/, "");
}

// 음질 좋은 and 수리비가 합리적인: the noun alone would lose what is asked of it.
const ASKED_OF = /^(?:이|가|도)?\s(?:(?:가장|제일|더)\s)?(좋은|합리적인|괜찮은|저렴한|뛰어난|높은|싼|예쁜)(?=\s)/;

// 돌싱이 쓰기 좋은: who uses it. The reader takes 돌싱이, a word it does not know, for a whole one.
const USER = /(?<![가-힣])(?!고양이|어린이)([가-힣]*[가-힣])이(?=\s(?:많이\s)?(?:쓰|신|먹|입|타|듣|보|마시|하)(?:기|는)\s)/g;
const endsInConsonant = (word: string) => (word.charCodeAt(word.length - 1) - 0xac00) % 28 > 0;

/** 그래 in 그래놀라: the reader cuts some names short that our own list knows whole. */
const whole = (word: string, said: string) =>
  [...GOODS.keys()].filter((g) => g.length > word.length && g.startsWith(word) && said.includes(g)).sort((a, b) => b.length - a.length)[0] ?? word;

/** The thing a question asks for, in the order it is said and without the praise. */
export function thingAsked(question: string): string[] {
  const said = tidy(bare(question).replace(USER, (all, who: string) => (endsInConsonant(who) ? who : all)));
  const { rest, phrases } = takeNegatives(said);
  const { words } = read(rest, (w) => ASKING.has(w));
  const place = (w: string) => {
    const at = rest.indexOf(w);
    return at < 0 ? rest.length : at;
  };
  return [...new Set(words.map((w) => whole(w, rest)))]
    .filter((w) => {
      const clause = phraseOf(w)?.at(-1);
      return w.length >= 2 && !/^(가장|제일) | 수$/.test(w) && !(clause && PRAISE.has(clause.verb));
    })
    .sort((a, b) => place(a) - place(b))
    .map((w) => {
      const praise = rest.slice(place(w) + w.length).match(ASKED_OF)?.[1];
      return phrases.get(w) ?? (praise ? `${w} ${praise}` : w);
    });
}

const REQUEST = /\s*(?:좀\s)?(?:추천|알려|소개)\s?(?:해\s?)?(?:줘|줄래|주세요)[?!.\s]*$/;
// 맛있는 거, 잘하는 곳: what it is was said before, or not at all.
const NAMELESS = /(?:^|\s)(?:거|것|게|곳|데|브랜드|제품|이유)(?:은|는|이|가|을|를)?$/;

/** The question as the name of a thing, as people would say it: 입질 심한 강아지 교정 잘하는 훈련소. */
export function phraseAsked(question: string): string | null {
  const phrase = bare(question.replace(REQUEST, ""))
    .replace(/(?<!\S)(?:요즘|최근)\s+나온\s+/g, "")
    .replace(/(?<!\S)(?:가장|제일|요즘)\s/g, "")
    .replace(/(?:\s중에)?(?:\s(?:잘하는|잘\s만드는|예쁜|맛있는|좋은|괜찮은))?\s(?:브랜드|제품)$/, "")
    // 편의점 컵커피 중에 맛있는 거: the thing was named before.
    .replace(/(?:\s중에)?(?:\s인기)?(?:\s가성비)?\s(?:맛있는|괜찮은|좋은|많은)\s(?:거|것|브랜드|제품)$/, "")
    .replace(/^(?:가성비\s)?(?:좋은|맛있는|유명한|저렴한|인기 많은)\s/, "")
    .trim();
  const isThing = phrase.includes(" ") && phrase.length <= 28 && !NAMELESS.test(phrase) && /[가-힣A-Z]$/.test(phrase);
  return isThing &&
    !/(?<!\S)(?:뭐|어떤|어느|어디)|(?:있어|없어|좋아|예뻐|편해|뭐야|순위|줘|서|고|면|한|은|는|으로|로|에서|에게|보다|까지|부터)$/.test(
      phrase,
    )
    ? phrase
    : null;
}

const KIND = /(?<![가-힣])(앱|플랫폼|사이트|업체)(?![가-힣])/;

/** Short searchable name for a question: keeps the last word (the core thing in Korean). */
export function directionName(question: string, words = thingAsked(question)): string {
  const kept = words.length > 4 ? [...words.slice(0, 3), words.at(-1)!] : words;
  return [...kept, ...(question.match(KIND)?.slice(1) ?? [])].join(" ");
}

/** Whether the idea already says every word, 블루투스 for 무선 included. */
function sameAs(idea: string, { keywords }: Understanding, words: string[]): boolean {
  const mine = compact(idea) + keywords.join("");
  const alike = twistsOf(keywords);
  return words.every((w) => mine.includes(compact(w)) || alike.includes(w));
}

/** The market as it stands for the idea itself: the question that asks for just that. */
export function askedAsIs(
  idea: string,
  understanding: Understanding,
  results: QuestionResult[],
  interest: Map<string, number | null>,
): Variant | null {
  const { keywords } = understanding;
  const asked = findOpenQuestions(results, interest)
    .filter(({ text }) => keywords.length > 0 && keywords.every((w) => says(text, w)))
    // 가장 좋은 커피 asks for 커피; 디카페인 커피 asks for something narrower.
    .filter(({ text }) => sameAs(idea, understanding, thingAsked(text)))
    .sort((a, b) => (b.interest ?? 0) - (a.interest ?? 0))[0];
  if (!asked) return null;
  const { slug, text, lead, interest: score } = asked;
  return {
    name: idea,
    changed: [],
    question: text,
    slug,
    lead,
    openness: openness(lead.share),
    interest: score,
  };
}

/**
 * Directions the idea could take, the least taken first. Each comes from a question of the
 * market and tells how far one brand already owns the answers to it.
 */
export function variantsOf(
  idea: string,
  understanding: Understanding,
  results: QuestionResult[],
  interest: Map<string, number | null>,
): Variant[] {
  const seen = new Set<string>();
  return findOpenQuestions(results, interest)
    .flatMap(({ slug, text, lead, interest }): Variant[] => {
      const words = thingAsked(text);
      const name = directionName(text, words);
      // The idea itself, or one of its own words, is no change.
      if (words.length < 2 || sameAs(idea, understanding, words) || seen.has(name)) return [];
      seen.add(name);
      const { core } = understanding;
      const changed = words
        .slice(0, 4)
        .filter((w) => !sameAs(idea, understanding, [w]))
        .map((w) => (core && w.endsWith(core) ? w.slice(0, -core.length) : w)); // 컵 in 컵커피
      return [{ name, changed, question: text, slug, lead, openness: openness(lead.share), interest }];
    })
    .sort((a, b) => a.lead.share - b.lead.share);
}

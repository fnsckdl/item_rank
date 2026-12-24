import { findOpenQuestions, openness, type Lead, type Openness } from "./analysis.ts";
import type { QuestionResult } from "./genrank";
import { phraseOf, read, tidy } from "./grammar.ts";
import type { Understanding } from "./idea";
import { takeNegatives } from "./negation.ts";

/** The user's idea turned into something people already ask AI for. */
export interface Variant {
  /** 디카페인 커피: short enough to search again. */
  name: string;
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

/** The thing a question asks for, in the order it is said and without the praise. */
export function thingAsked(question: string): string[] {
  const said = tidy(bare(question));
  const { rest, phrases } = takeNegatives(said);
  const { words } = read(rest, (w) => ASKING.has(w));
  const place = (w: string) => {
    const at = rest.indexOf(w);
    return at < 0 ? rest.length : at;
  };
  return [...new Set(words)]
    .filter((w) => {
      const clause = phraseOf(w)?.at(-1);
      return w.length >= 2 && !/^(가장|제일) | 수$/.test(w) && !(clause && PRAISE.has(clause.verb));
    })
    .sort((a, b) => place(a) - place(b))
    .map((w) => phrases.get(w) ?? w);
}

/**
 * Directions the idea could take, the least taken first. Each comes from a question of the
 * market and tells how far one brand already owns the answers to it.
 */
export function variantsOf(
  { keywords }: Understanding,
  results: QuestionResult[],
  interest: Map<string, number | null>,
): Variant[] {
  const mine = keywords.join("");
  const seen = new Set<string>();
  return findOpenQuestions(results, interest)
    .flatMap(({ slug, text, lead, interest }): Variant[] => {
      const words = thingAsked(text);
      const name = words.slice(0, 4).join(" ");
      // The idea itself, or one of its own words, is no change.
      if (words.length < 2 || words.every((w) => mine.includes(w)) || seen.has(name)) return [];
      seen.add(name);
      return [{ name, question: text, slug, lead, openness: openness(lead.share), interest }];
    })
    .sort((a, b) => a.lead.share - b.lead.share);
}

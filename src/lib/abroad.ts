import { says } from "./analysis.ts";
import { GLOSSARY } from "./glossary.ts";
import { isMarketOf, type Understanding } from "./idea.ts";
import { negationOf } from "./negation.ts";
import type { CategoryRef, Question } from "./genrank";
import type { Described } from "./score";

export type AbroadLanguage = "en" | "ja";

type Terms = Record<AbroadLanguage, string[]>;

const LATIN = /^[A-Za-z0-9+.-]+$/;

// What a thing is like, in whatever ending: 빨리 마르는, 잘 마르고.
const TRAITS: [RegExp, Terms][] = [
  [/순한|순하/, { en: ["gentle", "sensitive", "hypoallergenic", "mild"], ja: ["低刺激", "敏感肌", "肌にやさしい"] }],
  [/마르/, { en: ["quick-dry", "quick-drying", "fast-drying"], ja: ["速乾", "乾きやすい"] }],
  [/편한|편안/, { en: ["comfortable", "comfort"], ja: ["快適", "楽"] }],
  [/도톰|두꺼|두툼/, { en: ["thick", "thickest"], ja: ["厚手", "厚い"] }],
  [/얇/, { en: ["thin", "slim"], ja: ["薄型", "薄い"] }],
  [/부드러/, { en: ["soft", "softest"], ja: ["柔らか", "やわらか"] }],
  [/따뜻/, { en: ["warm", "warmest"], ja: ["暖か", "あったか"] }],
  [/빠른|빨리|신속/, { en: ["fast", "quick"], ja: ["速い", "早い", "スピード"] }],
  [/시원/, { en: ["cooling", "breathable"], ja: ["涼しい", "ひんやり"] }],
  [/가벼/, { en: ["lightweight", "lightest"], ja: ["軽い", "軽量"] }],
  [/튼튼/, { en: ["durable", "sturdy"], ja: ["丈夫", "耐久"] }],
  [/조용/, { en: ["quiet", "silent"], ja: ["静か", "静音"] }],
  [/매운|매콤/, { en: ["spicy"], ja: ["辛い", "激辛"] }],
  [/달콤|단맛/, { en: ["sweet"], ja: ["甘い"] }],
  [/오래 가/, { en: ["long-lasting"], ja: ["長持ち"] }],
  [/먹을 수 있/, { en: ["edible"], ja: ["食べられる"] }],
  [/날아|나는 /, { en: ["flying"], ja: ["空飛ぶ"] }],
];

const NEGATIVES: [RegExp, Terms][] = [
  [/젖/, { en: ["waterproof", "water-resistant", "water resistant"], ja: ["防水", "撥水", "濡れない", "水に強い"] }],
  [/찢/, { en: ["tear-resistant", "rip-resistant", "won't tear"], ja: ["破れにくい", "破れない"] }],
  [/깨지/, { en: ["shatterproof", "unbreakable", "shatter-resistant"], ja: ["割れない", "割れにくい"] }],
  [/미끄/, { en: ["non-slip", "slip-resistant", "anti-slip"], ja: ["滑り止め", "滑りにくい"] }],
  [/구겨/, { en: ["wrinkle-free", "wrinkle-resistant"], ja: ["シワになりにくい", "ノーアイロン"] }],
  [/맵|매운/, { en: ["mild", "not spicy"], ja: ["辛くない", "甘口"] }],
  [/냄새/, { en: ["odorless", "odor-free", "odor control"], ja: ["無臭", "防臭", "消臭"] }],
  [/소음|시끄/, { en: ["quiet", "silent", "noiseless"], ja: ["静音", "静か"] }],
  [/빠지|날리/, { en: ["non-shedding", "low-shedding", "lint-free"], ja: ["抜け毛が少ない", "抜けにくい"] }],
  [/따가/, { en: ["gentle", "non-irritating", "softest"], ja: ["痛くなりにくい", "柔らか"] }],
  [/먼지/, { en: ["lint-free", "dust-free", "low-lint"], ja: ["紙粉が少ない", "ホコリが出にくい"] }],
];

/** 무선청소기 is 무선 and 청소기: "cordless vacuum", "コードレス掃除機". */
function compound(word: string, language: AbroadLanguage): string[] | null {
  for (let at = 2; at <= word.length - 2; at++) {
    const first = GLOSSARY.get(word.slice(0, at))?.[language];
    const second = GLOSSARY.get(word.slice(at))?.[language];
    if (first && second) {
      const space = language === "en" ? " " : "";
      return first.flatMap((a) => second.map((b) => a + space + b));
    }
  }
  return null;
}

/**
 * GenRank names every market in three languages: 공기청정기, Air Purifiers, 空気清浄機.
 * Names of two things (액션캠 및 드론) are left out, since their order may differ.
 */
export function marketWords(categories: CategoryRef[]): Map<string, Terms> {
  const several = /[,·/&・、]|\s및\s|\sand\s/;
  return new Map(
    categories.flatMap(({ name_ko, name_en, name_ja }): [string, Terms][] => {
      if (!name_ja || [name_ko, name_en, name_ja].some((n) => several.test(n))) return [];
      return [[
        name_ko,
        { en: [name_en.replace(/([^s])s$/, "$1")], ja: [name_ja.replace(/（.*?）/g, "")] },
      ]];
    }),
  );
}

/** The word in the other language, or null when nobody has listed it. */
export function translate(
  word: string,
  language: AbroadLanguage,
  markets?: Map<string, Terms>,
): string[] | null {
  const described = (negationOf(word) ? NEGATIVES : TRAITS).find(([re]) => re.test(word));
  return (
    GLOSSARY.get(word)?.[language] ??
    markets?.get(word)?.[language] ??
    described?.[1][language] ??
    (LATIN.test(word) ? [word] : compound(word, language))
  );
}

function mentions(text: string, term: string): boolean {
  if (!/^[\x20-\x7e]+$/.test(term)) return text.includes(term);
  // Whole words with their plural, so "pen" is not found in "open".
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![A-Za-z0-9])${escaped}(?:e?s)?(?![A-Za-z0-9])`, "i").test(
    text.replace(/\bWIRED\b/g, ""), // the magazine, quoted in many earphone answers
  );
}

const SENTENCES = /(?<=[.!?])\s+|(?<=[。！？])\s*/;
// The words whose opposite rules a brand out.
const PAIRS = [["유선", "무선"], ["여성", "남성"], ["어린이", "시니어"], ["유아", "시니어"]];

/**
 * Writes the Korean word in front of each sentence that says it in another language, so
 * the scoring made for Korean answers reads foreign ones too. `unmark` takes it out.
 */
export function marker(
  words: string[],
  language: AbroadLanguage,
  markets?: Map<string, Terms>,
) {
  const all = [...new Set([...words, ...PAIRS.filter((p) => p.some((w) => words.includes(w))).flat()])];
  const terms = all.flatMap((word) => {
    const found = translate(word, language, markets);
    return found ? [{ word, found }] : [];
  });
  return (text: string) =>
    text
      .split(SENTENCES)
      .map((sentence) => {
        const said = terms.filter((t) => t.found.some((term) => mentions(sentence, term)));
        return said.map((t) => `⟦${t.word}⟧`).join("") + sentence;
      })
      .join(" ");
}

export const unmark = (text: string) => text.replace(/⟦[^⟧]*⟧?/g, "").trim();

export function markAll(described: Map<string, Described>, mark: (text: string) => string) {
  return new Map(
    [...described].map(([id, d]): [string, Described] => [
      id,
      {
        ...d,
        name: mark(d.name),
        texts: d.texts.map((t) => ({ ...t, text: mark(t.text) })),
        questions: d.questions.map((q) => ({ ...q, text: mark(q.text) })),
      },
    ]),
  );
}

/** Words that could not be looked for abroad. The market itself stands in for its own word. */
export function untranslated(
  { keywords, core }: Understanding,
  category: CategoryRef,
  language: AbroadLanguage,
  markets?: Map<string, Terms>,
): string[] {
  return keywords.filter(
    (w) => !translate(w, language, markets) && !(w === core && isMarketOf(category, w)),
  );
}

/** A change people abroad already ask for and nobody in Korea does yet. */
export interface Direction {
  /** 콜드브루 커피: short enough to search again. */
  name: string;
  word: string;
  question: string;
  slug: string;
}

// Too common in English questions to point at the word they translate.
const VAGUE = new Set(["used", "care", "collection", "beans", "natural", "small-batch", "custom"]);
// 커피 구독, not 구독 커피.
const AFTER = new Set(["구독", "배달", "렌탈", "경매", "공동구매", "투어", "키트", "수거"]);

/** The idea with one word changed: 영어 회화를 연습하는 앱 to 스페인어 회화를 연습하는 앱. */
function changed(idea: string, { keywords, core, object }: Understanding, word: string): string {
  if (word.includes(core!)) return word;
  if (AFTER.has(word)) return `${core} ${word}`;
  const before = keywords[keywords.indexOf(core!) - 1];
  const pair = `${before} ${core}`;
  if (!object && before && idea.includes(pair)) return idea.replace(pair, `${word} ${core}`);
  return `${word} ${object ? `${object.phrase} ` : ""}${core}`;
}

/** Directions found in the questions of one foreign index that no Korean question names. */
export function directionsAbroad(
  idea: string,
  understanding: Understanding,
  foreign: Question[],
  korean: Question[],
  language: AbroadLanguage,
  limit = 3,
): Direction[] {
  const { keywords, core } = understanding;
  if (!core) return [];
  const meaning = (word: string) => GLOSSARY.get(word)?.[language] ?? [];
  // 아기 and 신생아 both say "newborn": a question about one covers the other.
  const known = [...GLOSSARY.keys()].filter(
    (w) => keywords.some((k) => k.includes(w)) || korean.some((q) => says(q.text, w)),
  );
  const covered = new Set(known.flatMap(meaning));
  const directions = [...GLOSSARY].filter(([, m]) => m.direction);
  const found: Direction[] = [];
  for (const { text, slug, status } of foreign) {
    if (status !== "active") continue;
    const said = directions.filter(([, m]) =>
      m[language].some((t) => !VAGUE.has(t) && mentions(text, t)),
    );
    // One familiar word is enough: "pickup and delivery" is what Korea calls 수거.
    if (said.length === 0 || said.some(([, m]) => m[language].some((t) => covered.has(t)))) continue;
    const [word, terms] = said[0];
    terms[language].forEach((t) => covered.add(t));
    found.push({ name: changed(idea, understanding, word), word, question: text, slug });
  }
  return found.slice(0, limit);
}

import { describeBrand, says, shorten } from "./analysis.ts";
import { BRANDS, goesBy } from "./brands.ts";
import type { CategoryRef, Entity, QuestionResult, Ranking } from "./genrank";
import { GLOSSARY } from "./glossary.ts";
import { APPS, GOODS } from "./goods.ts";
import { phraseOf } from "./grammar.ts";
import { compact, isFaint, twistsOf, type Understanding } from "./idea.ts";
import { isMarketOf } from "./market.ts";
import { negationOf, reverses } from "./negation.ts";

export interface Weight {
  word: string;
  weight: number;
}

/** The core of an idea decides its competitors; the features tell how close they are. */
export const CORE_WEIGHT = 70;

/** Within "무선 펜슬", 펜슬 says what it is and 무선 only which kind. */
function spread({ core, features, object }: Understanding, jobWeight: number): Weight[] {
  const kinds = object!.words.length - 1;
  const manners = features.length - object!.words.length; // 출장 is part of the job
  const head = kinds > 0 ? 0.7 : 1;
  const job = manners > 0 ? 0.7 : 1;
  const weightOf = (word: string) => {
    if (word === object!.head) return (100 - jobWeight) * head;
    if (object!.words.includes(word)) return ((100 - jobWeight) * (1 - head)) / kinds;
    return (jobWeight * (1 - job)) / manners;
  };
  return [
    { word: core!, weight: jobWeight * job },
    ...features.map((word) => ({ word, weight: weightOf(word) })),
  ];
}

/** Fixed weights, for deciding whether a brand covers the idea at all. */
export function weigh(understanding: Understanding): Weight[] {
  const { core, features, object } = understanding;
  if (!core) return [];
  if (features.length === 0) return [{ word: core, weight: 100 }];
  if (object) return spread(understanding, 45);
  const each = (100 - CORE_WEIGHT) / features.length;
  return [{ word: core, weight: CORE_WEIGHT }, ...features.map((word) => ({ word, weight: each }))];
}

/**
 * Weights for how well a brand fits, read from the questions people ask in the market.
 * A feature many ask about (무선 for earphones) tells brands apart less than a rare one
 * (강아지똥 for coffee), so it weighs less. The core of a product never drops below half.
 * For a job it is the other way round: everyone in a repair market repairs, so what
 * they repair tells them apart.
 */
export function weighByMarket(understanding: Understanding, questions: string[]): Weight[] {
  const { core, features, object } = understanding;
  if (!core || features.length === 0 || questions.length === 0) return weigh(understanding);
  const shareOf = (word: string) => questions.filter((q) => says(q, word)).length / questions.length;
  if (object) return spread(understanding, 100 / (2.1 + 0.5 * (1 - Math.sqrt(shareOf(object.head)))));
  const at = understanding.keywords.indexOf(core);
  const pulls = features.map((f) => {
    // A word next to the core describes it; one further off describes it less directly.
    const distance = Math.abs(at - understanding.keywords.indexOf(f));
    return (0.25 + 0.5 * (1 - Math.sqrt(shareOf(f)))) / Math.sqrt(features.length * distance);
  });
  const sum = pulls.reduce((a, b) => a + b, 0);
  const total = Math.min(sum, 1);
  return [
    { word: core, weight: 100 / (1 + total) },
    ...features.map((word, i) => ({ word, weight: ((pulls[i] / sum) * total * 100) / (1 + total) })),
  ];
}

/** The weights as the sentence reads: "무선 펜슬" is one thing, not two words. */
export function readAs({ core, object }: Understanding, weights: Weight[]) {
  const rest = weights.filter((w) => w.word !== core && !object?.words.includes(w.word));
  const inObject = weights.filter((w) => object?.words.includes(w.word));
  return [
    ...(object
      ? [{ role: "대상", word: object.phrase, weight: inObject.reduce((n, w) => n + w.weight, 0) }]
      : []),
    ...weights.filter((w) => w.word === core).map((w) => ({ role: object ? "하는 일" : "핵심", ...w })),
    ...rest.map((w) => ({ role: object ? "방식" : "특징", ...w })),
  ];
}

export interface ScoredBrand {
  id: string;
  /** Names its GenRank page. */
  slug?: string;
  name: string;
  /** 0 to 100: how much of the idea this brand covers, each word counted as said or not. */
  score: number;
  /** 0 to 100: the same, but by how often and how clearly AI ties the brand to each word. */
  fit: number;
  rank: number | null;
  /** How often AI names it for questions like this idea, weighted by how alike they are. */
  strength: number;
  matched: string[];
  /** 0 to 100: GenRank's own closeness in meaning to the whole sentence, for Korean ideas. */
  alike: number;
  /** Whether every feature is tied to the core, rather than said somewhere else. */
  bond: "together" | "near" | "apart";
  quote: { text: string; model: string } | null;
}

export type Verdict = "exists" | "similar" | "none";

export interface Described {
  name: string;
  slug?: string;
  texts: { text: string; model: string }[];
  /** Questions whose answers name the brand, with how often in four weeks. */
  questions: { text: string; mentions: number }[];
}

// Being one rules out the other: AirPods are no rival to 유선 이어폰.
const OPPOSITES: [string[], string[]][] = [
  [["유선"], ["무선", "블루투스", "에어팟", "AirPods", "버즈", "Buds"]],
  [["여성"], ["남성"]],
  [["중고"], ["새 제품", "신제품"]],
  [["강아지", "반려견", "애견"], ["고양이", "반려묘"]],
  [["비건", "식물성"], ["소고기", "돼지고기", "닭고기"]],
  [["어린이", "유아", "아이"], ["성인용", "시니어"]],
];

/** Whether a text is about the opposite of a feature and never about the feature. */
export function contradicts(text: string, features: string[]): boolean {
  return features.some((f) =>
    reverses(text, f) ||
    OPPOSITES.flatMap(([a, b]) => [[a, b], [b, a]]).some(
      ([mine, theirs]) =>
        mine.some((w) => f.includes(w)) &&
        theirs.some((w) => says(text, w)) &&
        !mine.some((w) => says(text, w)),
    ),
  );
}

const sentencesOf = (text: string) => text.split(/(?<=[.!?])\s+|(?<=[。！？])\s*/);

/**
 * How closely a brand's texts tie a feature to the core. "노트북 수리" in one sentence is
 * the idea; 노트북 here and 수리 there may be about two different things.
 */
export function bond(
  feature: string,
  core: string,
  brand: { own: string; texts: string[]; questions: string[] },
  inCoreMarket: boolean,
): "together" | "near" | "apart" {
  const both = (text: string) => says(text, feature) && says(text, core);
  if (both(brand.own) || (inCoreMarket && says(brand.own, feature))) return "together";
  if (brand.questions.some(both) || brand.texts.flatMap(sentencesOf).some(both)) return "together";
  // An answer in the market of the core is about the core even when it does not say so.
  return brand.texts.some((t) => both(t) || (inCoreMarket && says(t, feature))) ? "near" : "apart";
}
const BOND = { together: 1, near: 0.75, apart: 0.4 };

/** Everything the AI answers of a market say about each brand. */
export function describeAll(results: QuestionResult[]): Map<string, Described> {
  const brands = new Map<string, Described>();
  for (const result of results) {
    const models = new Map(result.models.map((m) => [m.model_id, m.name]));
    const named = new Map(result.entities.map((e) => [e.id, e]));
    const mentions = new Map<string, number>();
    for (const c of result.cells_4w.cells) {
      if (c.mentions > 0) mentions.set(c.entity_id, (mentions.get(c.entity_id) ?? 0) + c.mentions);
    }
    for (const [id, count] of mentions) {
      const entity = named.get(id);
      if (!entity) continue;
      const { name, slug } = entity;
      const brand = brands.get(id) ?? { name, slug, texts: [], questions: [] };
      brand.questions.push({ text: result.question.text, mentions: count });
      brands.set(id, brand);
    }
    for (const answer of result.responses) {
      if (answer.status !== "ok" || !answer.response_text) continue;
      const names = answer.entities.map((e) => e.name);
      for (const e of answer.entities) {
        const text = describeBrand(answer.response_text, e.name, names.filter((n) => n !== e.name));
        const brand = brands.get(e.id) ?? { name: e.name, slug: named.get(e.id)?.slug, texts: [], questions: [] };
        if (text) brand.texts.push({ text, model: models.get(answer.model_id) ?? answer.model_id });
        brands.set(e.id, brand);
      }
    }
  }
  return brands;
}

/** Starts a description at the sentence that shows the feature, if one does. */
function focusOn(text: string, features: string[]): string {
  const sentences = sentencesOf(text);
  const at = sentences.findIndex((s) => features.some((f) => says(s, f)));
  return at > 0 ? sentences.slice(at).join(" ") : text;
}

/** 접이식 알루미늄 노트북 거치대 is what anyone would call such a thing, so it names no brand. */
function isPlainName(name: string, core: string): boolean {
  const words = name.split(/[\s·+,/()!]+/).filter(Boolean);
  const plain = (w: string) => w === core || isFaint(w) || [GOODS, APPS, GLOSSARY].some((list) => list.has(w)) || /^\d+[가-힣a-z]*$/i.test(w);
  return words.length > 1 && says(name, core) && words.every(plain);
}

/** 빨대 블록 and 빨대컵 begin with the 빨대 but are a toy and a cup. */
function isAnother(name: string, core: string): boolean {
  const rest = name.startsWith(core) ? name.slice(core.length).trim() : "";
  return /^[가-힣]{1,}/.test(rest) && !rest.startsWith(core) && !isFaint(rest.split(/\s+/)[0]);
}

export function scoreBrands(
  understanding: Understanding,
  category: CategoryRef | null,
  rankings: Ranking[],
  entities: Entity[],
  described: Map<string, Described>,
  marketWeights: Weight[] = weigh(understanding),
): ScoredBrand[] {
  const { core, features, object } = understanding;
  const weights = weigh(understanding);
  const ranks = new Map(rankings.map((r) => [r.id, r.rank]));
  const names = new Map<string, string>([
    ...[...described].map(([id, d]): [string, string] => [id, d.name]),
    ...rankings.map((r): [string, string] => [r.id, r.name]),
    ...entities.map((e): [string, string] => [e.id, e.name]),
  ]);
  const found = new Map(entities.map((e) => [e.id, e]));
  const slugs = new Map([...rankings, ...entities].map((e) => [e.id, e.slug]));
  const coreMarket = Boolean(category && core && isMarketOf(category, core));
  // In the market of the core, every question is about the core.
  const mentionsFor = (d: Described | undefined, word: string) =>
    (d?.questions ?? [])
      .filter((q) => (word === core && coreMarket) || says(q.text, word))
      .reduce((n, q) => n + q.mentions, 0);
  const most = new Map(
    weights.map(({ word }) => [word, Math.max(1, ...[...described.values()].map((d) => mentionsFor(d, word)))]),
  );

  // Galaxy answers compare it with the iPhone, so in its own market a name counts only as a name.
  const makers = understanding.keywords.filter(
    (w) => w === core || (category && BRANDS.get(w)?.markets.includes(category.key)),
  ).filter((w) => BRANDS.has(w));

  return [...names]
    .flatMap(([id, name]): ScoredBrand[] => {
      // "무선 이어폰" listed as a brand is the idea itself, not a competitor.
      if (makers.length === 0 && compact(name) === compact(understanding.keywords.join(""))) return [];
      const texts = described.get(id)?.texts ?? [];
      const entity = found.get(id);
      const own = [name, ...makers.filter((w) => goesBy(name, w)), ...(entity?.categories.map((c) => c.name_ko) ?? [])].join(" ");
      const questions = described.get(id)?.questions ?? [];
      // Named in answers to "무선 이어폰 추천해 줘" means it is a 무선 이어폰.
      const all = [own, ...texts.map((t) => t.text), ...questions.map((q) => q.text)].join(" ");
      const strength = questions.reduce((n, q) => {
        const likeness = weights.reduce((sum, w) => (says(q.text, w.word) ? sum + w.weight : sum), 0);
        return n + q.mentions * (10 + likeness);
      }, 0);
      if (contradicts(all, features)) return [];
      const inMarket = ranks.has(id) || described.has(id);
      if (!inMarket && entity?.categories.length === 0 && core && (isAnother(name, core) || isPlainName(name, core))) return [];

      // 0 to 1: named often in questions about the word, described with it, or called by it.
      const evidence = (word: string) => {
        const asked = Math.sqrt(mentionsFor(described.get(id), word) / most.get(word)!);
        const told = texts.filter((t) => says(t.text, word)).length;
        return 1 - (1 - 0.8 * asked) * (1 - (0.7 * told) / (told + 1)) * (says(own, word) ? 0.75 : 1); // a name is only a claim
      };

      let score = 0;
      let fit = 0;
      let alike = 0;
      const matched: string[] = [];
      let weakest: ScoredBrand["bond"] = "together";
      for (const [i, { word, weight }] of weights.entries()) {
        const share = marketWeights[i].weight;
        if (says(makers.includes(word) ? own : all, word) || (word === core && inMarket && coreMarket)) {
          score += weight;
          let tie: ScoredBrand["bond"] = "together";
          if (core && word !== core) {
            const said = { own, texts: texts.map((t) => t.text), questions: questions.map((q) => q.text) };
            // 무선 must describe the 펜슬, and the 펜슬 must be what is repaired.
            const describes = object && object.words.includes(word) && word !== object.head;
            tie = describes
              ? bond(word, object.head, said, false)
              : bond(word, core, said, inMarket && coreMarket);
            if (BOND[tie] < BOND[weakest]) weakest = tie;
          }
          fit += share * (0.5 + 0.5 * evidence(word)) * BOND[tie];
          matched.push(word);
        } else if (word === core && inMarket) {
          fit += share * 0.4;
          score += weight * 0.6; // a neighbouring market: 병원 예약 앱 for 치과 예약
        } else if (word !== core && !negationOf(word) && !phraseOf(word)) {
          const related = twistsOf([word]).find((t) => t.length > 1 && all.includes(t) && says(all, t));
          if (related) {
            score += weight / 2;
            fit += share * 0.35;
            matched.push(related);
          }
        }
      }
      if (entity?.match?.kind === "semantic") {
        // Closeness in meaning to the whole sentence. For a product it must be the
        // same kind of thing: 쌀 과자 is close to 쌀로 만든 빵 but is not bread.
        const sameKind = !understanding.isProduct || (core !== null && matched.includes(core));
        if (sameKind) {
          alike = entity.match.score * 100;
          score = Math.max(score, alike);
          fit = Math.max(fit, alike);
        }
      }

      const telling = (t: string) =>
        features.filter((f) => says(t, f)).length * 2 + Math.min(t.length, 170) / 170;
      const best = texts.length
        ? texts.reduce((a, b) => (telling(b.text) > telling(a.text) ? b : a))
        : null;
      return [{
        id,
        slug: slugs.get(id) ?? described.get(id)?.slug,
        name,
        score: Math.round(score),
        fit: Math.round(fit),
        rank: ranks.get(id) ?? null,
        strength,
        matched,
        alike: Math.round(alike),
        bond: weakest,
        quote: best && { text: shorten(focusOn(best.text, features), 110), model: best.model },
      }];
    })
    .sort((a, b) => b.score - a.score || b.strength - a.strength || (a.rank ?? 999) - (b.rank ?? 999));
}

/**
 * Splits what covers some of the twist from what only shares the market. A brand of a thing must
 * be tied to the thing itself: glass plates share the market and the 유리 of a 유리 빨대, but
 * they are no 빨대. This holds for words nobody listed, too.
 */
export function splitBrands(brands: ScoredBrand[], { core, features, isProduct, onlyWares }: Understanding) {
  // What an app does takes more than one word: 약 복용 알림 is not any app about 약.
  const words = features.length + 1;
  const isOne = (b: ScoredBrand) => (!isProduct && (b.matched.length * 2 >= words || b.alike >= 70)) || core === null || (isProduct && b.matched.includes(core));
  /** The thing itself, when nothing GenRank has says a word of it: then no brand is even similar. */
  const silent = brands.some(isOne) ? null : core;
  const bar = features.length === 0 ? 100 : isProduct ? CORE_WEIGHT + 1 : 60;
  const covering = brands.filter((b) => b.score >= bar && isOne(b));
  const close = [...covering].sort((a, b) => b.fit - a.fit).slice(0, 10);
  const ids = new Set(covering.map((b) => b.id));
  // Most earphones are wireless without saying so: for 유선, only proof counts.
  const needsProof = features.some((f) => f.includes("유선"));
  const rivals = (needsProof ? [] : brands)
    .filter((b) => (b.rank !== null || b.strength > 0) && !ids.has(b.id) && (silent !== null || isOne(b)))
    .sort((a, b) => b.strength - a.strength || (a.rank ?? 999) - (b.rank ?? 999))
    .slice(0, 10);
  // A service is described across an answer, so its words need not share a sentence.
  // GenRank's meaning match rarely passes 80, so 70 already means the same service.
  const isSame = (b: ScoredBrand) =>
    (b.score >= 95 && (b.bond !== "apart" || !isProduct)) ||
    (!isProduct && b.alike >= 70 && b.matched.length > 0);
  if (!onlyWares && covering.some(isSame)) {
    // The very same thing is out there: what is only like it steps back among the others.
    const same = covering.filter(isSame).sort((a, b) => b.fit - a.fit);
    const like = close.filter((b) => !isSame(b));
    return { close: same.slice(0, 10), rivals: [...like, ...rivals].slice(0, 10), near: close, verdict: "exists" as Verdict, silent };
  }
  const verdict: Verdict = covering.length > 0 ? "similar" : "none";
  return { close, rivals, /** The same and the like of it together. */ near: close, verdict, silent };
}

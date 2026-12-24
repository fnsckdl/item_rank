import { describeBrand, says, shorten } from "./analysis.ts";
import type { CategoryRef, Entity, QuestionResult, Ranking } from "./genrank";
import { isMarketOf, twistsOf, type Understanding } from "./idea.ts";

/** The core of an idea decides its competitors; the features tell how close they are. */
export const CORE_WEIGHT = 70;

export function weigh({ core, features }: Understanding): { word: string; weight: number }[] {
  if (!core) return [];
  if (features.length === 0) return [{ word: core, weight: 100 }];
  const each = (100 - CORE_WEIGHT) / features.length;
  return [{ word: core, weight: CORE_WEIGHT }, ...features.map((word) => ({ word, weight: each }))];
}

export interface ScoredBrand {
  id: string;
  name: string;
  /** 0 to 100: how much of the idea this brand already covers. */
  score: number;
  rank: number | null;
  /** How often AI names it for questions like this idea, weighted by how alike they are. */
  strength: number;
  matched: string[];
  quote: { text: string; model: string } | null;
}

export type Verdict = "exists" | "similar" | "none";

export interface Described {
  name: string;
  texts: { text: string; model: string }[];
  /** Questions whose answers name the brand, with how often in four weeks. */
  questions: { text: string; mentions: number }[];
}

// Being one rules out the other: AirPods are no rival to 유선 이어폰.
const OPPOSITES: [string[], string[]][] = [
  [["유선"], ["무선", "블루투스", "에어팟", "AirPods", "버즈", "Buds"]],
  [["여성"], ["남성"]],
  [["중고"], ["새 제품", "신제품"]],
  [["비건", "식물성"], ["소고기", "돼지고기", "닭고기"]],
  [["어린이", "유아", "아이"], ["성인용", "시니어"]],
];

/** Whether a text is about the opposite of a feature and never about the feature. */
export function contradicts(text: string, features: string[]): boolean {
  return features.some((f) =>
    OPPOSITES.flatMap(([a, b]) => [[a, b], [b, a]]).some(
      ([mine, theirs]) =>
        mine.some((w) => f.includes(w)) &&
        theirs.some((w) => says(text, w)) &&
        !mine.some((w) => says(text, w)),
    ),
  );
}

/** Everything the AI answers of a market say about each brand. */
export function describeAll(results: QuestionResult[]): Map<string, Described> {
  const brands = new Map<string, Described>();
  for (const result of results) {
    const models = new Map(result.models.map((m) => [m.model_id, m.name]));
    const named = new Map(result.entities.map((e) => [e.id, e.name]));
    const mentions = new Map<string, number>();
    for (const c of result.cells_4w.cells) {
      if (c.mentions > 0) mentions.set(c.entity_id, (mentions.get(c.entity_id) ?? 0) + c.mentions);
    }
    for (const [id, count] of mentions) {
      const name = named.get(id);
      if (!name) continue;
      const brand = brands.get(id) ?? { name, texts: [], questions: [] };
      brand.questions.push({ text: result.question.text, mentions: count });
      brands.set(id, brand);
    }
    for (const answer of result.responses) {
      if (answer.status !== "ok" || !answer.response_text) continue;
      const names = answer.entities.map((e) => e.name);
      for (const e of answer.entities) {
        const text = describeBrand(answer.response_text, e.name, names.filter((n) => n !== e.name));
        const brand = brands.get(e.id) ?? { name: e.name, texts: [], questions: [] };
        if (text) brand.texts.push({ text, model: models.get(answer.model_id) ?? answer.model_id });
        brands.set(e.id, brand);
      }
    }
  }
  return brands;
}

/** Starts a description at the sentence that shows the feature, if one does. */
function focusOn(text: string, features: string[]): string {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const at = sentences.findIndex((s) => features.some((f) => says(s, f)));
  return at > 0 ? sentences.slice(at).join(" ") : text;
}

export function scoreBrands(
  understanding: Understanding,
  category: CategoryRef | null,
  rankings: Ranking[],
  entities: Entity[],
  described: Map<string, Described>,
): ScoredBrand[] {
  const { core, features } = understanding;
  const weights = weigh(understanding);
  const ranks = new Map(rankings.map((r) => [r.id, r.rank]));
  const names = new Map<string, string>([
    ...[...described].map(([id, d]): [string, string] => [id, d.name]),
    ...rankings.map((r): [string, string] => [r.id, r.name]),
    ...entities.map((e): [string, string] => [e.id, e.name]),
  ]);
  const found = new Map(entities.map((e) => [e.id, e]));
  const coreMarket = Boolean(category && core && isMarketOf(category, core));

  return [...names]
    .flatMap(([id, name]): ScoredBrand[] => {
      const texts = described.get(id)?.texts ?? [];
      const entity = found.get(id);
      const own = [name, ...(entity?.categories.map((c) => c.name_ko) ?? [])].join(" ");
      const questions = described.get(id)?.questions ?? [];
      // Named in answers to "무선 이어폰 추천해 줘" means it is a 무선 이어폰.
      const all = [own, ...texts.map((t) => t.text), ...questions.map((q) => q.text)].join(" ");
      const strength = questions.reduce((n, q) => {
        const likeness = weights.reduce((sum, w) => (says(q.text, w.word) ? sum + w.weight : sum), 0);
        return n + q.mentions * (10 + likeness);
      }, 0);
      if (contradicts(all, features)) return [];
      const inMarket = ranks.has(id) || described.has(id);

      let score = 0;
      const matched: string[] = [];
      for (const { word, weight } of weights) {
        if (says(all, word) || (word === core && inMarket && coreMarket)) {
          score += weight;
          matched.push(word);
        } else if (word === core && inMarket) {
          score += weight * 0.6; // a neighbouring market: 병원 예약 앱 for 치과 예약
        } else if (word !== core) {
          const related = twistsOf([word]).find((t) => t.length > 1 && all.includes(t));
          if (related) {
            score += weight / 2;
            matched.push(related);
          }
        }
      }
      if (entity?.match?.kind === "semantic") {
        // Closeness in meaning to the whole sentence. For a product it must be the
        // same kind of thing: 쌀 과자 is close to 쌀로 만든 빵 but is not bread.
        const sameKind = !understanding.isProduct || (core !== null && matched.includes(core));
        if (sameKind) score = Math.max(score, entity.match.score * 100);
      }

      const telling = (t: string) =>
        features.filter((f) => says(t, f)).length * 2 + Math.min(t.length, 170) / 170;
      const best = texts.length
        ? texts.reduce((a, b) => (telling(b.text) > telling(a.text) ? b : a))
        : null;
      return [{
        id,
        name,
        score: Math.round(score),
        rank: ranks.get(id) ?? null,
        strength,
        matched,
        quote: best && { text: shorten(focusOn(best.text, features), 110), model: best.model },
      }];
    })
    .sort((a, b) => b.score - a.score || b.strength - a.strength || (a.rank ?? 999) - (b.rank ?? 999));
}

/** Splits what covers some of the twist from what only shares the market. */
export function splitBrands(brands: ScoredBrand[], { features, isProduct }: Understanding) {
  const bar = features.length === 0 ? 100 : isProduct ? CORE_WEIGHT + 1 : 60;
  const close = brands.filter((b) => b.score >= bar).slice(0, 10);
  const ids = new Set(close.map((b) => b.id));
  // Most earphones are wireless without saying so: for 유선, only proof counts.
  const needsProof = features.some((f) => f.includes("유선"));
  const rivals = (needsProof ? [] : brands)
    .filter((b) => (b.rank !== null || b.strength > 0) && !ids.has(b.id))
    .sort((a, b) => b.strength - a.strength || (a.rank ?? 999) - (b.rank ?? 999))
    .slice(0, 10);
  const top = close[0];
  // GenRank's meaning match rarely passes 80, so 70 already means the same service.
  const same = top && (top.score >= 95 || (!isProduct && top.score >= 70 && top.matched.length > 0));
  const verdict: Verdict = same ? "exists" : top ? "similar" : "none";
  return { close, rivals, verdict };
}

/** How the market is already divided: each question people ask, with its leading brands. */
export function segments(results: QuestionResult[], limit = 8) {
  return results.slice(0, limit).flatMap((r) => {
    const names = new Map(r.entities.map((e) => [e.id, e.name]));
    const mentions = new Map<string, number>();
    for (const c of r.cells_4w.cells) {
      mentions.set(c.entity_id, (mentions.get(c.entity_id) ?? 0) + c.mentions);
    }
    const leaders = [...mentions]
      .filter(([id, n]) => n > 0 && names.has(id))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => names.get(id)!);
    return leaders.length ? [{ slug: r.question.slug, text: r.question.text, leaders }] : [];
  });
}

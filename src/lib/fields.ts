import "server-only";
import {
  abroadOnlyForField,
  INTEREST_FIELDS,
  pickFieldDirections,
  selectFieldQuestions,
  type FieldPick,
  type InterestField,
} from "./field.ts";
import snapshot from "./fields.json" with { type: "json" };
import { onlyAbroad } from "./findings";
import { callsMade, getCategories, getQuestionResults, getQuestions, type Question } from "./genrank";

const building = () => process.env.NEXT_PHASE === "phase-production-build";
const PATIENCE_MS = 25_000;
const CANDIDATES_PER_FIELD = 8;

/** Builds up to 3 recommended directions for one interest field from GenRank's current edition. */
export async function lookField(field: InterestField): Promise<FieldPick | null> {
  const [ko, en, ja, abroadGaps, questionLists] = await Promise.all([
    getCategories("ko"),
    getCategories("en"),
    getCategories("ja"),
    onlyAbroad(),
    Promise.all(field.sources.map((key) => getQuestions("ko", key).then((r) => r.questions))),
  ]);

  const allQuestions: Question[] = questionLists.flat();
  const limit = field.id === "software" ? 16 : CANDIDATES_PER_FIELD;
  const picked = selectFieldQuestions(allQuestions, limit);
  if (picked.length === 0) return null;

  const { results } = await getQuestionResults(
    "ko",
    picked.map((p) => p.slug),
  );
  if (results.length === 0) return null;

  const markets = new Map(ko.categories.map((c) => [c.key, c]));
  const abroadMarkets = {
    en: new Map(en.categories.map((c) => [c.key, c])),
    ja: new Map(ja.categories.map((c) => [c.key, c])),
  };
  const fallback = markets.get(field.sources[0]);
  const directions = pickFieldDirections({
    results,
    interest: new Map(picked.map((p) => [p.slug, p.interest])),
    markets,
    abroadMarkets,
    fallbackMarket: { key: field.sources[0], name: fallback?.name_ko ?? field.name },
  });
  if (directions.length === 0) return null;

  const week = results.map((r) => r.week_start).sort().at(-1) ?? "";
  return {
    id: field.id,
    name: field.name,
    hint: field.hint,
    week,
    directions,
    abroadOnly: abroadOnlyForField(field, abroadGaps),
  };
}

/**
 * Recommended directions for every interest field. Renews at most one uncached field per visit
 * so visitors never wait and the minute's quota stays free; falls back to the bundled snapshot.
 */
export async function fieldPicks(): Promise<FieldPick[]> {
  const kept = new Map((snapshot.fields as FieldPick[]).map((f) => [f.id, f]));
  const until = performance.now() + PATIENCE_MS;
  const all: FieldPick[] = [];
  let reachable = !building();
  const before = callsMade();

  for (const field of INTEREST_FIELDS) {
    let fresh: FieldPick | null = null;
    if (reachable && callsMade() === before && performance.now() < until) {
      try {
        fresh = await lookField(field);
      } catch (error) {
        console.error(`Field "${field.id}" could not be renewed:`, error);
        reachable = false;
      }
    }
    const shown = fresh ?? kept.get(field.id);
    if (shown && shown.directions.length > 0) all.push(shown);
  }
  return all;
}

import { standings } from "./analysis.ts";
import type { QuestionResult, Ranking } from "./genrank";
import type { Understanding } from "./idea";
import { splitBrands, type ScoredBrand, type Verdict } from "./score.ts";

export interface Named {
  name: string;
  slug?: string;
}

export type Change =
  | { kind: "verdict"; from: Verdict; to: Verdict; brands: Named[] }
  | { kind: "joined"; brands: Named[] }
  | { kind: "climbed"; brands: (Named & { from: number; to: number })[] }
  | { kind: "leader"; from: Named; to: Named }
  | { kind: "share"; from: number; to: number };

/** What the list of kept ideas is told about one of them. */
export interface Weekly {
  week: string;
  market: { key: string; name: string };
  verdict: Verdict;
  lead: (Named & { share: number }) | null;
  /** 0 to 1: how much of the place is taken, and whether that leaves room. */
  taken: number;
  open: boolean;
  changes: Change[];
}

const SHOWN = 3;
const TOP = 10;
// A place or two is lost and won every week. In one week 7 of 31 markets had a climb like this.
const CLIMB = 3;
// In points. In one week 5 leaders of 208 questions moved as much.
const MOVED = 8;

export const percent = (share: number) => Math.round(share * 100);
const named = ({ name, slug }: Named): Named => ({ name, slug });

/** A question without its latest answers, the last of the four weeks GenRank counts. */
export function beforeLatest(result: QuestionResult): QuestionResult {
  const latest = new Map(
    result.responses
      .filter((a) => a.status === "ok")
      .map((a) => [a.model_id, new Set(a.entities.map((e) => e.id))]),
  );
  const cells = result.cells_4w.cells.map((c) => {
    const names = latest.get(c.model_id);
    if (!names) return c;
    return { ...c, trials: c.trials - 1, mentions: c.mentions - (names.has(c.entity_id) ? 1 : 0) };
  });
  return { ...result, responses: [], cells_4w: { ...result.cells_4w, cells } };
}

/** Brands the latest answers name and neither the weeks before nor the last ranking did. */
function newcomers(results: QuestionResult[], rankings: Ranking[]): Set<string> {
  const known = new Set(rankings.filter((r) => r.previous_rank !== null).map((r) => r.id));
  const here = new Set<string>();
  for (const result of results) {
    const { cells } = beforeLatest(result).cells_4w;
    if (cells.every((c) => c.trials === 0)) continue; // asked for the first time: all would be new
    for (const c of cells) if (c.mentions > 0) known.add(c.entity_id);
    for (const a of result.responses) for (const e of a.entities) here.add(e.id);
  }
  return new Set([...here].filter((id) => !known.has(id)));
}

function leadChanges(result: QuestionResult): Change[] {
  const [now, before] = [standings(result), standings(beforeLatest(result))];
  const [to, from] = [now[0], before[0]];
  if (!to || !from) return [];
  const shareIn = (list: typeof now, id: string) => list.find((b) => b.id === id)?.share ?? 0;
  const changes: Change[] = [];
  // Sharing the first place, then or now, is no change of leader.
  if (shareIn(now, from.id) < to.share && shareIn(before, to.id) < from.share) {
    changes.push({ kind: "leader", from: named(from), to: named(to) });
  }
  const [was, is] = [percent(from.share), percent(to.share)];
  if (Math.abs(is - was) >= MOVED) changes.push({ kind: "share", from: was, to: is });
  return changes;
}

/**
 * What the latest week changed for an idea, the weightiest first. It takes no call: without its
 * latest answers, the four weeks GenRank counts are the three weeks before.
 */
export function latestChanges({
  brands,
  understanding,
  results,
  ranking,
  asked,
}: {
  brands: ScoredBrand[];
  understanding: Understanding;
  results: QuestionResult[];
  ranking: { week_start: string; rankings: Ranking[] };
  /** The question that asks for just the idea. */
  asked?: string;
}): { week: string; changes: Change[] } {
  const week = results.map((r) => r.week_start).sort().at(-1) ?? ranking.week_start;
  const latest = results.filter((r) => r.week_start === week);
  // On a day the quota ran out, the ranking at hand can be of another week.
  const rankings = ranking.week_start === week ? ranking.rankings : [];

  const fresh = newcomers(latest, rankings);
  const { close, verdict } = splitBrands(brands, understanding);
  const before = splitBrands(brands.filter((b) => !fresh.has(b.id)), understanding).verdict;
  const joined = close.filter((b) => fresh.has(b.id)).slice(0, SHOWN).map(named);
  const changes: Change[] = [];
  if (verdict !== before) {
    changes.push({ kind: "verdict", from: before, to: verdict, brands: joined });
  } else if (joined.length > 0) {
    changes.push({ kind: "joined", brands: joined });
  }

  const closest = new Set(close.map((b) => b.id));
  const climbed = rankings.flatMap((r) => {
    const from = r.previous_rank;
    if (!closest.has(r.id) || from === null) return [];
    const up = from > TOP && r.rank <= TOP && from - r.rank >= CLIMB;
    return up ? [{ ...named(r), from, to: r.rank }] : [];
  });
  if (climbed.length > 0) changes.push({ kind: "climbed", brands: climbed.slice(0, SHOWN) });

  const own = latest.find((r) => r.question.slug === asked);
  if (own) changes.push(...leadChanges(own));
  return { week, changes };
}

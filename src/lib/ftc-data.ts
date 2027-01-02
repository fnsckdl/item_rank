import "server-only";
import { unstable_cache } from "next/cache";
import {
  buildRealityCheck,
  matchFtcBrand,
  parseFtcRow,
  REALITY_CATEGORIES,
  type FtcBrand,
  type FtcRawRow,
  type RealityCheck,
  type RealityRow,
} from "./ftc.ts";
import snapshot from "./ftc.json" with { type: "json" };
import { callsMade, getRankings } from "./genrank";

const building = () => process.env.NEXT_PHASE === "phase-production-build";
const FTC_YEAR = snapshot.yr || "2025";
const FTC_URL = "https://apis.data.go.kr/1130000/FftcBrandFrcsStatsService/getBrandFrcsStats";
const KEEP_SECONDS = 30 * 24 * 60 * 60; // FTC updates annually; cache for 30 days.

async function fetchFtcBrandsFromApi(yr: string): Promise<FtcBrand[]> {
  const key = process.env.FTC_API_KEY;
  if (!key) return snapshot.brands as FtcBrand[];

  const rawAll: FtcRawRow[] = [];
  for (let page = 1; page <= 20; page++) {
    const url = new URL(FTC_URL);
    url.searchParams.set("serviceKey", key);
    url.searchParams.set("pageNo", String(page));
    url.searchParams.set("numOfRows", "1000");
    url.searchParams.set("yr", yr);
    url.searchParams.set("resultType", "json");
    const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`FTC API answered ${res.status}`);
    const data = (await res.json()) as { items?: FtcRawRow[]; totalCount?: number };
    const items = data.items ?? [];
    rawAll.push(...items);
    if (rawAll.length >= (data.totalCount ?? 0) || items.length === 0) break;
  }
  const parsed = rawAll.map(parseFtcRow).filter((b): b is FtcBrand => b !== null);
  return parsed.length > 0 ? parsed : (snapshot.brands as FtcBrand[]);
}

/** Official FTC franchise ledger brands, refreshed from data.go.kr when FTC_API_KEY is set, backed by snapshot. */
export async function ftcBrands(): Promise<FtcBrand[]> {
  if (building() || !process.env.FTC_API_KEY) return snapshot.brands as FtcBrand[];
  try {
    return await unstable_cache(fetchFtcBrandsFromApi.bind(null, FTC_YEAR), ["ftc-brands", FTC_YEAR], {
      revalidate: KEEP_SECONDS,
    })();
  } catch (error) {
    console.error("FTC API refresh failed, using snapshot:", error);
    return snapshot.brands as FtcBrand[];
  }
}

/** Look up one brand in the official FTC franchise ledger. */
export async function findFtcBrand(name: string, allowedSectors?: string[]): Promise<FtcBrand | null> {
  const list = await ftcBrands();
  return matchFtcBrand(name, list, allowedSectors);
}

/** Look up multiple AI-recommended brands (for search results) and return unique FTC matches. */
export async function findFtcMatches(
  brands: { name: string; slug?: string }[],
  allowedSectors?: string[],
): Promise<{ name: string; slug?: string; ftc: FtcBrand }[]> {
  const list = await ftcBrands();
  const seen = new Set<string>();
  const matches: { name: string; slug?: string; ftc: FtcBrand }[] = [];
  for (const b of brands) {
    const ftc = matchFtcBrand(b.name, list, allowedSectors);
    if (!ftc || seen.has(ftc.brand)) continue;
    seen.add(ftc.brand);
    matches.push({ name: b.name, slug: b.slug, ftc });
  }
  return matches;
}

/**
 * AI-vs-FTC reality checks for the 5 featured franchise categories.
 * Refreshes at most one uncached category per revalidation and falls back to the bundled snapshot.
 */
export async function realityChecks(): Promise<RealityCheck[]> {
  const kept = new Map((snapshot.checks as RealityCheck[]).map((c) => [c.key, c]));
  if (building()) return snapshot.checks as RealityCheck[];

  const allBrands = await ftcBrands();
  const all: RealityCheck[] = [];
  let reachable = true;
  const before = callsMade();

  for (const spec of REALITY_CATEGORIES) {
    let fresh: RealityCheck | null = null;
    if (reachable && callsMade() === before) {
      try {
        const ranking = await getRankings("ko", spec.key, 10);
        const rows: RealityRow[] = [];
        const seen = new Set<string>();
        for (const r of ranking.rankings) {
          const ftc = matchFtcBrand(r.name, allBrands, spec.sectors);
          if (!ftc || seen.has(ftc.brand)) continue;
          seen.add(ftc.brand);
          rows.push({ aiRank: r.rank, aiName: r.name, aiSlug: r.slug, ftc });
        }
        fresh = buildRealityCheck({ spec, week: ranking.week_start ?? "", rows });
      } catch (error) {
        console.error(`Reality check "${spec.key}" could not be renewed:`, error);
        reachable = false;
      }
    }
    const shown = fresh ?? kept.get(spec.key);
    if (shown) all.push(shown);
  }
  return all;
}

// Writes src/lib/ftc.json:
// 1. Five featured AI-vs-FTC reality checks (GenRank top 10 rankings collided with FTC 2025 ledger)
// 2. A compact lookup index of active FTC franchise brands (stores >= 10) for search results and /brand/[slug]
//   npm run ftc
import { writeFileSync } from "node:fs";
import { registerHooks } from "node:module";

const LIB = new URL("../src/lib/", import.meta.url);
const memory = new Map();
globalThis.__remember = (load, key) => () => {
  const name = JSON.stringify(key);
  if (!memory.has(name)) memory.set(name, load());
  return memory.get(name);
};
const source = (text) => ({ url: `data:text/javascript,${encodeURIComponent(text)}`, shortCircuit: true });
registerHooks({
  resolve(name, context, next) {
    if (name === "server-only") return source("");
    if (name === "next/cache") return source("export const unstable_cache = (load, key) => globalThis.__remember(load, key);");
    if (/^\.\.?\//.test(name) && !/\.\w+$/.test(name) && context.parentURL?.startsWith(LIB.href)) {
      return next(`${name}.ts`, context);
    }
    return next(name, context);
  },
});

const { buildRealityCheck, matchFtcBrand, parseFtcRow, REALITY_CATEGORIES } = await import(new URL("ftc.ts", LIB).href);
const { getRankings } = await import(new URL("genrank.ts", LIB).href);

const ftcKey = process.env.FTC_API_KEY;
if (!ftcKey) throw new Error("FTC_API_KEY is not set in .env.local");

const YEAR = "2025";
const rawAll = [];
for (let page = 1; page <= 20; page++) {
  const url = new URL("https://apis.data.go.kr/1130000/FftcBrandFrcsStatsService/getBrandFrcsStats");
  url.searchParams.set("serviceKey", ftcKey);
  url.searchParams.set("pageNo", String(page));
  url.searchParams.set("numOfRows", "1000");
  url.searchParams.set("yr", YEAR);
  url.searchParams.set("resultType", "json");
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`FTC API answered ${res.status}`);
  const data = await res.json();
  const items = data.items ?? [];
  rawAll.push(...items);
  if (rawAll.length >= (data.totalCount ?? 0) || items.length === 0) break;
}

const parsed = rawAll.map(parseFtcRow).filter(Boolean);
console.log(`Loaded ${parsed.length} FTC brands (${YEAR})`);

const checks = [];
for (const spec of REALITY_CATEGORIES) {
  const ranking = await getRankings("ko", spec.key, 10);
  const rows = [];
  const seen = new Set();
  for (const r of ranking.rankings) {
    const ftc = matchFtcBrand(r.name, parsed, spec.sectors);
    if (!ftc || seen.has(ftc.brand)) continue;
    seen.add(ftc.brand);
    rows.push({ aiRank: r.rank, aiName: r.name, aiSlug: r.slug, ftc });
  }
  const check = buildRealityCheck({ spec, week: ranking.week_start ?? "", rows });
  if (check) {
    checks.push(check);
    console.log(`${spec.name} (${rows.length} matched): ${check.headline}`);
  }
}

// Keep active brands with >= 10 stores (plus any matched brand in checks) for fast offline lookup on /item and /brand.
const matchedBrands = new Set(checks.flatMap((c) => c.rows.map((r) => r.ftc.brand)));
const index = parsed.filter((b) => b.stores >= 20 || matchedBrands.has(b.brand));

const out = new URL("ftc.json", LIB);
writeFileSync(out, `${JSON.stringify({ yr: YEAR, checks, brands: index })}\n`);
console.log(`Saved ${checks.length} reality checks and ${index.length} active brands to src/lib/ftc.json`);

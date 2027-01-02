import { particle } from "./particle.ts";

export interface FtcBrand {
  yr: string;
  brand: string;
  corp: string;
  sector: string;
  subsector: string;
  stores: number;
  opened: number;
  closed: number;
  /** closed / (stores + closed) * 100, rounded to 1 decimal. Null when no stores and no closures. */
  closeRate: number | null;
  /** Annual average sales per store in 만 원 (10,000 KRW). Null when unreported (0). */
  avgSalesMan: number | null;
  /** Annual average sales per 3.3㎡ in 만 원. Null when unreported (0). */
  salesPerPyungMan: number | null;
}

export interface FtcRawRow {
  yr?: string;
  indutyLclasNm?: string;
  indutyMlsfcNm?: string;
  corpNm?: string;
  brandNm?: string;
  frcsCnt?: number;
  newFrcsRgsCnt?: number;
  ctrtEndCnt?: number;
  ctrtCncltnCnt?: number;
  avrgSlsAmt?: number;
  arUnitAvrgSlsAmt?: number;
}

export interface RealityRow {
  aiRank: number;
  aiName: string;
  aiSlug: string;
  ftc: FtcBrand;
}

export interface RealityCheck {
  key: string;
  name: string;
  week: string;
  yr: string;
  headline: string;
  summary: string;
  rows: RealityRow[];
}

export interface RealityCategorySpec {
  key: string;
  name: string;
  /** Allowed FTC subsectors/sectors for safe brand matching. */
  sectors: string[];
}

export const REALITY_CATEGORIES: RealityCategorySpec[] = [
  {
    key: "places-study-cafes",
    name: "스터디카페",
    sectors: ["기타 서비스", "임대", "교육 (교과)", "교육 (기타)"],
  },
  {
    key: "places-cafes",
    name: "카페·베이커리",
    sectors: ["커피", "제과제빵", "음료 (커피 외)", "아이스크림/빙수"],
  },
  {
    key: "services-restaurant-brands",
    name: "외식 프랜차이즈",
    sectors: ["치킨", "피자", "패스트푸드", "분식", "한식", "중식", "일식", "서양식", "기타 외식", "주점"],
  },
  {
    key: "services-beauty-hair",
    name: "미용실",
    sectors: ["이미용"],
  },
  {
    key: "services-home-laundry",
    name: "세탁 서비스",
    sectors: ["세탁"],
  },
];

/** Official FTC registry names that differ from how AI/users commonly call the brand. */
const ALIASES: Record<string, string[]> = {
  메가커피: ["메가엠지씨커피", "메가MGC커피"],
  투썸: ["투썸플레이스"],
  이디야: ["이디야커피"],
  BBQ: ["비비큐", "제너시스비비큐"],
  bhc: ["비에이치씨"],
  "동대문 엽기떡볶이": ["불닭발땡초동대문엽기떡볶이", "동대문엽기떡볶이"],
  파파존스: ["파파존스피자"],
  "Jaksim Study Cafe": ["작심스터디카페", "작심독서실"],
  "TOZ Study Cafe": ["토즈스터디카페", "토즈 스터디카페"],
  "Chosim Study Cafe": ["초심", "초심스터디카페"],
  "멘토즈 스터디카페": ["멘토즈"],
  "플랜트 스터디카페": ["플랜트"],
  리안헤어: ["리안"],
  Lloydbomb: ["로이드밤"],
  워시엔조이: ["워시엔조이 멤버스"],
  정상어학원: ["JLS정상어학원"],
};

export const normBrand = (name: string) =>
  name
    .replace(/\s+/g, "")
    .replace(/[()[\]·\-_&'’.]/g, "")
    .toLowerCase();

/** Extracts base name and parenthetical variants: "컴포즈커피(COMPOSE COFFEE)" → ["컴포즈커피", "COMPOSE COFFEE"]. */
export function nameVariants(raw: string): string[] {
  const trimmed = raw.trim();
  const out = new Set<string>([normBrand(trimmed)]);
  const withoutParen = trimmed.replace(/\([^)]*\)/g, " ").trim();
  if (withoutParen) out.add(normBrand(withoutParen));
  for (const m of trimmed.matchAll(/\(([^)]+)\)/g)) {
    if (m[1].trim()) out.add(normBrand(m[1]));
  }
  return [...out].filter((v) => v.length >= 2);
}

/** Converts one raw FTC API row (amounts in 천 원) to our normalized FtcBrand shape (amounts in 만 원). */
export function parseFtcRow(row: FtcRawRow): FtcBrand | null {
  const brand = (row.brandNm ?? "").trim();
  if (!brand) return null;
  const stores = Math.max(0, Number(row.frcsCnt ?? 0));
  const opened = Math.max(0, Number(row.newFrcsRgsCnt ?? 0));
  const closed = Math.max(0, Number(row.ctrtEndCnt ?? 0)) + Math.max(0, Number(row.ctrtCncltnCnt ?? 0));
  const denom = stores + closed;
  const closeRate = denom > 0 ? Math.round((closed / denom) * 1000) / 10 : null;
  const rawSales = Number(row.avrgSlsAmt ?? 0);
  const rawPyung = Number(row.arUnitAvrgSlsAmt ?? 0);
  return {
    yr: String(row.yr ?? ""),
    brand,
    corp: (row.corpNm ?? "").trim(),
    sector: (row.indutyLclasNm ?? "").trim(),
    subsector: (row.indutyMlsfcNm ?? "").trim(),
    stores,
    opened,
    closed,
    closeRate,
    // FTC reports amounts in 천 원 (1,000 KRW); divide by 10 to store in 만 원 (10,000 KRW).
    avgSalesMan: rawSales > 0 ? Math.round(rawSales / 10) : null,
    salesPerPyungMan: rawPyung > 0 ? Math.round(rawPyung / 10) : null,
  };
}

/** Matches an AI-recommended brand name to an official FTC brand, preferring exact/alias matches in the same sector. */
export function matchFtcBrand(aiName: string, list: FtcBrand[], allowedSectors?: string[]): FtcBrand | null {
  const pool =
    allowedSectors && allowedSectors.length > 0
      ? list.filter((b) => allowedSectors.includes(b.subsector) || allowedSectors.includes(b.sector))
      : list;
  const targets = [aiName, ...(ALIASES[aiName] ?? [])].flatMap(nameVariants);
  const targetSet = new Set(targets);

  const exact = pool
    .filter((b) => nameVariants(b.brand).some((v) => targetSet.has(v)))
    .sort((a, b) => b.stores - a.stores);
  if (exact[0]) return exact[0];

  // Fallback: when no exact match, check whole-name containment for longer Korean brand names (>= 3 chars).
  const longTargets = targets.filter((t) => t.length >= 3);
  if (longTargets.length === 0) return null;
  const contained = pool
    .filter((b) => {
      const variants = nameVariants(b.brand);
      return variants.some((v) => longTargets.some((t) => v === t || (v.length >= 3 && (v.includes(t) || t.includes(v)))));
    })
    .sort((a, b) => b.stores - a.stores);
  return contained[0] ?? null;
}

/** Formats 만 원 into plain Korean: 39000 → "3억 9,000만 원", 8999 → "8,999만 원". */
export function formatMan(man: number | null): string {
  if (man === null || man <= 0) return "미공개";
  const eok = Math.floor(man / 10000);
  const rest = man % 10000;
  if (eok > 0 && rest >= 100) {
    return `${eok}억 ${Math.round(rest / 100) * 100 === 10000 ? "" : `${(Math.round(rest / 100) * 100).toLocaleString("ko-KR")}만 `}원`.replace(
      " 원",
      "원",
    );
  }
  if (eok > 0) return `${eok}억 원`;
  return `${man.toLocaleString("ko-KR")}만 원`;
}

/** Short form for tables: 39000 → "3.9억", 8999 → "9,000만". */
export function shortMan(man: number | null): string {
  if (man === null || man <= 0) return "미공개";
  if (man >= 10000) return `${(man / 10000).toFixed(1)}억`;
  return `${man.toLocaleString("ko-KR")}만`;
}

/** Builds a category's AI-vs-FTC reality check with an automatically derived headline discovery. */
export function buildRealityCheck({
  spec,
  week,
  rows,
}: {
  spec: RealityCategorySpec;
  week: string;
  rows: RealityRow[];
}): RealityCheck | null {
  if (rows.length < 2) return null;
  const yr = rows[0].ftc.yr;
  const topAi = rows[0];
  const withSales = rows.filter((r) => r.ftc.avgSalesMan !== null);
  const bestSales = [...withSales].sort((a, b) => (b.ftc.avgSalesMan ?? 0) - (a.ftc.avgSalesMan ?? 0))[0];
  const highCloseTop = rows.find(
    (r) => r.aiRank <= 4 && r.ftc.closed >= 3 && r.ftc.stores + r.ftc.closed >= 10 && (r.ftc.closeRate ?? 0) >= 12,
  );
  const worstClose = [...rows]
    .filter((r) => r.ftc.closeRate !== null && r.ftc.closed >= 3 && r.ftc.stores + r.ftc.closed >= 10)
    .sort((a, b) => (b.ftc.closeRate ?? 0) - (a.ftc.closeRate ?? 0))[0];
  const safestLower = rows
    .filter((r) => r.aiRank > (highCloseTop?.aiRank ?? 1) && r.ftc.stores >= 50 && (r.ftc.closeRate ?? 100) <= 3)
    .sort((a, b) => (b.ftc.avgSalesMan ?? 0) - (a.ftc.avgSalesMan ?? 0))[0];

  let headline: string;
  let summary: string;

  if (highCloseTop && safestLower) {
    const pHigh = particle(highCloseTop.aiName, "은", "는");
    const pSafe = particle(safestLower.aiName, "은", "는");
    headline = `AI ${highCloseTop.aiRank}위 ${highCloseTop.aiName}, 실제 폐점률 ${highCloseTop.ftc.closeRate}%… ${safestLower.aiRank}위 ${safestLower.aiName}${pSafe} ${safestLower.ftc.closeRate}%`;
    summary = `${yr}년 공정위 정보공개서 기준 ${highCloseTop.aiName}${pHigh} 신규 개점 ${highCloseTop.ftc.opened}곳·폐점 ${highCloseTop.ftc.closed}곳인 반면, AI ${safestLower.aiRank}위 ${safestLower.aiName}${pSafe} 연매출 ${shortMan(safestLower.ftc.avgSalesMan)}원·폐점 ${safestLower.ftc.closed}곳에 그쳤습니다.`;
  } else if (
    bestSales &&
    topAi.ftc.avgSalesMan &&
    bestSales.aiRank > topAi.aiRank &&
    (bestSales.ftc.avgSalesMan ?? 0) >= topAi.ftc.avgSalesMan * 1.3
  ) {
    const ratio = ((bestSales.ftc.avgSalesMan ?? 0) / topAi.ftc.avgSalesMan).toFixed(1);
    headline = `AI 1위 ${topAi.aiName}(${shortMan(topAi.ftc.avgSalesMan)})보다 ${bestSales.aiRank}위 ${bestSales.aiName}(${shortMan(bestSales.ftc.avgSalesMan)}) 매출이 ${ratio}배`;
    summary = worstClose && (worstClose.ftc.closeRate ?? 0) >= 10
      ? `AI 추천 순위와 실제 점포 매출은 달랐습니다. ${worstClose.aiRank}위 ${worstClose.aiName}${particle(worstClose.aiName, "은", "는")} 한 해 ${worstClose.ftc.closed}곳이 문을 닫았습니다(폐점률 ${worstClose.ftc.closeRate}%).`
      : `AI가 가장 먼저 추천하는 브랜드가 실제 가맹점 평균 매출 1위는 아니었습니다(${yr}년 공정위 정보공개서 기준).`;
  } else if (worstClose && (worstClose.ftc.closeRate ?? 0) >= 10) {
    headline = `AI 추천 10위권 안에서도 폐점률이 ${worstClose.ftc.closeRate}%까지 벌어집니다`;
    summary = `${topAi.aiName}(폐점률 ${topAi.ftc.closeRate ?? 0}%)과 달리 ${worstClose.aiRank}위 ${worstClose.aiName}${particle(worstClose.aiName, "은", "는")} 한 해 ${worstClose.ftc.closed}곳이 계약 종료·해지됐습니다.`;
  } else {
    headline = `AI 추천 ${spec.name} 상위 브랜드의 ${yr}년 실제 매출과 폐점률`;
    summary = `AI 추천 1위 ${topAi.aiName}의 점포당 평균 연매출은 ${shortMan(topAi.ftc.avgSalesMan)}원, 폐점률은 ${topAi.ftc.closeRate ?? 0}%입니다.`;
  }

  return {
    key: spec.key,
    name: spec.name,
    week,
    yr,
    headline,
    summary,
    rows,
  };
}

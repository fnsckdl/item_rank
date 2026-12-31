import type { AbroadLanguage } from "./abroad";
import type { Advice } from "./advice";
import { particle } from "./particle.ts";
import { PLACES } from "./places.ts";
import type { Verdict } from "./score";
import type { Change, Named } from "./weekly";

/** Ideas whose answers differ between the three places, for the first screen. The first one is shown large. */
export const SHOWN = ["시니어 데이팅 앱", "셀프 빨래방", "무설탕 그래놀라", "디카페인 커피"];

export interface Found {
  /** Null when it could not be looked for. */
  verdict: Verdict | null;
  brands: Named[];
  total: number;
  quote: { text: string; model: string } | null;
  week: string | null;
}

export interface Finding {
  idea: string;
  market: { key: string; name: string };
  places: { ko: Found; en: Found | null; ja: Found | null };
  /** Asked of AI abroad and in no Korean question. */
  direction: { name: string; question: string; slug: string; language: AbroadLanguage } | null;
  /** Which way to go, the best first. */
  advice: Advice[];
  week: string;
  change: Change | null;
}

export interface OnlyAbroad {
  key: string;
  name: string;
  places: { language: AbroadLanguage; total: number; brands: Named[] }[];
}

const listed = (places: string[]) =>
  places.reduce((all, place) => `${all}${particle(all, "과", "와")} ${place}`);

/** Where the idea is and where it was not found, in one sentence. */
export function factOf({ places }: Pick<Finding, "places">): string {
  const looked = (["ko", "en", "ja"] as const).flatMap((key) => {
    const verdict = places[key]?.verdict;
    return verdict ? [{ name: PLACES[key], verdict }] : [];
  });
  const there = looked.filter((p) => p.verdict === "exists").map((p) => p.name);
  const rest = looked.filter((p) => p.verdict !== "exists");
  if (looked.length === 0) return "아직 확인하지 못했습니다";
  if (rest.length === 0) return `${there.join(", ")}에 ${there.length > 1 ? "모두 " : ""}이미 있습니다`;
  const elsewhere = listed(rest.map((p) => p.name));
  const outcome = rest.every((p) => p.verdict === "similar")
    ? "비슷한 것만 나왔습니다"
    : "똑같은 걸 찾지 못했습니다";
  return there.length > 0
    ? `${listed(there)}에는 있는데, ${elsewhere}에서는 ${outcome}`
    : `${rest.map((p) => p.name).join(", ")}에서 ${outcome}`;
}

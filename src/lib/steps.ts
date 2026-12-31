import type { PlaceKey } from "./places";
import type { Verdict } from "./score";
import type { Named } from "./weekly";

export interface Seen {
  place: PlaceKey;
  verdict: Verdict | null;
  brands: Named[];
}

export interface Look {
  place: PlaceKey;
  brand: Named;
  url: string;
}

const search = (place: PlaceKey, name: string) =>
  place === "ko"
    ? `https://search.naver.com/search.naver?query=${encodeURIComponent(name)}`
    : `https://www.google.com/search?q=${encodeURIComponent(name)}`;

/** The brand to learn from first: the same thing in Korea, else the same abroad, else what comes near. */
export function firstLook(seen: Seen[]): Look | null {
  const there = seen.filter((s) => s.brands.length > 0);
  const same = there.filter((s) => s.verdict === "exists");
  const next =
    same.find((s) => s.place === "ko") ?? same[0] ?? there.find((s) => s.verdict === "similar" && s.place === "ko");
  if (!next) return null;
  const [brand] = next.brands;
  return { place: next.place, brand, url: search(next.place, brand.name) };
}

/** What people in Korea may already be using: the answers to choose from. */
const CHOICES = 3;

/**
 * What to ask someone who might buy it. About what they did, not whether they like the idea:
 * to that everyone kindly says yes.
 */
export function questionsFor(idea: string, korean: Named[]): string[] {
  const names = korean.slice(0, CHOICES).map((b) => b.name);
  return [
    `최근에 ‘${idea}’ 같은 게 필요했던 때는 언제였나요?`,
    `그때 무엇을 사거나 이용하셨나요?${names.length > 0 ? ` (예: ${names.join(", ")}, 그냥 참았다)` : ""}`,
    "얼마를 냈고, 무엇이 가장 아쉬웠나요?",
  ];
}

export const messageOf = (questions: string[]) =>
  ["창업을 준비하면서 여쭤봅니다. 짧게 답해 주시면 큰 도움이 됩니다.", ...questions.map((q, i) => `${i + 1}. ${q}`)].join("\n");

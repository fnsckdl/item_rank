import type { Category, CategoryRef, Entity } from "./genrank";

export const MIN_IDEA = 2;
export const MAX_IDEA = 100; // GenRank's limit for q

// Words that say nothing about the market an idea belongs to.
const GENERIC = new Set([
  "ai", "앱", "어플", "어플리케이션", "애플리케이션", "서비스", "플랫폼", "사이트", "웹사이트", "웹",
  "프로그램", "시스템", "솔루션", "위한", "위해", "통해", "이용", "사용", "기반", "맞춤", "맞춤형",
  "사람", "사람들", "누구나", "자동", "온라인", "모바일", "스마트", "쉽게", "간편", "추천", "있는", "없는",
]);

// "가구" alone means furniture, so household phrases go before splitting.
const PHRASES = /(1인|일인|2인|맞벌이)\s*가구/g;

function stem(token: string): string {
  if (GENERIC.has(token.toLowerCase())) return "";
  const verb = token.match(/^(.*?)(해주는|해서|하는|하기|하고)$/);
  if (verb) return verb[1];
  if (/는$/.test(token)) return ""; // 파는, 찾는, 알려주는
  // 이/가/과/도 stay: 고양이, 전문가 and 피부과 end in them.
  return token.length >= 3 ? token.replace(/(에서|에게|으로|을|를|의|에|로|와)$/, "") : token;
}

export function normalizeIdea(raw: string | string[] | undefined): string {
  const text = Array.isArray(raw) ? raw[0] : raw;
  return (text ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_IDEA).trim();
}

export function extractKeywords(idea: string): string[] {
  const words = idea
    .replace(PHRASES, " ")
    .split(/[^\p{L}\p{N}]+/u)
    .map(stem)
    .filter((w) => w.length >= 2 && !GENERIC.has(w.toLowerCase()));
  return [...new Set(words)].slice(0, 4);
}

/** Few calls per idea: the key allows 30 a minute, 10 on Sundays. */
export function buildQueries(idea: string) {
  const keywords = extractKeywords(idea);
  const pairs = keywords.slice(1).map((w, i) => `${keywords[i]} ${w}`).slice(0, 2);
  const phrase = keywords.join(" ");
  return {
    // Descriptive text finds brands by meaning; bare keywords find them by name.
    entities: [...new Set([idea, phrase])].filter((q) => q.length >= MIN_IDEA),
    categories: keywords.length ? [...new Set([...pairs, ...keywords])] : [idea],
  };
}

export function mergeEntities(lists: Entity[][]): Entity[] {
  const best = new Map<string, Entity>();
  for (const entity of lists.flat()) {
    // Weak sound-alikes are unrelated names (치과 예약 → 지구화학).
    if (entity.match?.kind === "sound" && entity.match.score < 0.8) continue;
    const seen = best.get(entity.id);
    if (!seen || (entity.match?.score ?? 0) > (seen.match?.score ?? 0)) best.set(entity.id, entity);
  }
  // A name that merely contains the words is weaker than one close in meaning.
  const partial = (e: Entity) => Number(e.match?.kind === "name" || e.match?.kind === "alias");
  return [...best.values()]
    .sort((a, b) => partial(a) - partial(b) || (b.match?.score ?? 0) - (a.match?.score ?? 0))
    .slice(0, 8);
}

export function rankCategories(
  results: { query: string; categories: Category[] }[],
  entities: Entity[],
  idea = "",
): CategoryRef[] {
  // "치과 예약 플랫폼" is software for clinics, not a clinic.
  const wantsSoftware = /앱|어플|플랫폼|사이트|프로그램|소프트웨어|솔루션/.test(idea);
  const scores = new Map<string, { ref: CategoryRef; score: number }>();
  const add = (ref: CategoryRef, score: number) => {
    const entry = scores.get(ref.key) ?? { ref, score: 0 };
    entry.score += wantsSoftware && ref.key.startsWith("software-") ? score * 2 : score;
    scores.set(ref.key, entry);
  };
  for (const { query, categories } of results) {
    const weight = query.includes(" ") ? 1.6 : 1; // two words together are more specific
    for (const c of categories) if (c.brands > 0) add(c, (c.match?.score ?? 0) * weight);
  }
  for (const e of entities) {
    // A brand listed in many categories says little about any one of them.
    for (const c of e.categories) add(c, (e.match?.score ?? 0) / e.categories.length);
  }
  return [...scores.values()]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((e) => e.ref);
}

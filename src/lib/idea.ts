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
  const verb = token.match(/^(.*?)(해주는|해|해서|하는|하기|하고)$/);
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

// What a service does, not what it is about: 공유 alone leads a parking idea to
// file sharing, and 구독 leads a meal-kit idea to subscription boxes.
const ACTIONS = new Set([
  "공유", "구독", "예약", "비교", "거래", "판매", "구매", "관리", "검색", "연결", "매칭",
  "대여", "중개", "수거", "결제", "상담", "분석", "기록", "연습", "하루", "이용권",
]);

export function buildQueries(idea: string) {
  const keywords = extractKeywords(idea);
  const subjects = keywords.filter((k) => !ACTIONS.has(k));
  return {
    keywords,
    /** Tried only when the full sentence finds no brand. */
    phrase: keywords.join(" "),
    /** Two words together say more than either; worth one category search. */
    specific: keywords.slice(0, 2).join(" ") || idea,
    /** Tried only when nothing else places the idea in a category. */
    subject: subjects[0],
  };
}

type CategoryMatch = { query: string; categories: Category[] };

/** GenRank's name match, done on the category list we already hold. */
export function matchNames(keywords: string[], categories: Category[]): CategoryMatch[] {
  return keywords.map((query) => ({
    query,
    categories: categories.flatMap((c): Category[] => {
      const words = c.name_ko.split(/\s+/);
      const partial =
        c.name_ko.includes(query) ||
        words.some((w) => w.length >= 2 && !GENERIC.has(w) && query.startsWith(w)); // 세탁물, 세탁 서비스
      const score = c.name_ko === query ? 1 : words.includes(query) ? 0.7 : partial ? 0.5 : 0;
      return score > 0 ? [{ ...c, match: { kind: score === 1 ? "exact" : "name", score } }] : [];
    }),
  }));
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
  results: CategoryMatch[],
  entities: Entity[],
  idea = "",
): CategoryRef[] {
  // "치과 예약 플랫폼" is software for clinics, not a clinic.
  const wantsSoftware = /앱|어플|플랫폼|사이트|프로그램|소프트웨어|솔루션/.test(idea);
  const scores = new Map<string, { ref: CategoryRef; score: number }>();
  const add = (ref: CategoryRef, score: number) => {
    const entry = scores.get(ref.key) ?? { ref, score: 0 };
    entry.score += score;
    scores.set(ref.key, entry);
  };
  const subjectPlaced = results.some((r) => !ACTIONS.has(r.query) && r.categories.length > 0);
  for (const { query, categories } of results) {
    // Two words together are more specific; an action alone is not evidence.
    const action = ACTIONS.has(query);
    const weight = query.includes(" ") ? 1.6 : action ? 0.3 : 1;
    for (const c of categories) {
      if (c.brands === 0) continue;
      // For an app, what it does can name its category: 치과 예약 → 병원 예약 앱.
      const does = action && subjectPlaced && wantsSoftware && c.key.startsWith("software-");
      const named = weight === 1 && c.match?.kind !== "question" ? 1.5 : 1; // the subject itself
      add(c, (c.match?.score ?? 0) * (does ? 1 : weight * named));
    }
  }
  for (const e of entities) {
    // A brand listed in many categories says little about any one of them.
    for (const c of e.categories) add(c, (e.match?.score ?? 0) / e.categories.length);
  }
  return [...scores.values()]
    .filter((e) => e.score >= 0.35) // no category is better than a wrong one
    .map((e) => (wantsSoftware && e.ref.key.startsWith("software-") ? { ...e, score: e.score * 2.5 } : e))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((e) => e.ref);
}

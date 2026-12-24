import "server-only";

const BASE_URL = "https://www.genrank.com/api/v2";

// The Korean index changes weekly and the others monthly, so a day-long cache
// saves the key's quota (100 calls a day on Sundays) and is at most a day late.
const REVALIDATE_SECONDS = 24 * 60 * 60;

export type Language = "ko" | "en" | "ja";

export class GenRankError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "GenRankError";
  }
}

async function get<T>(
  path: string,
  language: Language,
  params: Record<string, string | number | undefined> = {},
): Promise<T> {
  const key = process.env.GENRANK_API_KEY;
  if (!key) {
    throw new GenRankError(500, "MISSING_KEY", "GENRANK_API_KEY is not set");
  }

  const url = new URL(BASE_URL + path);
  url.searchParams.set("language", language);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(name, String(value));
  }

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${key}` },
    cache: "force-cache", // required: requests with Authorization are not cached by default
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const retryAfter = Number(res.headers.get("retry-after"));
    throw new GenRankError(
      res.status,
      body?.code ?? "UNKNOWN",
      body?.error ?? `GenRank API answered ${res.status}`,
      retryAfter || undefined,
    );
  }
  return res.json();
}

export interface CategoryRef {
  key: string;
  name_ko: string;
  name_en: string;
  name_ja: string | null;
  level: number;
}

export interface Category extends CategoryRef {
  parent_key: string | null;
  questions: number;
  regional_questions: number;
  brands: number;
  leaders: { id: string; slug: string; name: string; score: number }[];
  match?: { kind: "exact" | "name" | "question"; score: number };
}

export interface Entity {
  id: string;
  slug: string;
  name: string;
  type: string;
  aliases: string[];
  website: string | null;
  categories: CategoryRef[];
  match?: {
    kind: "exact" | "name" | "alias" | "sound" | "semantic" | "website" | "domain";
    score: number;
  };
}

export interface Ranking {
  id: string;
  slug: string;
  name: string;
  rank: number;
  score: number;
  previous_rank: number | null;
}

/** Every category, in one call. */
export function getCategories(language: Language) {
  return get<{ total: number; categories: Category[] }>("/categories", language);
}

/** `q` must be 2 to 100 characters: a category name, key, or words from question texts. */
export function searchCategories(language: Language, q: string, limit = 10) {
  return get<{ total: number; categories: Category[] }>("/categories", language, { q, limit });
}

/** `q` must be 2 to 100 characters. Semantic matches exist for `ko` only. */
export function searchEntities(language: Language, q: string, limit = 10) {
  return get<{ entities: Entity[] }>("/entities/search", language, { q, limit });
}

export function getRankings(language: Language, categoryKey: string, limit = 20) {
  return get<{
    category: CategoryRef;
    week_start: string;
    previous_week: string | null;
    methodology_version: string;
    total: number;
    rankings: Ranking[];
  }>(`/categories/${encodeURIComponent(categoryKey)}/rankings`, language, { limit });
}

export interface Question {
  id: string;
  slug: string;
  text: string;
  status: "active" | "retired";
  rank: {
    score: number;
    basis: "none" | "search_only" | "estimate_only" | "combined";
  } | null;
}

export interface QuestionResult {
  question: { slug: string; text: string };
  week_start: string;
  models: { model_id: string; name: string }[];
  responses: {
    model_id: string;
    response_text: string | null;
    entities: { id: string; name: string; rank: number | null }[];
    status: "ok" | "empty" | "failed";
  }[];
  cells_4w: {
    from_week: string;
    to_week: string;
    cells: { model_id: string; entity_id: string; trials: number; mentions: number }[];
  };
  entities: { id: string; slug: string; name: string }[];
}

export interface Citations {
  week_start: string | null;
  answers: { model_id: string; answers: number }[];
  types: { type: string; by_model: { model_id: string; responses: number }[] }[];
  domains: {
    domain: string;
    type: string;
    responses: number;
    urls: { url: string; title: string | null; responses: number }[];
  }[];
}

export function getQuestions(language: Language, categoryKey: string) {
  return get<{ total: number; questions: Question[] }>(
    `/categories/${encodeURIComponent(categoryKey)}/questions`,
    language,
    { limit: 200 },
  );
}

/** Each question counts as one call toward the day and the month. */
export function getQuestionResults(language: Language, slugs: string[]) {
  return get<{ results: QuestionResult[]; missing: string[] }>("/questions/results", language, {
    slugs: [...slugs].sort().join(","), // one order, so the same set is one cache entry
  });
}

export function getCitations(language: Language, categoryKey: string) {
  return get<Citations>(`/categories/${encodeURIComponent(categoryKey)}/citations`, language, {
    limit: 5,
    urls: 1,
  });
}

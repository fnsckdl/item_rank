import "server-only";
import { unstable_cache } from "next/cache";
import { editionsToRead, type Run } from "./editions";

// Tests point this at a server that replays saved answers.
const BASE_URL = process.env.GENRANK_BASE_URL ?? "https://www.genrank.com/api/v2";

const HOUR = 60 * 60;
// An answer belongs to one edition and does not change, so it is kept until the next
// edition is out: every week for the Korean index, every month for the others.
const KEEP_SECONDS = 35 * 24 * HOUR;
const EDITION_CHECK_SECONDS = 6 * HOUR;
const GIVE_UP_MS = 15_000;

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

// One page takes several calls in a row. After one that could not be answered, the others get
// the same error at once for a while: nobody waits for each to fail, and none is spent in vain.
let refused: { error: GenRankError; at: number; seconds: number } | null = null;

function refuse(error: GenRankError, seconds: number): GenRankError {
  refused = { error, at: Date.now(), seconds };
  return error;
}

let asked = 0;
/** How many calls this server has made; a stored answer takes none. */
export const callsMade = () => asked;

async function request<T>(
  path: string,
  language: Language,
  params: Record<string, string | number | undefined> = {},
): Promise<T> {
  const key = process.env.GENRANK_API_KEY;
  if (!key) {
    throw new GenRankError(500, "MISSING_KEY", "GENRANK_API_KEY is not set");
  }

  const passed = refused ? (Date.now() - refused.at) / 1000 : 0;
  if (refused && passed < refused.seconds) {
    const { status, code, message, retryAfterSeconds: left } = refused.error;
    throw new GenRankError(status, code, message, left && Math.ceil(left - passed));
  }

  const url = new URL(BASE_URL + path);
  url.searchParams.set("language", language);
  for (const [name, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(name, String(value));
  }

  asked++;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${key}` },
    cache: "no-store", // kept per edition below
    signal: AbortSignal.timeout(GIVE_UP_MS),
  }).catch((cause) => {
    throw refuse(new GenRankError(503, "NO_ANSWER", `GenRank did not answer: ${cause}`), 10);
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const retryAfter = Number(res.headers.get("retry-after")) || undefined;
    const error = new GenRankError(
      res.status,
      body?.code ?? "UNKNOWN",
      body?.error ?? `GenRank API answered ${res.status}`,
      retryAfter,
    );
    // The minute's limit, the day's, or a server that is down: not this one call's fault.
    if (error.code === "RATE_LIMITED") refuse(error, retryAfter ?? 60);
    else if (error.code === "QUOTA_EXCEEDED") refuse(error, 60);
    else if (res.status > 500) refuse(error, 10);
    throw error;
  }
  return res.json();
}

/**
 * Next names a stored answer after the text of its loader, which every build writes anew. A bound
 * loader has no text of its own: the key alone counts, and a new build finds what the last stored.
 */
function stored<T>(key: string[], seconds: number, load: () => Promise<T>): Promise<T> {
  return unstable_cache(load.bind(null), key, { revalidate: seconds })();
}

function editions(language: Language): Promise<string[]> {
  return stored(["genrank-editions", language], EDITION_CHECK_SECONDS, async () => {
    const { runs } = await request<{ runs: Run[] }>("/runs", language, { weeks: 8 });
    const found = editionsToRead(runs, new Date());
    return found.length > 0 ? found : ["unknown"];
  }).catch((error) => {
    console.error("GenRank editions failed:", error);
    return ["unknown"];
  });
}

/** Loads once per edition. When the quota is used up, last edition's answer still serves. */
async function perEdition<T>(
  language: Language,
  name: string,
  load: () => Promise<T>,
): Promise<T> {
  const [current, previous] = await editions(language);
  const from = (edition: string) =>
    stored(["genrank", language, edition, name], KEEP_SECONDS, load);
  try {
    return await from(current);
  } catch (error) {
    if (!(error instanceof GenRankError) || error.status !== 429 || !previous) throw error;
    return from(previous);
  }
}

function get<T>(
  path: string,
  language: Language,
  params: Record<string, string | number | undefined> = {},
): Promise<T> {
  return perEdition(language, `${path}?${JSON.stringify(params)}`, () =>
    request<T>(path, language, params),
  );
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

/**
 * Every category, in one call. Read anew each week in every language: GenRank adds markets in
 * between the monthly editions abroad, and those would look empty until the next one.
 */
export function getCategories(language: Language) {
  const load = () => request<{ total: number; categories: Category[] }>("/categories", language);
  return perEdition("ko", language === "ko" ? "/categories?{}" : `/categories?{} ${language}`, load);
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
    /** Null in markets GenRank ranks no brand of. */
    week_start: string | null;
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
  question: { slug: string; text: string; categories?: string[] };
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

type Waiting = Map<string, { resolve: (r: QuestionResult | null) => void; reject: (e: unknown) => void }[]>;
const waiting = new Map<Language, Waiting>();
const GATHER_MS = 25;

/** Gathers questions asked for at the same moment into one request, for the minute's limit. */
function loadResult(language: Language, slug: string): Promise<QuestionResult | null> {
  let batch = waiting.get(language);
  if (!batch) {
    const mine: Waiting = new Map();
    batch = mine;
    waiting.set(language, mine);
    setTimeout(async () => {
      waiting.delete(language);
      try {
        const { results } = await request<{ results: QuestionResult[] }>(
          "/questions/results",
          language,
          { slugs: [...mine.keys()].join(",") },
        );
        const found = new Map(results.map((r) => [r.question.slug, r]));
        for (const [s, callers] of mine) callers.forEach((c) => c.resolve(found.get(s) ?? null));
      } catch (error) {
        for (const callers of mine.values()) callers.forEach((c) => c.reject(error));
      }
    }, GATHER_MS);
  }
  return new Promise((resolve, reject) => {
    batch.set(slug, [...(batch.get(slug) ?? []), { resolve, reject }]);
  });
}

/**
 * Each question counts as one call toward the day and the month, so each is kept on its
 * own: another idea in the same market finds most of them already here.
 */
export async function getQuestionResults(language: Language, slugs: string[]) {
  const results = await Promise.all(
    slugs.map((slug) => perEdition(language, `result:${slug}`, () => loadResult(language, slug))),
  );
  return { results: results.filter((r) => r !== null) };
}

export interface EntityOverview {
  entity: {
    id: string;
    slug: string;
    name: string;
    type: string;
    aliases: string[];
    website: string | null;
    description: string | null;
    score_summary: {
      inclusion_rate_4w: number;
      trials_4w: number;
      mentions_4w: number;
      questions: number;
    } | null;
  };
  categories: {
    key: string;
    name_ko: string;
    name_en: string;
    name_ja: string | null;
    level: number;
    rank: number;
    total: number;
    score: number;
    mentions_4w: number;
    questions: number;
  }[];
  questions: {
    slug: string;
    text: string;
    status: "active" | "retired";
    from_week: string;
    to_week: string;
    inclusion_rate_4w: number;
    mean_rank: number | null;
  }[];
  co_mentions: {
    id: string;
    slug: string;
    name: string;
    answers: number;
    questions: number;
    surfaces: number;
  }[];
  sources: {
    domain: string;
    type: string;
    answers: number;
    questions: number;
    surfaces: number;
  }[];
  runs: {
    week_start: string;
    status: string;
  }[];
}

/** One call for a brand's markets, top questions, co-mentions and cited sources. Null when not found. */
export async function getEntityOverview(language: Language, idOrSlug: string): Promise<EntityOverview | null> {
  try {
    return await get<EntityOverview>(`/entities/${encodeURIComponent(idOrSlug)}/overview`, language);
  } catch (error) {
    if (error instanceof GenRankError && (error.status === 404 || error.status === 410)) return null;
    throw error;
  }
}

export function getCitations(language: Language, categoryKey: string) {
  return get<Citations>(`/categories/${encodeURIComponent(categoryKey)}/citations`, language, {
    limit: 5,
    urls: 1,
  });
}

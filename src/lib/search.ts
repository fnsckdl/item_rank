import "server-only";
import {
  compareBrands,
  findOpenQuestions,
  leadersByModel,
  pickQuestions,
  says,
  sourceTypes,
} from "./analysis";
import {
  GenRankError,
  getCategories,
  getCitations,
  getQuestionResults,
  getQuestions,
  getRankings,
  searchCategories,
  searchEntities,
  type CategoryRef,
  type Entity,
} from "./genrank";
import {
  MAX_IDEA,
  SOFTWARE,
  buildQueries,
  guessSplit,
  matchNames,
  mergeEntities,
  rankCategories,
  respace,
  understand,
  vocabularyOf,
  type Understanding,
} from "./idea";
import { describeAll, scoreBrands, segments, splitBrands } from "./score";

export async function searchIdea(typed: string) {
  const failures: unknown[] = [];
  const attempt = async <T>(call: Promise<T>): Promise<T | null> => {
    try {
      return await call;
    } catch (error) {
      console.error("GenRank search failed:", error);
      failures.push(error);
      return null;
    }
  };

  // One call a day, shared by every idea.
  const index = (await attempt(getCategories("ko")))?.categories ?? [];

  const look = async (idea: string) => {
    const understanding = understand(idea);
    const { keywords, core } = understanding;
    const { phrase, specific } = buildQueries(idea, understanding);
    const [byMeaning, bySpecific] = await Promise.all([
      attempt(searchEntities("ko", idea)),
      attempt(searchCategories("ko", specific)),
    ]);

    let entities = mergeEntities([byMeaning?.entities ?? []]);
    const matches = matchNames(keywords, index);
    if (bySpecific) matches.push({ query: specific, categories: bySpecific.categories });
    let categories = rankCategories(matches, entities, idea);

    // Further calls only for what came back empty.
    const [byPhrase, bySubject] = await Promise.all([
      byMeaning && entities.length === 0 && phrase.length >= 2 && phrase !== idea
        ? attempt(searchEntities("ko", phrase))
        : null,
      (categories.length === 0 ||
        // 영어회화 앱 should not end up among language schools.
        (SOFTWARE.test(idea) && !categories.some((c) => c.key.startsWith("software-")))) &&
      core &&
      core.length >= 2 &&
      core !== specific
        ? attempt(searchCategories("ko", core))
        : null,
    ]);
    if (byPhrase) entities = mergeEntities([byPhrase.entities]);
    if (bySubject) matches.push({ query: core!, categories: bySubject.categories });
    if (byPhrase || bySubject) categories = rankCategories(matches, entities, idea);
    return { idea, understanding, entities, categories };
  };

  const spaced = respace(typed, vocabularyOf(index)).slice(0, MAX_IDEA);
  let found = await look(spaced);
  const guess = guessSplit(spaced);
  if (found.categories.length === 0 && failures.length === 0 && guess) {
    const again = await look(guess.slice(0, MAX_IDEA));
    if (again.categories.length > 0) found = again;
  }
  const empty = found.categories.length === 0 && found.entities.length === 0;
  if (empty && failures.length > 0) throw failures[0];
  return { ...found, incomplete: failures.length > 0 };
}

/** Weighs every brand GenRank knows in a market against the idea. */
export async function weighMarket(
  idea: string,
  understanding: Understanding,
  entities: Entity[],
  category: CategoryRef | null,
) {
  if (!category) {
    const brands = scoreBrands(understanding, null, [], entities, new Map());
    return { ...splitBrands(brands, understanding), segments: [], market: null, missing: [] };
  }
  const [ranking, { questions }] = await Promise.all([
    getRankings("ko", category.key, 100),
    getQuestions("ko", category.key),
  ]);
  const slugs = pickQuestions(idea, questions).picked.map((p) => p.slug);
  const { results } = slugs.length ? await getQuestionResults("ko", slugs) : { results: [] };
  const ordered = slugs.flatMap((slug) => results.find((r) => r.question.slug === slug) ?? []);

  const brands = scoreBrands(
    understanding,
    category,
    ranking.rankings,
    entities,
    describeAll(ordered),
  );
  return {
    ...splitBrands(brands, understanding),
    /** Features no question of this market asks about, so GenRank cannot name rivals for them. */
    missing: understanding.features.filter((f) => !questions.some((q) => says(q.text, f))),
    segments: segments(ordered),
    market: {
      total: ranking.total,
      week: ranking.week_start,
      questions: ordered.length,
      answers: ordered.reduce((n, r) => n + r.responses.filter((a) => a.response_text).length, 0),
    },
  };
}

export async function analyzeIdea(idea: string, categoryKey: string) {
  const [{ questions }, citations] = await Promise.all([
    getQuestions("ko", categoryKey),
    // The sources are an extra: the rest of the analysis stands without them.
    getCitations("ko", categoryKey).catch((error) => {
      console.error("GenRank citations failed:", error);
      return null;
    }),
  ]);
  const { picked, direct } = pickQuestions(idea, questions);
  if (picked.length === 0) return null;

  const { results } = await getQuestionResults("ko", picked.map((p) => p.slug));
  const main = picked.flatMap((p) => results.find((r) => r.question.slug === p.slug) ?? [])[0];
  if (!main) return null;

  const interest = new Map(picked.map((p) => [p.slug, p.interest]));
  return {
    direct,
    question: main.question.text,
    interest: interest.get(main.question.slug) ?? null,
    comparison: compareBrands(idea, main),
    openQuestions: findOpenQuestions(results, interest),
    models: leadersByModel(main),
    sources: citations && { types: sourceTypes(citations), domains: citations.domains.filter((d) => d.domain !== "genrank.com") },
  };
}

export function errorMessage(error: unknown): string {
  if (error instanceof GenRankError) {
    if (error.code === "RATE_LIMITED") {
      return `요청이 몰려 잠시 멈췄습니다. ${error.retryAfterSeconds ?? 60}초 뒤에 다시 검색해 주세요.`;
    }
    if (error.code === "QUOTA_EXCEEDED") {
      return "오늘 쓸 수 있는 조회 횟수를 모두 썼습니다. 내일 다시 검색해 주세요.";
    }
  }
  return "GenRank 데이터를 불러오지 못했습니다. 잠시 뒤에 다시 검색해 주세요.";
}

import "server-only";
import { compareBrands, findOpenQuestions, leadersByModel, pickQuestions, sourceTypes } from "./analysis";
import {
  GenRankError,
  getCategories,
  getCitations,
  getQuestionResults,
  getQuestions,
  searchCategories,
  searchEntities,
} from "./genrank";
import { buildQueries, matchNames, mergeEntities, rankCategories } from "./idea";

export async function searchIdea(idea: string) {
  const { keywords, phrase, specific, subject } = buildQueries(idea);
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

  // Two calls for a new idea; the category list is shared by all of them.
  const [index, byMeaning, bySpecific] = await Promise.all([
    attempt(getCategories("ko")),
    attempt(searchEntities("ko", idea)),
    attempt(searchCategories("ko", specific)),
  ]);
  if (!index && !byMeaning && !bySpecific) throw failures[0];

  let entities = mergeEntities([byMeaning?.entities ?? []]);
  const matches = matchNames(keywords, index?.categories ?? []);
  if (bySpecific) matches.push({ query: specific, categories: bySpecific.categories });
  let categories = rankCategories(matches, entities, idea);

  // Further calls only for what came back empty.
  const [byPhrase, bySubject] = await Promise.all([
    byMeaning && entities.length === 0 && phrase.length >= 2 && phrase !== idea
      ? attempt(searchEntities("ko", phrase))
      : null,
    categories.length === 0 && subject && subject !== specific
      ? attempt(searchCategories("ko", subject))
      : null,
  ]);
  if (byPhrase) entities = mergeEntities([byPhrase.entities]);
  if (bySubject) matches.push({ query: subject!, categories: bySubject.categories });
  if (byPhrase || bySubject) categories = rankCategories(matches, entities, idea);

  return { entities, categories, incomplete: failures.length > 0 };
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

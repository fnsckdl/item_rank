import "server-only";
import { GenRankError, searchCategories, searchEntities } from "./genrank";
import { buildQueries, mergeEntities, rankCategories } from "./idea";

export async function searchIdea(idea: string) {
  const queries = buildQueries(idea);
  const [entityResults, categoryResults] = await Promise.all([
    Promise.allSettled(queries.entities.map((q) => searchEntities("ko", q))),
    Promise.allSettled(
      queries.categories.map(async (q) => ({
        query: q,
        categories: (await searchCategories("ko", q)).categories,
      })),
    ),
  ]);

  const all = [...entityResults, ...categoryResults];
  const failures = all.filter((r) => r.status === "rejected");
  for (const f of failures) console.error("GenRank search failed:", f.reason);
  if (failures.length === all.length) throw failures[0].reason;

  const entities = mergeEntities(
    entityResults.flatMap((r) => (r.status === "fulfilled" ? [r.value.entities] : [])),
  );
  const categories = rankCategories(
    categoryResults.flatMap((r) => (r.status === "fulfilled" ? [r.value] : [])),
    entities,
  );
  return { entities, categories, incomplete: failures.length > 0 };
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

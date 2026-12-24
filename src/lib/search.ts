import "server-only";
import { cache } from "react";
import {
  directionsAbroad,
  markAll,
  marker,
  marketWords,
  unmark,
  untranslated,
  type AbroadLanguage,
} from "./abroad";
import {
  compareBrands,
  openness,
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
  isMarketOf,
  matchNames,
  mergeEntities,
  rankCategories,
  respace,
  understand,
  vocabularyOf,
  type Understanding,
} from "./idea";
import { askedAsIs, variantsOf } from "./variants";
import { describeAll, scoreBrands, splitBrands, weigh, weighByMarket } from "./score";
import { latestChanges, percent, type Weekly } from "./weekly";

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
    // A market named after the thing itself (커피, 세탁 서비스) needs no search.
    const named =
      core !== null &&
      !SOFTWARE.test(idea) &&
      index.some((c) => c.brands > 0 && isMarketOf(c, core));
    const [byMeaning, bySpecific] = await Promise.all([
      attempt(searchEntities("ko", idea)),
      named ? null : attempt(searchCategories("ko", specific)),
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
  return { ...found, failure: failures[0] };
}

/** The features no question mentions; 무선 펜슬 goes missing whole when nobody asks about 펜슬. */
function unasked({ features, object }: Understanding, questions: string[]): string[] {
  const missing = features.filter((f) => !questions.some((q) => says(q, f)));
  if (!object || !missing.includes(object.head)) return missing;
  return [object.phrase, ...missing.filter((f) => !object.words.includes(f))];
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
    return { ...splitBrands(brands, understanding), weights: weigh(understanding), asIs: null, variants: [], latest: null, market: null, missing: [] as string[] };
  }
  const [ranking, { questions }] = await Promise.all([
    getRankings("ko", category.key, 100),
    getQuestions("ko", category.key),
  ]);
  const { picked } = pickQuestions(idea, questions);
  const slugs = picked.map((p) => p.slug);
  const { results } = slugs.length ? await getQuestionResults("ko", slugs) : { results: [] };
  const ordered = slugs.flatMap((slug) => results.find((r) => r.question.slug === slug) ?? []);
  const interest = new Map(picked.map((p) => [p.slug, p.interest]));

  const weights = weighByMarket(understanding, questions.map((q) => q.text));
  const brands = scoreBrands(
    understanding,
    category,
    ranking.rankings,
    entities,
    describeAll(ordered),
    weights,
  );
  const asIs = askedAsIs(idea, understanding, ordered, interest);
  return {
    ...splitBrands(brands, understanding),
    weights,
    /** Features no question of this market asks about, so GenRank cannot name rivals for them. */
    missing: unasked(understanding, questions.map((q) => q.text)),
    asIs,
    variants: variantsOf(idea, understanding, ordered, interest),
    latest: latestChanges({ brands, understanding, results: ordered, ranking, asked: asIs?.slug }),
    market: {
      total: ranking.total,
      week: ranking.week_start,
      questions: ordered.length,
      answers: ordered.reduce((n, r) => n + r.responses.filter((a) => a.response_text).length, 0),
    },
  };
}

const TAKEN = { exists: 1, similar: 0.5, none: 0 };

/** Where a kept idea stands, and what the latest week changed for it. Null without a market. */
export async function weekOf(typed: string, categoryKey?: string): Promise<Weekly | null> {
  const { idea, understanding, entities, categories, failure } = await searchIdea(typed);
  if (failure) throw failure;
  const category = categories.find((c) => c.key === categoryKey) ?? categories[0] ?? null;
  const { verdict, asIs, latest } = await weighMarket(idea, understanding, entities, category);
  if (!category || !latest) return null;
  const lead = asIs?.lead;
  return {
    ...latest,
    market: { key: category.key, name: category.name_ko },
    verdict,
    lead: lead ? { name: lead.name, slug: lead.slug, share: percent(lead.share) } : null,
    taken: lead ? lead.share : TAKEN[verdict],
    open: lead ? openness(lead.share) === "open" : verdict === "none",
  };
}

/** Three questions a language gave the same verdicts as five, for four calls less. */
const QUESTIONS_ABROAD = 3;

/**
 * The same market in North America or Japan; null when GenRank has no brands there.
 * Kept for the length of a request, because two parts of the page read it.
 */
export const weighAbroad = cache(async (
  idea: string,
  understanding: Understanding,
  category: CategoryRef,
  language: AbroadLanguage,
) => {
  const { categories } = await getCategories(language);
  const local = categories.find((c) => c.key === category.key);
  if (!local || local.brands === 0) return null;
  const [ranking, { questions }, korean] = await Promise.all([
    getRankings(language, category.key, 100),
    getQuestions(language, category.key),
    getQuestions("ko", category.key),
  ]);
  const markets = marketWords(categories);
  const mark = marker(understanding.keywords, language, markets);
  const marked = questions.map((q) => ({ ...q, text: mark(q.text) }));
  const slugs = pickQuestions(idea, marked, QUESTIONS_ABROAD).picked.map((p) => p.slug);
  const { results } = slugs.length
    ? await getQuestionResults(language, slugs)
    : { results: [] };
  const brands = scoreBrands(
    understanding,
    category,
    ranking.rankings.map((r) => ({ ...r, name: mark(r.name) })),
    [],
    markAll(describeAll(results), mark),
    weighByMarket(understanding, marked.map((q) => q.text)),
  ).map((b) => ({
    ...b,
    name: unmark(b.name),
    quote: b.quote && { ...b.quote, text: unmark(b.quote.text) },
  }));
  return {
    ...splitBrands(brands, understanding),
    unknown: untranslated(understanding, category, language, markets),
    missing: unasked(understanding, marked.map((q) => q.text)),
    directions: directionsAbroad(idea, understanding, questions, korean.questions, language),
    week: ranking.week_start,
  };
});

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
    question: main.question,
    week: main.week_start,
    interest: interest.get(main.question.slug) ?? null,
    comparison: compareBrands(idea, main),
    sources: citations && { week: citations.week_start, types: sourceTypes(citations), domains: citations.domains.filter((d) => d.domain !== "genrank.com") },
  };
}

export function errorMessage(error: unknown, again = "검색해"): string {
  if (error instanceof GenRankError) {
    if (error.code === "RATE_LIMITED") {
      return `요청이 몰려 잠시 멈췄습니다. ${error.retryAfterSeconds ?? 60}초 뒤에 다시 ${again} 주세요.`;
    }
    if (error.code === "QUOTA_EXCEEDED") {
      return (error.retryAfterSeconds ?? 0) > 24 * 60 * 60
        ? `이번 달에 쓸 수 있는 조회 횟수를 모두 썼습니다. 다음 달 1일에 다시 ${again} 주세요.`
        : `오늘 쓸 수 있는 조회 횟수를 모두 썼습니다. 내일 다시 ${again} 주세요.`;
    }
  }
  return `GenRank 데이터를 불러오지 못했습니다. 잠시 뒤에 다시 ${again} 주세요.`;
}

import "server-only";
import { cache } from "react";
import {
  directionsAbroad,
  markAll,
  marker,
  marketWords,
  translate,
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
  type Category,
  type CategoryRef,
  type Entity,
} from "./genrank";
import { BRANDS } from "./brands";
import { GOODS } from "./goods";
import {
  MAX_IDEA,
  buildQueries,
  guessSplit,
  isApp,
  mergeEntities,
  respace,
  understand,
  vocabularyOf,
  without,
  type Understanding,
} from "./idea";
import { isMarketOf, isShop, matchList, matchNames, matchNear, namesOf, rankCategories, wholeWord } from "./market";
import { nearestMarkets } from "./nearest";
import { askedAsIs, variantsOf } from "./variants";
import { describeAll, scoreBrands, splitBrands, weigh, weighByMarket } from "./score";
import { isKoreanOnly, telling } from "./telling";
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
    // A market we have listed, or one named after the thing itself (커피), needs no search.
    const listed = matchList(idea, understanding, index);
    const sure = (core !== null && BRANDS.has(core) && listed.length > 0) || listed.some(
      // 전자담배 is no app, so that an app against 담배 is listed settles nothing.
      (m) => (m.listed ?? 0) >= 1 && (isApp(idea) || m.categories.some((c) => !c.key.startsWith("software-"))),
    );
    const named =
      sure || (core !== null && !isApp(idea) && index.some((c) => c.brands > 0 && isMarketOf(c, core)));
    const word = named ? null : wholeWord(idea, core);
    const [byMeaning, bySpecific, near] = await Promise.all([
      // GenRank finds other brands for 인공지능 than for AI, though they mean the same.
      attempt(searchEntities("ko", idea.replace(/인공지능(?=\s)/g, "AI"))),
      named ? null : attempt(searchCategories("ko", specific)),
      word ? nearestMarkets(word, isApp(idea)) : null,
    ]);

    let entities = mergeEntities([byMeaning?.entities ?? []]);
    const matches: Parameters<typeof rankCategories>[0] = [...matchNames(keywords, index), ...listed];
    if (bySpecific) matches.push({ query: specific, categories: bySpecific.categories });
    let categories = rankCategories(matches, entities, idea);

    // Further calls only for what came back empty.
    const [byPhrase, bySubject] = await Promise.all([
      byMeaning && entities.length === 0 && phrase.length >= 2 && phrase !== idea
        ? attempt(searchEntities("ko", phrase))
        : null,
      (categories.length === 0 ||
        // 영어회화 앱 should not end up among language schools.
        (!sure && isApp(idea) && !categories.some((c) => c.key.startsWith("software-")))) &&
      core &&
      core.length >= 2 &&
      core !== specific
        ? attempt(searchCategories("ko", core))
        : null,
    ]);
    if (byPhrase) entities = mergeEntities([byPhrase.entities]);
    if (bySubject) matches.push({ query: core!, categories: bySubject.categories });
    if (byPhrase || bySubject) categories = rankCategories(matches, entities, idea);
    if (word && near) {
      const nearby = matchNear(word, near, categories, index);
      if (nearby.length > 0) categories = rankCategories([...matches, ...nearby], entities, idea);
    }
    // Neither listed nor named after a word of the idea, so the visitor is told it is a guess.
    const [top] = categories;
    const guessed = !named && Boolean(top) && !keywords.some((k) => isMarketOf(top, k));
    return { idea, understanding, entities, categories, guessed };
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
  return { ...found, understanding: telling(found.understanding), index, failure: failures[0] };
}

/** The market picked by hand, which may be one the words did not lead to, or else the likeliest. */
export function marketOf({ categories, index }: { categories: CategoryRef[]; index: Category[] }, key?: string) {
  const picked = key && (categories.find((c) => c.key === key) ?? index.find((c) => c.key === key && c.brands > 0));
  return picked || categories[0] || null;
}

/** The words no question mentions; 무선 펜슬 goes missing whole when nobody asks about 펜슬. */
function unasked(understanding: Understanding, category: CategoryRef, questions: string[]): string[] {
  const { core, features, object, isJob, isProduct } = understanding;
  // In the coffee market every question is about coffee; in the tableware one, few are about 빨대.
  const thing = core && isProduct && !isJob && !isMarketOf(category, core) ? [core] : [];
  const missing = [...features, ...thing].filter((f) => !questions.some((q) => says(q, f)));
  if (!object || !missing.includes(object.head)) return missing;
  return [object.phrase, ...missing.filter((f) => !object.words.includes(f))];
}

/**
 * Which questions may suggest a direction. A market can hold many things: what is asked of
 * 장갑 among 패션 잡화 is no idea for a 우산. Null when any question of the market will do.
 */
function aboutThing({ core, isJob, isProduct }: Understanding, category: CategoryRef, questions: string[]) {
  if (!core || isJob || !isProduct) return null;
  // 카페 및 베이커리 is the market of 빵, but half of it is about 커피.
  const several = /\s및\s|,/.test(category.name_ko);
  if (isMarketOf(category, core) && !(several && GOODS.has(core))) return null;
  const about = (text: string) => namesOf(core).some((name) => says(text, name));
  return GOODS.has(core) || !questions.some(about) ? about : null;
}

/** The thing when its market holds others too: what is near a 빨대 is not just any 식기. */
const thingApart = ({ core, isJob, isProduct }: Understanding, category: CategoryRef) =>
  core && isProduct && !isJob && !isMarketOf(category, core) ? core : null;

/** 무인 아이스크림 가게 finds only the makers of 아이스크림 when GenRank has no such shops. */
const inMarket = (said: Understanding, idea: string, { key }: CategoryRef): Understanding => ({
  ...said,
  onlyWares: said.isProduct && !said.isJob && isShop(idea) && key.startsWith("products-"),
});

/** Weighs every brand GenRank knows in a market against the idea. */
export async function weighMarket(
  idea: string,
  said: Understanding,
  entities: Entity[],
  category: CategoryRef | null,
) {
  const understanding = category ? inMarket(said, idea, category) : said;
  if (!category) {
    const brands = scoreBrands(understanding, null, [], entities, new Map());
    return { ...splitBrands(brands, understanding), weights: weigh(understanding), asIs: null, variants: [], latest: null, market: null, thing: null, onlyWares: false, missing: [] as string[] };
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
  const about = aboutThing(understanding, category, questions.map((q) => q.text));
  return {
    ...splitBrands(brands, understanding),
    weights,
    /** Features no question of this market asks about, so GenRank cannot name rivals for them. */
    missing: unasked(understanding, category, questions.map((q) => q.text)),
    asIs,
    onlyWares: understanding.onlyWares,
    thing: thingApart(understanding, category),
    variants: variantsOf(idea, understanding, about ? ordered.filter((r) => about(r.question.text)) : ordered, interest),
    latest: latestChanges({ brands, understanding, results: ordered, ranking, asked: asIs?.slug }),
    market: {
      total: ranking.total,
      week: ranking.week_start ?? ordered[0]?.week_start ?? null,
      questions: ordered.length,
      answers: ordered.reduce((n, r) => n + r.responses.filter((a) => a.response_text).length, 0),
    },
  };
}

const TAKEN = { exists: 1, similar: 0.5, none: 0 };

/** Where a kept idea stands, and what the latest week changed for it. Null without a market. */
export async function weekOf(typed: string, categoryKey?: string): Promise<Weekly | null> {
  const search = await searchIdea(typed);
  const { idea, understanding, entities, failure } = search;
  if (failure) throw failure;
  const category = marketOf(search, categoryKey);
  const { verdict, asIs, latest, silent, rivals } = await weighMarket(idea, understanding, entities, category);
  if (!category || !latest) return null;
  const lead = asIs?.lead;
  return {
    ...latest,
    market: { key: category.key, name: category.name_ko },
    verdict,
    lead: lead ? { name: lead.name, slug: lead.slug, share: percent(lead.share) } : null,
    taken: lead ? lead.share : TAKEN[verdict],
    open: lead ? openness(lead.share) === "open" : verdict === "none" && !silent && rivals.length > 0,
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
  said: Understanding,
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
  const understanding = inMarket(without(said, isKoreanOnly), idea, category);
  const markets = marketWords(categories);
  const mark = marker(understanding.keywords, language, markets);
  const marked = questions.map((q) => ({ ...q, text: mark(q.text) }));
  const about = aboutThing(understanding, category, marked.map((q) => q.text));
  const suggesting = about ? questions.filter((_, i) => about(marked[i].text)) : questions;
  const slugs = pickQuestions(idea, marked, QUESTIONS_ABROAD).picked.map((p) => p.slug);
  const { results } = slugs.length
    ? await getQuestionResults(language, slugs)
    : { results: [] };
  const markedRankings = ranking.rankings.map((r) => ({ ...r, name: mark(r.name) }));
  const markedDescribed = markAll(describeAll(results), mark);
  const marketWeights = weighByMarket(understanding, marked.map((q) => q.text));
  const scoreWith = (found: Entity[]) =>
    scoreBrands(
      understanding,
      category,
      markedRankings,
      found.map((e) => ({ ...e, name: mark(e.name) })),
      markedDescribed,
      marketWeights,
    ).map((b) => ({
      ...b,
      name: unmark(b.name),
      quote: b.quote && { ...b.quote, text: unmark(b.quote.text) },
    }));

  let brands = scoreWith([]);
  let split = splitBrands(brands, understanding);
  const core = understanding.core;
  // A brand can live in a neighbouring category abroad (e.g. Medicube in ja derma/toner/devices
  // rather than skincare), so fall back to direct entity search when the single category missed it.
  if (
    split.verdict !== "exists" &&
    core &&
    (BRANDS.has(core) || (understanding.keywords.length === 1 && !isMarketOf(category, core)))
  ) {
    const terms = translate(core, language, markets);
    const term =
      terms && terms.length > 0
        ? (language === "ja" ? terms.find((t) => /[^\x00-\x7f]/.test(t)) : null) ?? terms[0]
        : null;
    if (term && term.length >= 2) {
      const { entities } = await searchEntities(language, term, 10).catch(() => ({ entities: [] as Entity[] }));
      if (entities.length > 0) {
        brands = scoreWith(entities);
        split = splitBrands(brands, understanding);
      }
    }
  }
  return {
    ...split,
    onlyWares: understanding.onlyWares,
    thing: thingApart(understanding, category),
    unknown: untranslated(understanding, category, language, markets),
    /** Korean places and prices, left out here. */
    korean: said.keywords.filter((w) => !understanding.keywords.includes(w)),
    missing: unasked(understanding, category, marked.map((q) => q.text)),
    directions: directionsAbroad(idea, understanding, suggesting, korean.questions, language),
    week: ranking.week_start ?? results[0]?.week_start ?? null,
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

/** In how many seconds looking again helps, when it soon does. */
export function secondsToRetry(error: unknown): number | null {
  if (!(error instanceof GenRankError)) return null;
  if (error.code === "RATE_LIMITED") return (error.retryAfterSeconds ?? 60) + 1;
  return error.status >= 503 ? 12 : null;
}

export function errorMessage(error: unknown, again = "검색해"): string {
  if (error instanceof GenRankError) {
    if (error.code === "RATE_LIMITED") {
      return "요청이 몰려 잠시 멈췄습니다.";
    }
    if (error.code === "QUOTA_EXCEEDED") {
      return (error.retryAfterSeconds ?? 0) > 24 * 60 * 60
        ? `이번 달에 쓸 수 있는 조회 횟수를 모두 썼습니다. 다음 달 1일에 다시 ${again} 주세요.`
        : `오늘 쓸 수 있는 조회 횟수를 모두 썼습니다. 내일 다시 ${again} 주세요.`;
    }
  }
  return `GenRank 데이터를 불러오지 못했습니다. 잠시 뒤에 다시 ${again} 주세요.`;
}

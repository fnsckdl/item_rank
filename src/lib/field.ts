import type { AbroadLanguage } from "./abroad";
import { interestLevel, openness, standings } from "./analysis.ts";
import type { OnlyAbroad } from "./finding";
import type { Category, Question, QuestionResult } from "./genrank";
import { directionName, phraseAsked, thingAsked } from "./variants.ts";
import type { Named } from "./weekly";

export type FieldId =
  | "food"
  | "pets"
  | "software"
  | "beauty"
  | "home"
  | "health"
  | "care"
  | "electronics";

export interface InterestField {
  id: FieldId;
  name: string;
  hint: string;
  /** GenRank category keys to read questions from (each includes its descendants). */
  sources: string[];
  /** Category key prefixes belonging to this field, for matching markets and abroad-only gaps. */
  prefixes: string[];
}

export const INTEREST_FIELDS: InterestField[] = [
  {
    id: "pets",
    name: "반려동물",
    hint: "강아지·고양이 사료, 산책, 훈련, 돌봄",
    sources: ["products-pets", "services-pets"],
    prefixes: ["products-pets", "services-pets"],
  },
  {
    id: "home",
    name: "집·생활",
    hint: "침구, 주방, 청소, 세탁, 가전 수리",
    sources: ["products-home", "services-home"],
    prefixes: ["products-home", "services-home"],
  },
  {
    id: "beauty",
    name: "뷰티·패션",
    hint: "화장품, 두피·피부, 의류, 패션 잡화",
    sources: ["products-beauty", "products-fashion"],
    prefixes: ["products-beauty", "services-beauty", "products-fashion"],
  },
  {
    id: "health",
    name: "운동·건강",
    hint: "운동, 캠핑, 건강식품, 헬스케어",
    sources: ["services-fitness", "products-sports", "products-health"],
    prefixes: ["services-fitness", "products-sports", "products-health", "services-health"],
  },
  {
    id: "food",
    name: "음식·카페",
    hint: "커피, 디저트, 간식, 간편식, 전통주",
    sources: ["products-food", "places-cafes"],
    prefixes: ["products-food", "places-cafes", "services-food", "places-dining"],
  },
  {
    id: "software",
    name: "앱·AI",
    hint: "AI 도구, 모임, 학습, 건강, 생산성 앱",
    sources: [
      "software-ai",
      "software-lifestyle",
      "software-social",
      "software-education",
      "software-health",
      "software-productivity",
      "software-ecommerce",
    ],
    prefixes: ["software-"],
  },
  {
    id: "care",
    name: "교육·돌봄",
    hint: "학원, 부트캠프, 시니어 돌봄, 육아",
    sources: ["services-education", "services-care", "products-baby"],
    prefixes: ["services-education", "services-care", "products-baby"],
  },
  {
    id: "electronics",
    name: "가전·IT",
    hint: "이어폰, 키보드, 웨어러블, 주변기기",
    sources: ["products-electronics"],
    prefixes: ["products-electronics"],
  },
];

export interface FieldDirection {
  title: string;
  name: string;
  market: { key: string; name: string };
  question: { text: string; slug: string };
  lead: Named & { share: number };
  against: { title: string; share: number } | null;
  wanted: boolean;
  /** Market presence abroad (from GenRank's category index, not the narrow variant itself). */
  abroad: { language: AbroadLanguage; total: number; brand: Named }[];
}

export interface FieldPick {
  id: FieldId;
  name: string;
  hint: string;
  week: string;
  directions: FieldDirection[];
  abroadOnly: OnlyAbroad | null;
}

const APART = 15;
const ABROAD_MIN = 10;

// Questions that ask only for cheap/popular/free things do not point to a business direction.
const NOWHERE =
  /^(비용|가격|대비|만족|유명|시설|주문|체인|프랜차이즈|이용료|회원권|이용권|월)|(좋은|합리적인|괜찮은|저렴한|뛰어난|높은|싼|예쁜)$/;
const NON_BUSINESS = /^(?:무료|공짜|국비\s?지원)/;
const BROAD_ASK = /^(?:가성비|저렴한|싼|비용|가격|유명한|인기|(?:가장|제일)\s+(?:좋은|인기|유명한|많이))/;

const interestOf = ({ rank }: Question): number | null =>
  rank && (rank.basis === "combined" || rank.basis === "search_only") ? rank.score : null;

const slugGroup = (slug: string) => slug.split("-").slice(0, 2).join("-");

/** Whether a question names a specific direction someone could build a business around. */
export function isDirectionQuestion(question: string): boolean {
  const title = phraseAsked(question);
  if (!title || NON_BUSINESS.test(title)) return false;
  if (BROAD_ASK.test(question.trim())) return false;
  const words = thingAsked(question);
  if (words.length < 2) return false;
  return words.slice(0, -1).some((w) => !NOWHERE.test(w));
}

/** Specific audience or situation angles (3+ words) make better startup directions than bare categories. */
const isSpecific = (question: string) => {
  const title = phraseAsked(question) ?? "";
  return title.split(/\s+/).length >= 3 || thingAsked(question).length >= 3;
};

/**
 * Picks up to `limit` diverse candidate questions from a field's question list,
 * spreading across sub-markets and preferring specific niche angles over generic category asks.
 */
export function selectFieldQuestions(questions: Question[], limit = 8): { slug: string; interest: number | null }[] {
  const seen = new Set<string>();
  const eligible = questions
    .filter((q) => q.status === "active" && !seen.has(q.slug) && isDirectionQuestion(q.text) && Boolean(seen.add(q.slug)))
    .sort((a, b) => {
      const sa = isSpecific(a.text);
      const sb = isSpecific(b.text);
      if (sa !== sb) return sa ? -1 : 1;
      const ia = interestOf(a);
      const ib = interestOf(b);
      if ((ia !== null) !== (ib !== null)) return ia !== null ? -1 : 1;
      return (ib ?? b.rank?.score ?? 0) - (ia ?? a.rank?.score ?? 0);
    });

  const groups = new Map<string, Question[]>();
  for (const q of eligible) {
    const key = slugGroup(q.slug);
    const list = groups.get(key) ?? [];
    list.push(q);
    groups.set(key, list);
  }

  const picked: Question[] = [];
  const queues = [...groups.values()];
  for (let round = 0; picked.length < limit; round++) {
    let added = false;
    for (const list of queues) {
      if (round < list.length && picked.length < limit) {
        picked.push(list[round]);
        added = true;
      }
    }
    if (!added) break;
  }
  return picked.map((q) => ({ slug: q.slug, interest: interestOf(q) }));
}

const percent = (share: number) => Math.round(share * 100);
const worth = (share: number, interest: number | null, abroadCount: number) =>
  (1 - share) * 3 + (interest ?? 35) / 100 + (abroadCount > 0 ? 0.15 : 0);

/**
 * Picks up to `limit` open directions in a field, preferring distinct sub-markets,
 * low 1st-place brand share, high search interest, and proven presence abroad.
 */
export function pickFieldDirections({
  results,
  interest,
  markets,
  abroadMarkets,
  fallbackMarket,
  limit = 3,
}: {
  results: QuestionResult[];
  interest: Map<string, number | null>;
  markets: Map<string, Pick<Category, "key" | "name_ko">>;
  abroadMarkets: Record<AbroadLanguage, Map<string, Pick<Category, "key" | "brands" | "leaders">>>;
  fallbackMarket: { key: string; name: string };
  limit?: number;
}): FieldDirection[] {
  const candidates = results.flatMap((r) => {
    const { slug, text, categories = [] } = r.question;
    if (!isDirectionQuestion(text)) return [];
    const title = phraseAsked(text);
    const [lead] = standings(r);
    if (!title || !lead) return [];
    const words = thingAsked(text);
    const name = directionName(text, words);
    const catKey = categories.find((k) => markets.has(k)) ?? categories[0];
    const cat = catKey ? markets.get(catKey) : undefined;
    const market = cat ? { key: cat.key, name: cat.name_ko } : fallbackMarket;
    const abroad = (["en", "ja"] as const).flatMap((language) => {
      const there = abroadMarkets[language].get(market.key);
      const top = there && there.brands >= ABROAD_MIN ? there.leaders[0] : undefined;
      return top ? [{ language, total: there!.brands, brand: { name: top.name, slug: top.slug } }] : [];
    });
    const score = interest.get(slug) ?? null;
    return [
      {
        title,
        name,
        market,
        question: { text, slug },
        lead: { name: lead.name, slug: lead.slug, share: percent(lead.share) },
        rawShare: lead.share,
        wanted: score !== null && interestLevel(score) === "high",
        abroad,
        worth: worth(lead.share, score, abroad.length),
      },
    ];
  });

  if (candidates.length === 0) return [];

  const mostTakenIn = (marketKey?: string) =>
    candidates
      .filter((c) => !marketKey || c.market.key === marketKey)
      .sort((a, b) => b.lead.share - a.lead.share)[0];

  const open = candidates.filter((c) => openness(c.rawShare) !== "held").sort((a, b) => b.worth - a.worth);
  const tighter = candidates
    .filter((c) => openness(c.rawShare) === "held" && c.rawShare < 0.75)
    .sort((a, b) => b.worth - a.worth);
  const pool = [...open, ...tighter];

  const chosen: typeof candidates = [];
  const usedMarkets = new Set<string>();
  const usedNames = new Set<string>();

  for (const c of pool) {
    if (chosen.length >= limit) break;
    if (usedMarkets.has(c.market.key) || usedNames.has(c.name)) continue;
    chosen.push(c);
    usedMarkets.add(c.market.key);
    usedNames.add(c.name);
  }
  for (const c of pool) {
    if (chosen.length >= limit) break;
    if (usedNames.has(c.name)) continue;
    chosen.push(c);
    usedNames.add(c.name);
  }

  return chosen.map((c) => {
    const rival = mostTakenIn(c.market.key);
    const fieldRival = mostTakenIn();
    const compare =
      rival && rival.lead.share - c.lead.share >= APART
        ? rival
        : fieldRival && fieldRival.lead.share - c.lead.share >= APART
          ? fieldRival
          : null;
    return {
      title: c.title,
      name: c.name,
      market: c.market,
      question: c.question,
      lead: c.lead,
      against: compare ? { title: compare.title, share: compare.lead.share } : null,
      wanted: c.wanted,
      abroad: c.abroad,
    };
  });
}

/** The largest abroad-only market that belongs to this interest field, if any. */
export function abroadOnlyForField(field: InterestField, all: OnlyAbroad[]): OnlyAbroad | null {
  return all.find((m) => field.prefixes.some((p) => m.key.startsWith(p))) ?? null;
}

export function fieldById(id: string | undefined): InterestField {
  return INTEREST_FIELDS.find((f) => f.id === id) ?? INTEREST_FIELDS[0];
}

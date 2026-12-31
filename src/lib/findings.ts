import "server-only";
import type { AbroadLanguage } from "./abroad";
import { advise, thereOf } from "./advice.ts";
import snapshot from "./findings.json" with { type: "json" };
import { callsMade, getCategories, type CategoryRef } from "./genrank";
import { SHOWN, type Finding, type Found, type OnlyAbroad } from "./finding.ts";
import { isMarket } from "./market";
import type { ScoredBrand, Verdict } from "./score";
import { marketOf, searchIdea, weighAbroad, weighMarket } from "./search";

const FIRST = 2;

function found(
  weighed: { verdict: Verdict; silent: string | null; close: ScoredBrand[]; unknown?: string[] },
  week: string,
): Found {
  const { verdict, silent, close, unknown = [] } = weighed;
  const quoted = close.find((b) => b.quote);
  return {
    verdict: unknown.length > 0 || silent ? null : verdict,
    // The one whose words are shown comes first.
    brands: (quoted ? [quoted, ...close.filter((b) => b !== quoted)] : close)
      .slice(0, FIRST)
      .map(({ name, slug }) => ({ name, slug })),
    total: close.length,
    quote: quoted?.quote ? { text: quoted.quote.text, model: quoted.quote.model } : null,
    week,
  };
}

/** One idea looked up in all three places. */
export async function lookUp(idea: string): Promise<Finding | null> {
  const search = await searchIdea(idea);
  if (search.failure) throw search.failure;
  const category = marketOf(search);
  if (!category) return null;
  const abroad = (language: AbroadLanguage) =>
    weighAbroad(search.idea, search.understanding, category, language);
  const ko = await weighMarket(search.idea, search.understanding, search.entities, category);
  const en = await abroad("en");
  const ja = await abroad("ja");
  if (!ko.market || !ko.latest) return null;
  const directions = [
    ...(en?.directions ?? []).map((d) => ({ ...d, language: "en" as const })),
    ...(ja?.directions ?? []).map((d) => ({ ...d, language: "ja" as const })),
  ];
  const [first] = directions;
  return {
    idea,
    market: { key: category.key, name: category.name_ko },
    places: {
      ko: found(ko, ko.market.week),
      en: en && found(en, en.week),
      ja: ja && found(ja, ja.week),
    },
    direction: first
      ? { name: first.name, question: first.question, slug: first.slug, language: first.language }
      : null,
    advice: advise({
      idea,
      verdict: ko.verdict,
      silent: Boolean(ko.silent),
      near: ko.close[0] ?? null,
      asIs: ko.asIs,
      variants: ko.variants,
      abroad: [...(en ? [thereOf("en", en)] : []), ...(ja ? [thereOf("ja", ja)] : [])],
    }),
    week: ko.latest.week,
    change: ko.latest.changes[0] ?? null,
  };
}

/** In a build nothing is asked of GenRank: many builds a day would use up the calls of the visitors. */
const building = () => process.env.NEXT_PHASE === "phase-production-build";

/** A page made anew has to be done in under a minute; what is not read by then waits for the next time. */
const PATIENCE_MS = 25_000;

/** What the first screen shows: this week's answers, or for an idea out of reach the ones we keep. */
export async function findings(): Promise<Finding[]> {
  const kept = new Map((snapshot.findings as Finding[]).map((f) => [f.idea, f]));
  const until = performance.now() + PATIENCE_MS;
  const all: Finding[] = [];
  let reachable = !building();
  const before = callsMade();
  for (const idea of SHOWN) {
    let finding: Finding | null = null;
    // One idea takes about half of the minute's calls, and visitors need the rest: the others
    // are renewed the next time.
    if (reachable && callsMade() === before && performance.now() < until) {
      try {
        finding = await lookUp(idea);
      } catch (error) {
        console.error("A finding could not be renewed:", error);
        reachable = false; // the rest would only be refused too
      }
    }
    const shown = finding ?? kept.get(idea);
    if (shown) all.push(shown);
  }
  return all;
}

const BRANDS = 3;
/** Fewer brands than this abroad say little about a market. */
const ENOUGH = 25;
const PLACES = ["en", "ja"] as const;
const isBusiness = ({ key }: CategoryRef) => /^(services|products|software)-/.test(key);

/** Markets with brands abroad about which GenRank has nothing in Korea. */
export async function lookOnlyAbroad(): Promise<OnlyAbroad[]> {
  const [ko, ...abroad] = await Promise.all((["ko", ...PLACES] as const).map((l) => getCategories(l)));
  return ko.categories
    .filter((c) => c.level === 3 && c.brands === 0 && isBusiness(c) && isMarket(c))
    .flatMap((c) => {
      const places = PLACES.flatMap((language, i) => {
        const there = abroad[i].categories.find((o) => o.key === c.key);
        if (!there || there.brands < ENOUGH) return [];
        const brands = there.leaders.slice(0, BRANDS).map(({ name, slug }) => ({ name, slug }));
        return [{ language, total: there.brands, brands }];
      });
      return places.length > 0 ? [{ key: c.key, name: c.name_ko, places }] : [];
    })
    .sort((a, b) => sum(b) - sum(a));
}

const sum = ({ places }: OnlyAbroad) => places.reduce((n, p) => n + p.total, 0);

export async function onlyAbroad(): Promise<OnlyAbroad[]> {
  const kept = snapshot.onlyAbroad as OnlyAbroad[];
  if (building()) return kept;
  return lookOnlyAbroad().catch((error) => {
    console.error("Markets abroad could not be renewed:", error);
    return kept;
  });
}

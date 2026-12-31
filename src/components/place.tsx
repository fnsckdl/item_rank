import { unbroken } from "@/lib/lines";
import { measuredIn } from "@/lib/links";
import { particle } from "@/lib/particle";
import { PLACES, type PlaceKey } from "@/lib/places";
import type { ScoredBrand, Verdict } from "@/lib/score";
import { Chair, type Seating } from "./chair";
import { GenRankLink } from "./genrank-link";
import { Seat } from "./seats";

/** Says what was found, never that nothing exists: GenRank does not list every brand. */
const VERDICTS: Record<Verdict | "silent" | "unknown", { seating: Seating; says: string }> = {
  exists: { seating: "taken", says: "이미 있습니다" },
  similar: { seating: "similar", says: "비슷한 것만 찾았습니다" },
  none: { seating: "free", says: "똑같은 건 찾지 못했습니다" },
  silent: { seating: "unknown", says: "자료를 찾지 못했습니다" },
  unknown: { seating: "unknown", says: "확인하지 못했습니다" },
};
const FIRST = 3;

interface PlaceFinding {
  verdict: Verdict;
  close: ScoredBrand[];
  rivals: ScoredBrand[];
  /** The thing itself, when nothing said a word of it: `rivals` then only share its market. */
  silent: string | null;
  /** The thing itself, when its market is named after something wider. */
  thing: string | null;
  /** Words nobody has translated, so they could not be looked for. */
  unknown: string[];
  /** Korean places and prices, which were not looked for abroad. */
  korean?: string[];
  /** A shop was looked for, and only the makers of what it sells were found. */
  onlyWares: boolean;
  /** Words no question of the market asks about. */
  missing: string[];
  week: string | null;
}

const quoted = (words: string[]) => words.map((w) => `‘${w}’`).join(", ");

/** What to know about how a place was looked at. */
export function noteOf({ unknown, korean = [], missing, onlyWares }: Pick<PlaceFinding, "unknown" | "korean" | "missing" | "onlyWares">): string | null {
  if (onlyWares && unknown.length === 0) return "GenRank에 이런 가게를 모은 시장이 없어, 파는 물건의 브랜드에서 찾았습니다.";
  const words = [unknown, korean, missing].find((list) => list.length > 0);
  if (!words) return null;
  const them = `${quoted(words)}${particle(words.at(-1)!, "을", "를")}`;
  if (words === unknown) return `${them} 번역하지 못해 빼고 찾았습니다. 오타가 없는지 확인해 주세요.`;
  if (words === korean) return `한국에만 맞는 ${them} 빼고 찾았습니다.`;
  return `${them} 묻는 질문이 없어, 답변에 언급된 것만 확인했습니다.`;
}

/** Each note once, with all the places it is true of. */
export function Notes({ notes }: { notes: { place: PlaceKey; note: string | null }[] }) {
  const texts = [...new Set(notes.flatMap(({ note }) => note ?? []))];
  if (texts.length === 0) return null;
  return (
    <div className="mt-5 space-y-1 text-[0.9375rem] text-pretty text-muted">
      {texts.map((text) => (
        <p key={text}>
          {notes.flatMap(({ place, note }) => (note === text ? PLACES[place] : [])).join(", ")}:{" "}
          {unbroken(text)}
        </p>
      ))}
    </div>
  );
}

/** The chair, whose seat it is, and what that means. */
function Head({
  place,
  seating,
  says,
  looking = false,
}: {
  place: PlaceKey;
  seating: Seating;
  says: string;
  looking?: boolean;
}) {
  return (
    <>
      <div className={`flex h-(--floor) items-end ${looking ? "motion-safe:animate-pulse" : ""}`}>
        <Chair seating={seating} className="w-[5.75rem] sm:w-[6.75rem] lg:w-[8.75rem]" />
      </div>
      <div className={`pt-3 lg:pt-4 ${seating === "free" ? "text-free-text" : ""}`}>
        <h2 className="text-xl leading-snug font-extrabold lg:text-3xl">{PLACES[place]}</h2>
        <p className="px-2 text-sm font-bold text-balance lg:px-0 lg:text-lg">{says}</p>
      </div>
    </>
  );
}

/** "Speak: Exceptionally strong ..." under the name Speak says it twice. */
export function quoteOf(name: string, text: string): string {
  const rest = text.startsWith(name) ? text.slice(name.length).match(/^(?:\s*\([^)]*\))?\s*[:—–]\s*(.+)$/)?.[1] : null;
  return (rest ?? text).replace(/ \d{1,2} \.$/, "."); // the number of a footnote left behind
}

interface Market {
  key: string;
  name_ko: string;
}

const BrandLink = ({ brand, place }: { brand: ScoredBrand; place: PlaceKey }) => (
  <GenRankLink to="brand" slug={brand.slug} language={place}>
    {brand.name}
  </GenRankLink>
);

/** Every brand found, each with what AI said about it. */
function Evidence({
  place,
  market,
  brands,
  others,
  silent,
  thing,
  same,
  measured,
}: {
  place: PlaceKey;
  market: Market;
  brands: ScoredBrand[];
  /** Brands of the market that do not fit the idea; none when `brands` are such themselves. */
  others: ScoredBrand[] | null;
  silent: string | null;
  thing: string | null;
  /** Whether `brands` are the idea itself, not only like it. */
  same: boolean;
  measured: string;
}) {
  const name = PLACES[place];
  return (
    <>
      <h3 className="font-bold lg:text-xl">
        {silent ? `${market.name_ko} 브랜드 (‘${silent}’${particle(silent, "을", "를")} 다루는지는 확인되지 않음)` : others ? `${name}에서 찾은 ${same ? "똑같은" : "비슷한"} 브랜드 ${brands.length}곳` : thing ? `${name}에서 ‘${thing}’${particle(thing, "이", "가")} 언급된 브랜드` : `${name}의 유사한 ${market.name_ko} 브랜드`}
      </h3>
      <ul className="mt-1 gap-x-12 md:grid md:grid-cols-2">
        {brands.map((b) => (
          <li key={b.id} className="py-2.5">
            <div className="flex items-baseline justify-between gap-4 text-lg font-bold">
              <span lang={place} className="min-w-0 break-keep">
                <BrandLink brand={b} place={place} />
              </span>
              {others && !same && (
                <span className="shrink-0 text-base font-medium tabular-nums">일치도 {b.fit}%</span>
              )}
            </div>
            {b.quote && (
              <p className="mt-0.5">
                <span lang={place}>{unbroken(quoteOf(b.name, b.quote.text))}</span>{" "}
                <span className="text-sm whitespace-nowrap text-muted">{b.quote.model}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
      {others && others.length > 0 && (
        <p className="py-2.5">
          <span className="text-muted">같은 시장의 다른 브랜드: </span>
          {others.map((b, i) => (
            <span key={b.id} lang={place}>
              {i > 0 && ", "}
              <BrandLink brand={b} place={place} />
            </span>
          ))}
        </p>
      )}
      <p className="mt-1 text-sm text-muted">
        <GenRankLink to="market" slug={market.key} language={place}>
          GenRank {name} {market.name_ko} 순위
        </GenRankLink>
        , {measured}
      </p>
    </>
  );
}

/** Whether the idea exists in one place, with the closest brands; the evidence on request. */
export function Place({
  place,
  market,
  finding,
}: {
  place: PlaceKey;
  market: Market;
  finding: PlaceFinding;
}) {
  const { close, rivals, silent, thing, week, unknown } = finding;
  const rated = close.length > 0;
  const brands = rated ? close : rivals;
  const others = rated ? rivals : null;
  // Without a single brand of the kind, an empty chair would promise room nobody has seen.
  const nothing = finding.verdict === "none" && brands.length === 0;
  const withQuotes = brands.some((b) => b.quote);
  const measured = measuredIn(week, place);

  return (
    <Seat
      place={place}
      name={PLACES[place]}
      more={silent ? "같은 시장 보기" : withQuotes ? "AI 답변 보기" : "모두 보기"}
      said={
        (withQuotes || brands.length > FIRST || Boolean(others?.length)) && (
          <Evidence {...{ place, market, brands, others, silent, thing, measured, same: finding.verdict === "exists" }} />
        )
      }
    >
      <Head place={place} {...VERDICTS[unknown.length > 0 ? "unknown" : silent || nothing ? "silent" : finding.verdict]} />
      <div className="w-full pt-2 text-sm leading-relaxed lg:pt-3 lg:text-lg">
        <p className="text-muted lg:text-base">
          {silent
            ? unknown.includes(silent)
              ? `‘${silent}’${particle(silent, "을", "를")} 번역하지 못했습니다.`
              : `‘${silent}’${particle(silent, "을", "를")} 다루는 브랜드가 나오지 않았습니다.`
            : rated
            ? finding.verdict === "exists" ? "똑같은 브랜드" : "비슷한 브랜드, 일치도"
            : brands.length > 0
              ? thing ? `‘${thing}’${particle(thing, "이", "가")} 언급된 브랜드` : `유사한 ${market.name_ko}`
              : `소개할 만한 ${market.name_ko} 브랜드도 찾지 못했습니다.`}
        </p>
        <ul>
          {(silent ? [] : brands.slice(0, FIRST)).map((b) => (
            <li key={b.id} className="py-0.5">
              {/* As wide as the name, so its number follows in the same line or drops below it. */}
              <span lang={place} className="line-clamp-2 [display:-webkit-inline-box] max-w-full align-bottom break-keep">
                <BrandLink brand={b} place={place} />
              </span>
              {rated && finding.verdict !== "exists" && <span className="text-muted tabular-nums"> {b.fit}%</span>}
            </li>
          ))}
        </ul>
        {!silent && brands.length > FIRST && <p className="text-muted lg:text-base">외 {brands.length - FIRST}곳</p>}
      </div>
      <p className="pt-2 text-[0.8125rem] leading-normal text-muted lg:text-sm">
        <GenRankLink to="market" slug={market.key} language={place}>
          GenRank <span className="sr-only">{`${PLACES[place]} ${market.name_ko} `}</span>순위
        </GenRankLink>
        <br />
        {measured.replace(/^\d+년 /, "")}
      </p>
    </Seat>
  );
}

/** A place still being looked at, or one that was not or could not be. */
export function PlacePending({
  place,
  state,
  looking = false,
}: {
  place: PlaceKey;
  state: string;
  looking?: boolean;
}) {
  return (
    <Seat place={place} name={PLACES[place]}>
      <Head place={place} seating="unknown" says={state} looking={looking} />
      {looking && (
        <div
          aria-hidden
          className="grid w-full justify-items-center gap-3 pt-4 motion-safe:animate-pulse lg:gap-4 lg:pt-6"
        >
          <div className="h-4 w-4/5 rounded-lg bg-soft" />
          <div className="h-4 w-3/5 rounded-lg bg-soft" />
          <div className="h-4 w-2/3 rounded-lg bg-soft" />
        </div>
      )}
    </Seat>
  );
}

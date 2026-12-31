import { cacheLife } from "next/cache";
import Link from "next/link";
import { SHOWN, factOf, type Finding, type Found, type OnlyAbroad } from "@/lib/finding";
import { findings, onlyAbroad } from "@/lib/findings";
import { unbroken } from "@/lib/lines";
import { measuredIn, mondayAfter, weekName } from "@/lib/links";
import { PLACES, type PlaceKey } from "@/lib/places";
import { POPULAR } from "@/lib/popular";
import { Chair, type Seating } from "./chair";
import { Brands, ChangeText } from "./change-text";
import { GenRankLink } from "./genrank-link";
import { StarButton } from "./keep-button";
import { NextSteps } from "./next-steps";
import { quoteOf } from "./place";
import { Recommend, RecommendLine } from "./recommend";

const KEYS = ["ko", "en", "ja"] as const;
const SEATING: Record<NonNullable<Found["verdict"]>, Seating> = { exists: "taken", similar: "similar", none: "free" };
const SHORT: Record<NonNullable<Found["verdict"]>, string> = {
  exists: "이미 있음",
  similar: "비슷한 것만",
  none: "찾지 못함",
};
const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";
const HEADING = "text-2xl leading-snug font-black tracking-tight text-balance lg:text-4xl";

const itemPage = (q: string) => ({ pathname: "/item", query: { q } });
const seatingOf = (found: Found | null): Seating => (found?.verdict ? SEATING[found.verdict] : "unknown");
const shortOf = (found: Found | null) => (found?.verdict ? SHORT[found.verdict] : "확인하지 못함");

function Actions({ idea, strong = false }: { idea: string; strong?: boolean }) {
  return (
    <div className="flex items-center gap-1.5">
      <Link
        href={itemPage(idea)}
        prefetch={false}
        aria-label={`${idea}, 자세히 보기`}
        className={`flex min-h-11 items-center rounded-xl px-4 font-bold whitespace-nowrap ${
          strong ? "bg-button text-on-button hover:bg-button-hover" : "bg-soft hover:bg-soft-hover"
        }`}
      >
        자세히 보기
      </Link>
      <StarButton
        item={{ name: idea }}
        className={strong ? "bg-background px-3.5 font-bold hover:bg-soft" : "bg-soft hover:bg-soft-hover"}
      >
        {strong && "즐겨찾기"}
      </StarButton>
    </div>
  );
}

/** What AI said of the brand that is there, so the fact need not be taken on trust. */
function Quote({ place, found }: { place: PlaceKey; found: Found }) {
  const [brand] = found.brands;
  if (!found.quote || !brand) return null;
  return (
    <p>
      <strong>
        {PLACES[place]}{" "}
        <span lang={place}>
          <Brands list={[brand]} language={place} />
        </span>
      </strong>{" "}
      <span lang={place}>{unbroken(quoteOf(brand.name, found.quote.text))}</span>{" "}
      <span className="text-sm whitespace-nowrap text-muted">{found.quote.model}의 답변</span>
    </p>
  );
}

/** What changed this week, and what people ask only abroad. */
function More({ finding }: { finding: Finding }) {
  const { change, market, week, direction } = finding;
  return (
    <>
      {change && (
        <p>
          <span className="text-muted">{weekName(week)} </span>
          <ChangeText change={change} market={market} />
        </p>
      )}
      {direction && (
        <p>
          <span className="text-muted">{PLACES[direction.language]}에서만 묻는 방향 </span>
          <Link href={itemPage(direction.name)} prefetch={false} rel="nofollow" className={`py-2 font-bold ${LINK}`}>
            {direction.name}
          </Link>{" "}
          <span lang={direction.language} className="text-[0.9375rem] text-muted">
            <GenRankLink to="question" slug={direction.slug} language={direction.language}>
              {direction.question}
            </GenRankLink>
          </span>
        </p>
      )}
    </>
  );
}

/** Which week each place was measured in, with the rankings behind it. */
function Source({ finding: { market, places } }: { finding: Finding }) {
  return (
    <p className="text-sm text-muted">
      {market.name} 순위:{" "}
      {KEYS.flatMap((key) => {
        const found = places[key];
        if (!found) return [];
        return (
          <span key={key} className="mr-3 inline-block">
            <GenRankLink to="market" slug={market.key} language={key}>
              {PLACES[key]}
            </GenRankLink>{" "}
            {measuredIn(found.week, key).replace(/^\d+년 /, "")}
          </span>
        );
      })}
    </p>
  );
}

/** The first finding, its three chairs on the floor of a small sky. */
function Lead({ finding }: { finding: Finding }) {
  const { idea, places } = finding;
  const abroad = (["en", "ja"] as const).filter((key) => places[key]?.verdict === "exists");
  return (
    <article className="-mx-5 bg-sky px-5 pt-6 pb-6 sm:mx-0 sm:rounded-[1.75rem] sm:px-8 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-x-12 lg:px-12 lg:py-10">
      <h3 className="text-[1.75rem] leading-[1.25] font-black tracking-tight text-balance lg:self-end lg:text-[2.75rem]">
        <span className="block text-lg font-bold tracking-normal lg:mb-2 lg:text-2xl">{idea}</span>
        {unbroken(factOf(finding))}
      </h3>
      <ul className="mt-5 grid grid-cols-3 gap-x-2 text-center lg:row-span-2 lg:mt-0">
        {KEYS.map((key) => {
          const found = places[key];
          return (
            <li key={key} className="min-w-0">
              <Chair seating={seatingOf(found)} className="mx-auto w-[5.25rem] lg:w-34" />
              <p className="mt-2 text-lg font-extrabold lg:text-2xl">{PLACES[key]}</p>
              <p className={`text-sm font-bold lg:text-lg ${found?.verdict === "none" ? "text-free-text" : ""}`}>
                {shortOf(found)}
              </p>
              {found && found.brands.length > 0 && (
                <p lang={key} className="mt-1 text-sm break-keep lg:text-base">
                  <Brands list={found.brands} language={key} />
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-5 lg:mt-6 lg:self-start">
        <Actions idea={idea} strong />
      </div>
      <div className="mt-5 space-y-2 lg:col-span-2 lg:mt-8">
        {abroad.map((key) => (
          <Quote key={key} place={key} found={places[key]!} />
        ))}
        <More finding={finding} />
        <Source finding={finding} />
      </div>
    </article>
  );
}

function Row({ finding }: { finding: Finding }) {
  const { idea, places } = finding;
  return (
    <li className="gap-x-12 py-6 lg:grid lg:grid-cols-[1fr_22rem] lg:py-8">
      <h3 className="text-xl leading-snug font-extrabold text-balance lg:text-[1.75rem]">
        <span className="block text-base font-bold text-muted lg:text-lg">{idea}</span>
        {unbroken(factOf(finding))}
      </h3>
      <ul className="mt-3 grid grid-cols-3 gap-x-2 text-center lg:row-span-2 lg:mt-0">
        {KEYS.map((key) => (
          <li key={key} className="flex min-w-0 flex-col items-center text-sm lg:text-base">
            <Chair seating={seatingOf(places[key])} className="w-13 lg:w-18" />
            <strong className="mt-1">{PLACES[key]}</strong>
            <span className="text-muted">{shortOf(places[key])}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 space-y-1.5">
        {KEYS.map((key) => {
          const found = places[key];
          return (
            found?.verdict === "exists" && (
              <p key={key}>
                <span className="text-muted">{PLACES[key]} </span>
                <span lang={key}>
                  <Brands list={found.brands} language={key} />
                </span>
                {found.total > found.brands.length && (
                  <span className="text-muted"> 외 {found.total - found.brands.length}곳</span>
                )}
              </p>
            )
          );
        })}
        <RecommendLine idea={idea} advice={finding.advice} />
        <More finding={finding} />
        <Source finding={finding} />
        <div className="pt-2">
          <Actions idea={idea} />
        </div>
      </div>
    </li>
  );
}

/** Markets GenRank has brands of abroad and nothing of in Korea. */
export function AbroadOnly({ markets }: { markets: OnlyAbroad[] }) {
  return (
    <ul className="mt-3 gap-x-12 divide-y divide-line sm:grid sm:grid-cols-2 sm:divide-y-0">
      {markets.map((m) => (
        <li key={m.key} className="py-3.5">
          <h3 className="text-lg font-bold lg:text-xl">
            <Link href={`/market/${m.key}`} prefetch={false} className={`py-1 ${LINK}`}>
              {m.name}
            </Link>
          </h3>
          {m.places.map((p) => (
            <p key={p.language} className="mt-0.5">
              <strong className="text-free-text">
                {PLACES[p.language]} {p.total}곳
              </strong>{" "}
              <span lang={p.language}>
                <Brands list={p.brands} language={p.language} />
              </span>
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

export const ONLY_ABROAD_TITLE = "해외에는 브랜드가 있는데, 한국 자료는 비어 있는 시장";
export const ONLY_ABROAD_NOTE =
  "GenRank의 한국, 북미, 일본 시장 목록을 견줘 찾았습니다. 한국에서는 아직 묻지 않은 시장이라 자료가 없는 것이고, 가게가 하나도 없다는 뜻은 아닙니다.";

/** What comparing the three places found, on the first screen before anything is typed. */
export async function Findings() {
  "use cache";
  // The answers change once a week. Each time one idea is renewed, so all are within a few hours.
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });
  const [[lead, ...rest], markets] = [await findings(), await onlyAbroad()];
  if (!lead) return null;
  const others = POPULAR.filter((idea) => !SHOWN.includes(idea)).slice(0, 20);
  return (
    <>
      <section aria-labelledby="findings">
        <h2 id="findings" className={HEADING}>
          한국, 북미, 일본을 견줘 찾은 빈자리
        </h2>
        <p className="mt-1.5 mb-5 text-pretty text-muted lg:mb-7 lg:text-lg">
          {weekName(lead.week)}의 AI 답변에서 찾았고, 매주 새 답변으로 바뀝니다. 다음은 {mondayAfter(lead.week)}입니다.
        </p>
        <Lead finding={lead} />
        <Recommend idea={lead.idea} advice={lead.advice} week={measuredIn(lead.week)} />
        <NextSteps
          title={`${lead.idea}, 이제 할 일`}
          item={{ name: lead.idea }}
          seen={KEYS.flatMap((place) => {
            const found = lead.places[place];
            return found ? [{ place, verdict: found.verdict, brands: found.brands }] : [];
          })}
        />
        <ul className="divide-y divide-line">
          {rest.map((finding) => (
            <Row key={finding.idea} finding={finding} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="only-abroad" className="mt-10 lg:mt-16">
        <h2 id="only-abroad" className={HEADING}>
          {ONLY_ABROAD_TITLE}
        </h2>
        <AbroadOnly markets={markets.slice(0, 6)} />
        <p className="mt-2 text-sm text-pretty text-muted">{ONLY_ABROAD_NOTE}</p>
      </section>

      <section aria-labelledby="others" className="mt-10 lg:mt-16">
        <h2 id="others" className={HEADING}>
          이런 아이템도 확인해 보세요
        </h2>
        <ul className="mt-3 flex flex-wrap gap-x-5 lg:text-lg">
          {others.map((idea) => (
            <li key={idea}>
              <Link href={itemPage(idea)} prefetch={false} className={`inline-block py-2 ${LINK}`}>
                {idea}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link
            href="/market"
            className="inline-flex min-h-12 items-center rounded-xl bg-soft px-5 font-bold hover:bg-soft-hover"
          >
            분야별 시장 모두 보기
          </Link>
        </p>
      </section>
    </>
  );
}

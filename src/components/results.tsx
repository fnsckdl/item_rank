import { io } from "next/cache";
import { headers } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { isSundayInKorea } from "@/lib/editions";
import { REALITY_CATEGORIES } from "@/lib/ftc";
import { findFtcMatches } from "@/lib/ftc-data";
import type { CategoryRef } from "@/lib/genrank";
import type { Understanding } from "@/lib/idea";
import { readAs, type Weight } from "@/lib/score";
import { mayLook, visitorOf } from "@/lib/visits";
import { shopsFor } from "@/lib/shops";
import { measuredIn } from "@/lib/links";
import { errorMessage, marketOf, searchIdea, secondsToRetry, weighMarket } from "@/lib/search";
import {
  Abroad,
  AbroadDirections,
  Conclusion,
  ConclusionWithAbroad,
  NextStepsWithAbroad,
  NotesWithAbroad,
  Recommendation,
} from "./abroad";
import { Analysis } from "./analysis";
import { Changes } from "./changes";
import { Message, Notice, Skeleton } from "./feedback";
import { FtcRivalsBox } from "./ftc-card";
import { Tips } from "./help";
import { MarketPicker } from "./market-picker";
import { NextSteps } from "./next-steps";
import { noteOf, Notes, Place, PlacePending } from "./place";
import { Retry } from "./retry";
import { Seats } from "./seats";
import { Shops } from "./shops";
import { SlowNotice } from "./slow-notice";

const LOOKING = "찾는 중입니다";
const BUTTON =
  "inline-flex min-h-12 items-center rounded-xl bg-soft px-5 py-2 font-bold text-balance hover:bg-soft-hover";

/** Right under the search box, still on the sky. */
const READING =
  "page-width grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 pt-3.5 text-[0.9375rem] lg:flex lg:pt-5 lg:text-base";

/** What the visitor came to know, so its answer comes before anything else. */
const Question = () => (
  <div className="bg-sky">
    <h2 className="page-width pt-7 pb-4 text-2xl leading-snug font-black tracking-tight lg:pt-10 lg:pb-6 lg:text-4xl">
      똑같은 게 이미 있을까
    </h2>
  </div>
);

/** What an answer page looks like before its answers are in, so nothing jumps when they come. */
export function ResultsPending() {
  return (
    <div role="status">
      <div className="bg-sky">
        <div aria-hidden className={READING}>
          <span className="text-muted">읽은 방법</span>
          <span className="my-1 w-44 max-w-full rounded-lg bg-background/45 motion-safe:animate-pulse" />
          <span className="text-muted lg:ml-8">찾은 시장</span>
          <span className="my-1 w-24 rounded-lg bg-background/45 motion-safe:animate-pulse" />
        </div>
      </div>
      <Question />
      <Seats>
        {(["ko", "en", "ja"] as const).map((place) => (
          <PlacePending key={place} place={place} state={LOOKING} looking />
        ))}
      </Seats>
      <div className="page-width">
        <SlowNotice text="응답이 평소보다 늦어지고 있습니다. 한국·북미·일본 데이터를 모으는 중이니 잠시만 기다려 주세요." />
      </div>
    </div>
  );
}

/** How the sentence was read and where it was looked up, so a misreading shows at once. */
function Reading({
  understanding,
  weights,
  market,
  others,
  hrefOf,
}: {
  understanding: Understanding;
  weights: Weight[];
  market: CategoryRef;
  others: CategoryRef[];
  hrefOf: (key: string) => React.ComponentProps<typeof Link>["href"];
}) {
  return (
    <div className="bg-sky">
      <dl className={READING}>
        <dt className="shrink-0 text-muted">읽은 방법</dt>
        <dd className="flex flex-wrap gap-x-3">
          {readAs(understanding, weights).map(({ role, word, weight }) => (
            <span key={word}>
              {role} <strong>{word}</strong> {Math.round(weight)}%
            </span>
          ))}
        </dd>
        <dt className="shrink-0 text-muted lg:ml-8">찾은 시장</dt>
        <dd className="flex flex-wrap gap-x-3">
          <strong>{market.name_ko}</strong>
          {others.length > 0 && <span className="text-muted">바꾸기</span>}
          {others.map((c) => (
            <Link
              key={c.key}
              href={hrefOf(c.key)}
              prefetch={false}
              rel="nofollow"
              className="-my-2.5 py-2.5 underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
            >
              {c.name_ko}
            </Link>
          ))}
        </dd>
      </dl>
    </div>
  );
}

export async function Results({
  idea,
  original,
  from,
  categoryKey,
  detail,
  abroad,
}: {
  idea: string;
  original: string;
  from?: string;
  categoryKey?: string;
  detail: boolean;
  /** Asked for by hand; on other days than Sunday it comes by itself. */
  abroad: boolean;
}) {
  const visitor = visitorOf(await headers());
  await io(); // the times of this visit, not of a page made ahead
  if (visitor && !mayLook(visitor, idea)) {
    return (
      <Message>
        <Notice>한 시간 동안 아이템을 많이 찾으셨습니다. 모두가 쓸 수 있도록 잠시 쉬었다가 다시 찾아 주세요.</Notice>
      </Message>
    );
  }
  let search, weighed;
  try {
    search = await searchIdea(idea);
    const selected = marketOf(search, categoryKey);
    weighed = {
      selected,
      ...(await weighMarket(search.idea, search.understanding, search.entities, selected)),
    };
  } catch (error) {
    console.error("Search failed:", error);
    const seconds = secondsToRetry(error);
    return (
      <Message>
        <Notice>{errorMessage(error)}</Notice>
        {seconds !== null && <Retry seconds={seconds} />}
      </Message>
    );
  }
  const { understanding, categories, failure } = search;
  const { selected, market, weights, asIs, variants, verdict, close, rivals, missing, silent, thing, onlyWares } = weighed;
  if (!selected || !market) {
    return (
      <Message>
        <Notice>
          적은 말만으로는 어떤 시장의 아이템인지 정하지 못했습니다. 오타가 없다면, 아래에서 가까운 시장을
          고르면 바로 찾아봅니다.
        </Notice>
        <MarketPicker index={search.index} query={{ q: original, ...(from && { from }) }} />
        <Tips />
      </Message>
    );
  }

  const retry = failure ? secondsToRetry(failure) : null;
  const asked = { idea: search.idea, understanding, category: selected };
  const showAbroad = abroad || !isSundayInKorea(new Date());
  const note = noteOf({ unknown: [], missing, onlyWares });
  const korea = { korea: verdict, lead: asIs?.lead ?? null, canChange: variants.length > 0, silent };
  const item = { name: idea, ...(selected.key !== categories[0]?.key && { market: selected.key }) };
  const seen = [{ place: "ko" as const, verdict: silent ? null : verdict, brands: close }];
  const sectorHint = REALITY_CATEGORIES.find((c) => c.key === selected.key)?.sectors;
  const ftcMatches = await findFtcMatches(
    [...close, ...rivals].slice(0, 10).map((b) => ({ name: b.name, slug: b.slug })),
    sectorHint,
  );
  const query = {
    q: original,
    ...(from && { from }),
    c: selected.key,
    ...(abroad && { abroad: "1" }),
    ...(detail && { detail: "1" }),
  };

  return (
    <>
      <Reading
        understanding={understanding}
        weights={weights}
        market={selected}
        others={categories.filter((c) => c.key !== selected.key)}
        hrefOf={(c) => ({ pathname: "/item", query: { q: original, ...(from && { from }), c } })}
      />
      {search.guessed && selected.key === categories[0]?.key && (
        <div className="bg-sky">
          <details className="page-width pt-2">
            <summary className="py-2">
              처음 보는 말이라 시장을 짐작했습니다. <strong>다르면 직접 고르기</strong>
            </summary>
            <div className="mt-2 rounded-2xl bg-background px-5 pt-5">
              <MarketPicker index={search.index} query={{ q: original, ...(from && { from }) }} />
            </div>
          </details>
        </div>
      )}
      <Question />
      <Seats key={selected.key}>
        <Place
          place="ko"
          market={selected}
          finding={{ verdict, close, rivals, silent, thing, onlyWares, unknown: [], missing, week: market.week }}
        />
        {(["en", "ja"] as const).map((language) =>
          showAbroad ? (
            <Suspense
              key={language}
              fallback={<PlacePending place={language} state={LOOKING} looking />}
            >
              <Abroad language={language} {...asked} />
            </Suspense>
          ) : (
            <PlacePending key={language} place={language} state="아직 찾지 않았습니다" />
          ),
        )}
        {!showAbroad && (
          <div className="col-span-2 col-start-2 row-span-3 row-start-3 px-2 pt-4 text-center lg:pt-6">
            <p className="mb-3 text-[0.9375rem] text-balance lg:text-base">
              일요일에는 조회 한도가 적어, 해외는 누를 때만 찾습니다.
            </p>
            <Link
              href={{ pathname: "/item", query: { ...query, abroad: "1" } }}
              scroll={false}
              prefetch={false}
              rel="nofollow"
              className={BUTTON}
            >
              북미와 일본에서도 찾기
            </Link>
          </div>
        )}
      </Seats>

      <div className="page-width">
        {verdict !== "exists" && <Shops shops={shopsFor(search.idea, understanding, selected.key)} />}
        {showAbroad ? (
          <Suspense key={selected.key} fallback={<Notes notes={[{ place: "ko", note }]} />}>
            <NotesWithAbroad korea={note} asked={asked} retries={retry === null} />
          </Suspense>
        ) : (
          <Notes notes={[{ place: "ko", note }]} />
        )}
        {Boolean(failure) && (
          <div className="mt-6">
            <Notice>일부 자료를 불러오지 못해 결과가 빠졌을 수 있습니다.</Notice>
            {retry !== null && <Retry seconds={retry} />}
          </div>
        )}

        <section aria-label="결론" className="mt-10 lg:mt-14">
          {showAbroad && verdict !== "exists" ? (
            <Suspense key={selected.key} fallback={<Conclusion {...korea} />}>
              <ConclusionWithAbroad {...korea} asked={asked} />
            </Suspense>
          ) : (
            <Conclusion {...korea} />
          )}
          <Suspense
            key={`${selected.key}-advice`}
            fallback={<Skeleton label="추천할 방향을 고르는 중입니다" rows={4} />}
          >
            <Recommendation
              idea={idea}
              verdict={verdict}
              silent={Boolean(silent)}
              near={close[0] ?? null}
              asIs={asIs}
              variants={variants}
              asked={showAbroad ? asked : null}
              week={measuredIn(market.week)}
            />
          </Suspense>
          {showAbroad && verdict !== "exists" ? (
            <Suspense key={`${selected.key}-steps`} fallback={<NextSteps item={item} seen={seen} />}>
              <NextStepsWithAbroad item={item} seen={seen} asked={asked} />
            </Suspense>
          ) : (
            <NextSteps item={item} seen={seen} />
          )}
        </section>

        <FtcRivalsBox matches={ftcMatches} />

        <Changes original={original} asIs={asIs} variants={variants} week={market.week} exists={verdict === "exists"} />
        {showAbroad && (
          <Suspense key={`${selected.key}-directions`} fallback={null}>
            <AbroadDirections asked={asked} original={original} />
          </Suspense>
        )}

        <div className="mt-14">
          {detail ? (
            <Suspense
              key={selected.key}
              fallback={<Skeleton label="AI 답변을 비교하는 중입니다" rows={6} />}
            >
              <Analysis idea={search.idea} categoryKey={selected.key} />
            </Suspense>
          ) : (
            <Link
              href={{ pathname: "/item", query: { ...query, detail: "1" } }}
              scroll={false}
              prefetch={false}
              rel="nofollow"
              className={BUTTON}
            >
              경쟁사마다 다른 점, AI가 참고하는 곳 보기
            </Link>
          )}
        </div>

        <section aria-labelledby="method" className="mt-14 text-sm text-pretty text-muted">
          <h2 id="method" className="font-bold">
            이렇게 판단했습니다
          </h2>
          <p className="mt-1">
            GenRank.com에 등록된 브랜드와 AI 답변만 확인했습니다. 작은 가게나 막 나온 제품은 빠져 있을 수
            있습니다. 있다, 비슷하다, 찾지 못했다는 판정과 일치도는 GenRank의 수치가 아니라 이 앱이
            계산한 것입니다. 일치도는 AI가 그 브랜드를 위에서 읽은 단어들과 얼마나 자주 연결했는지, 단어들이 한
            문장에서 함께 나왔는지로 매깁니다.
          </p>
        </section>
      </div>
    </>
  );
}

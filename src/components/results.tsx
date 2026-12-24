import { io } from "next/cache";
import Link from "next/link";
import { Suspense } from "react";
import { isSundayInKorea } from "@/lib/editions";
import type { CategoryRef } from "@/lib/genrank";
import type { Understanding } from "@/lib/idea";
import { readAs, type Weight } from "@/lib/score";
import { errorMessage, searchIdea, weighMarket } from "@/lib/search";
import { Abroad, AbroadDirections, Conclusion, ConclusionWithAbroad } from "./abroad";
import { Analysis } from "./analysis";
import { Changes } from "./changes";
import { Notice, Skeleton } from "./feedback";
import { Tips } from "./help";
import { KeepIdea } from "./keep-button";
import { Place, PlacePending } from "./place";

const LOOKING = "찾는 중입니다";
const BUTTON =
  "inline-flex min-h-11 items-center rounded-sm border border-line-strong px-4 py-2 font-semibold hover:border-accent hover:text-accent";

/** What an answer page looks like before its answers are in. */
export function ResultsPending() {
  return (
    <div role="status" className="mt-8">
      <PlacePending place="ko" state={LOOKING} />
      <PlacePending place="en" state={LOOKING} />
      <PlacePending place="ja" state={LOOKING} />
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
    <dl className="mt-6 space-y-1">
      <div className="flex gap-4">
        <dt className="shrink-0 text-muted">읽은 방법</dt>
        <dd className="flex flex-wrap gap-x-4">
          {readAs(understanding, weights).map(({ role, word, weight }) => (
            <span key={word}>
              {role} <strong>{word}</strong> {Math.round(weight)}%
            </span>
          ))}
        </dd>
      </div>
      <div className="flex gap-4">
        <dt className="shrink-0 text-muted">찾은 시장</dt>
        <dd className="flex flex-wrap gap-x-4">
          <strong>{market.name_ko}</strong>
          {others.length > 0 && <span className="text-muted">바꾸기:</span>}
          {others.map((c) => (
            <Link
              key={c.key}
              href={hrefOf(c.key)}
              prefetch={false}
              rel="nofollow"
              className="-my-2 py-2 underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
            >
              {c.name_ko}
            </Link>
          ))}
        </dd>
      </div>
    </dl>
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
  let search, weighed;
  try {
    search = await searchIdea(idea);
    const selected =
      search.categories.find((c) => c.key === categoryKey) ?? search.categories[0] ?? null;
    weighed = {
      selected,
      ...(await weighMarket(search.idea, search.understanding, search.entities, selected)),
    };
  } catch (error) {
    console.error("Search failed:", error);
    return (
      <div className="mt-8">
        <Notice>{errorMessage(error)}</Notice>
      </div>
    );
  }
  const { understanding, categories, failure } = search;
  const { selected, market, weights, asIs, variants, verdict, close, rivals, missing } = weighed;
  if (!selected || !market) {
    return (
      <div className="mt-8 space-y-6">
        <Notice>
          어떤 시장의 아이템인지 찾지 못했습니다. 커피, 이어폰, 수리처럼 업종을 알 수 있는 단어를
          넣어 다시 적어 주세요.
        </Notice>
        <Tips />
      </div>
    );
  }

  const asked = { idea: search.idea, understanding, category: selected };
  await io(); // the day of the visit, not of a page made ahead
  const showAbroad = abroad || !isSundayInKorea(new Date());
  const korea = { korea: verdict, lead: asIs?.lead ?? null, canChange: variants.length > 0 };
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
      {Boolean(failure) && (
        <div className="mt-6">
          <Notice>일부 자료를 불러오지 못해 결과가 빠졌을 수 있습니다.</Notice>
        </div>
      )}

      <div className="mt-6">
        <Place
          place="ko"
          market={selected}
          finding={{ verdict, close, rivals, unknown: [], missing, week: market.week }}
        />
        {showAbroad ? (
          (["en", "ja"] as const).map((language) => (
            <Suspense
              key={`${selected.key}-${language}`}
              fallback={<PlacePending place={language} state={LOOKING} />}
            >
              <Abroad language={language} {...asked} />
            </Suspense>
          ))
        ) : (
          <div className="border-t border-line-strong py-6">
            <p className="mb-3">일요일에는 조회 한도가 적어, 해외는 누를 때만 찾습니다.</p>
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
      </div>

      <section aria-label="바꿔 볼 방향" className="border-t-4 border-foreground pt-8">
        {showAbroad && verdict !== "exists" ? (
          <Suspense key={selected.key} fallback={<Conclusion {...korea} />}>
            <ConclusionWithAbroad {...korea} asked={asked} />
          </Suspense>
        ) : (
          <Conclusion {...korea} />
        )}
        <KeepIdea
          item={{ name: idea, ...(selected !== categories[0] && { market: selected.key }) }}
        />
        <Changes original={original} asIs={asIs} variants={variants} week={market.week} />
        {showAbroad && (
          <Suspense key={`${selected.key}-directions`} fallback={null}>
            <AbroadDirections asked={asked} original={original} />
          </Suspense>
        )}
      </section>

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

      <section aria-labelledby="method" className="mt-14 text-sm text-muted">
        <h2 id="method" className="font-semibold">
          이렇게 판단했습니다
        </h2>
        <p className="mt-1">
          GenRank.com에 등록된 브랜드와 AI 답변만 확인했습니다. 작은 가게나 막 나온 제품은 빠져 있을 수
          있습니다. 있다, 비슷하다, 찾지 못했다는 판정과 일치도는 GenRank의 수치가 아니라 이 앱이
          계산한 것입니다. 일치도는 AI가 그 브랜드를 위에서 읽은 단어들과 얼마나 자주 연결했는지, 단어들이 한
          문장에서 함께 나왔는지로 매깁니다.
        </p>
      </section>
    </>
  );
}

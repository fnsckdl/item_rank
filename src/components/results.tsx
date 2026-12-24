import Link from "next/link";
import { Suspense } from "react";
import { readAs, type ScoredBrand, type Verdict, type Weight } from "@/lib/score";
import type { Understanding } from "@/lib/idea";
import { measuredIn } from "@/lib/links";
import { errorMessage, searchIdea, weighMarket } from "@/lib/search";
import { Abroad } from "./abroad";
import { Analysis } from "./analysis";
import { Notice, Skeleton } from "./feedback";
import { GenRankLink } from "./genrank-link";
import { Variants } from "./variants";

const VERDICTS: Record<Verdict, string> = {
  exists: "이미 있습니다",
  similar: "똑같은 건 없지만, 유사한 건 있습니다",
  none: "똑같은 건 없습니다",
};

function Weights({ understanding, weights }: { understanding: Understanding; weights: Weight[] }) {
  const rows = readAs(understanding, weights);
  if (weights.length === 0) return null;
  return (
    <div className="mt-5">
      <h3 className="text-sm text-muted">문장을 이렇게 읽고 가중치를 뒀습니다</h3>
      <ul className="mt-2 space-y-2">
        {rows.map(({ role, word, weight }) => (
          <li key={word} className="flex items-center gap-3">
            <span className="w-36 shrink-0 break-words">
              <span className="text-sm text-muted">{role}</span>{" "}
              <span className="font-semibold">{word}</span>
            </span>
            <span aria-hidden className="h-2 flex-1 overflow-hidden rounded-full bg-line">
              <span className="block h-full bg-accent" style={{ width: `${weight}%` }} />
            </span>
            <span className="w-12 shrink-0 text-right tabular-nums">{Math.round(weight)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CloseBrand({ brand }: { brand: ScoredBrand }) {
  return (
    <li className="py-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="min-w-0 text-lg font-semibold break-words">
          <GenRankLink to="brand" slug={brand.slug}>{brand.name}</GenRankLink>
        </h3>
        <span className="shrink-0 font-semibold text-accent tabular-nums">
          일치도 {brand.fit}%
        </span>
      </div>
      {brand.matched.length > 0 && (
        <p className="text-muted">
          겹치는 단어: {brand.matched.join(", ")}
          {brand.matched.length > 1 &&
            (brand.bond === "together" ? " (함께 언급됨)" : brand.bond === "apart" ? " (따로 언급됨)" : "")}
        </p>
      )}
      {brand.quote && (
        <p className="mt-1">
          {brand.quote.text} <span className="text-sm text-muted">({brand.quote.model})</span>
        </p>
      )}
    </li>
  );
}

export async function Results({
  idea,
  original,
  categoryKey,
  detail,
  abroad,
}: {
  idea: string;
  original: string;
  categoryKey?: string;
  detail: boolean;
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
    return <Notice>{errorMessage(error)}</Notice>;
  }
  const { understanding, categories, incomplete } = search;
  const { selected, verdict, close, rivals, weights, variants, market, missing } = weighed;
  const { core, object } = understanding;
  const substitute = close.length === 0 && object !== null && missing.includes(object.phrase);

  return (
    <div className="space-y-12">
      {incomplete && <Notice>일부 데이터를 불러오지 못해 결과가 빠졌을 수 있습니다.</Notice>}

      <section aria-labelledby="verdict">
        <h2 id="verdict" className="text-3xl font-bold text-accent">
          {VERDICTS[verdict]}
        </h2>
        <p className="mt-2 text-lg">
          {close.length > 0 ? (
            <>
              가장 가까운 것은{" "}
              <strong>
                {close
                  .slice(0, 3)
                  .map((b) => b.name)
                  .join(", ")}
              </strong>
              입니다.
            </>
          ) : (
            <>
              GenRank에 등록된 브랜드 중에는 &lsquo;{object ? `${object.phrase} ${core}` : search.idea}
              &rsquo;에 맞는 곳이 없습니다.
              {rivals.length > 0 && selected && <> 대신 유사한 {selected.name_ko} 브랜드를 소개합니다.</>}
            </>
          )}
        </p>
        {close.length > 0 && missing.length > 0 && market && (
          <p className="mt-2">
            GenRank의 {selected?.name_ko} 분야에는 &lsquo;{missing.join(", ")}&rsquo;에 대한 질문이 없어,
            AI 답변에서 언급된 것만 찾았습니다. 실제 경쟁사는 더 많을 수 있습니다.
          </p>
        )}
        <Weights understanding={understanding} weights={weights} />
        {selected && market && (
          <p className="mt-4">
            근거:{" "}
            <GenRankLink to="market" slug={selected.key}>
              GenRank {selected.name_ko} 순위
            </GenRankLink>
            , {measuredIn(market.week)}
          </p>
        )}
        <p className="mt-2 text-sm text-muted">
          판정과 일치도는 GenRank의 수치가 아니라 이 앱이 계산한 것입니다. 한국 기준입니다. GenRank에 등록된 브랜드와 한국어 AI 답변만 확인했으니, 작은 가게나 해외
          제품은 빠져 있을 수 있습니다.
        </p>
      </section>

      {close.length > 0 && (
        <section aria-labelledby="close">
          <h2 id="close" className="text-2xl font-bold">
            {verdict === "exists" ? "직접 경쟁사" : "비슷한 브랜드"}
          </h2>
          <p className="mt-2 text-muted">
            일치도는 AI가 이 브랜드를 위 단어들과 얼마나 자주 연결했는지, 단어들이 한
            문장에서 함께 나왔는지로 매깁니다.
          </p>
          <ul className="mt-2 divide-y divide-line">
            {close.map((b) => (
              <CloseBrand key={b.id} brand={b} />
            ))}
          </ul>
        </section>
      )}

      {market && variants.length > 0 && (
        <Variants variants={variants} exists={verdict === "exists"} week={market.week} />
      )}

      {selected &&
        (abroad ? (
          <section aria-labelledby="abroad">
            <h2 id="abroad" className="text-2xl font-bold">
              해외에는
            </h2>
            <div className="mt-4 space-y-10">
              {(["en", "ja"] as const).map((language) => (
                <Suspense
                  key={`${selected.key}-${language}`}
                  fallback={
                    <Skeleton
                      label={`${language === "en" ? "북미" : "일본"}에서 찾는 중입니다`}
                      rows={3}
                    />
                  }
                >
                  <Abroad
                    idea={search.idea}
                    understanding={understanding}
                    category={selected}
                    language={language}
                  />
                </Suspense>
              ))}
            </div>
          </section>
        ) : (
          <Link
            href={{
              pathname: "/",
              query: { q: original, c: selected.key, abroad: "1", ...(detail && { detail: "1" }) },
            }}
            scroll={false}
            prefetch={false}
            className="inline-block rounded-lg border border-line-strong px-4 py-3 font-semibold hover:border-accent"
          >
            해외에도 있는지 보기 (북미, 일본)
          </Link>
        ))}

      {selected && market ? (
        <>
          <section aria-labelledby="rivals">
            <h2 id="rivals" className="text-2xl font-bold">
              {close.length > 0 ? "같은 시장의 다른 브랜드" : substitute
                  ? "유사한 브랜드"
                  : `${selected.name_ko} 시장의 기존 경쟁사`}
            </h2>
            {categories.length > 1 && (
              <nav aria-label="다른 시장" className="mt-4 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.key}
                    href={{ pathname: "/", query: { q: original, c: c.key } }}
                    scroll={false}
                    prefetch={false}
                    aria-current={c.key === selected.key ? "true" : undefined}
                    className="rounded-lg border border-line-strong px-3 py-2 hover:border-accent aria-[current]:border-accent aria-[current]:bg-accent aria-[current]:text-on-accent"
                  >
                    {c.name_ko}
                  </Link>
                ))}
              </nav>
            )}
            {rivals.length === 0 && (
              <p className="mt-3">위에 보여드린 브랜드 외에는 특징이 확인된 곳이 없습니다.</p>
            )}
            <ol className="mt-2 divide-y divide-line">
              {rivals.map((r) => (
                <li key={r.id} className="py-3">
                  <h3 className="text-lg font-semibold break-words">
                    <GenRankLink to="brand" slug={r.slug}>{r.name}</GenRankLink>
                  </h3>
                  {r.quote && <p className="text-muted">{r.quote.text}</p>}
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-muted">
              {selected.name_ko} 분야에서, 내 아이템과 비슷한 질문에 AI가 많이 추천한 순서입니다. 반대되는
              특징의 브랜드는 뺐습니다. 설명은 AI 답변에서 옮겼습니다.{" "}
              {measuredIn(market.week)}.
            </p>
          </section>

          {detail ? (
            <Suspense
              key={selected.key}
              fallback={<Skeleton label="AI 답변을 비교하는 중입니다" rows={6} />}
            >
              <Analysis idea={search.idea} categoryKey={selected.key} />
            </Suspense>
          ) : (
            <Link
              href={{ pathname: "/", query: { q: original, c: selected.key, detail: "1", ...(abroad && { abroad: "1" }) } }}
              scroll={false}
              prefetch={false}
              className="inline-block rounded-lg border border-line-strong px-4 py-3 font-semibold hover:border-accent"
            >
              경쟁사별 차이와 진입 빈틈 자세히 보기
            </Link>
          )}
        </>
      ) : (
        <Notice>
          이 아이템의 시장을 찾지 못해 경쟁사를 보여드릴 수 없습니다. 어떤 업종인지 알 수 있는 단어를
          넣어 다시 찾아보세요.
        </Notice>
      )}
    </div>
  );
}

import { interestLevel, type BrandComparison } from "@/lib/analysis";
import { unbroken } from "@/lib/lines";
import { measuredIn } from "@/lib/links";
import { analyzeIdea, errorMessage } from "@/lib/search";
import { Notice } from "./feedback";
import { GenRankLink } from "./genrank-link";

const INTEREST = { high: "높음", medium: "보통", low: "낮음" };
const SOURCES: Record<string, string> = {
  portal: "포털·블로그",
  social: "소셜 미디어",
  community: "커뮤니티",
  directory: "리뷰·앱 장터",
  shopping: "쇼핑몰",
  media: "언론",
  reference: "백과·참고 자료",
  public: "공공기관",
};

const percent = (share: number) => `${Math.round(share * 100)}%`;

function Points({ label, items }: { label: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="flex gap-3">
      <dt className="w-24 shrink-0 text-muted">{label}</dt>
      <dd>{items.join(", ")}</dd>
    </div>
  );
}

function Brand({ brand, answers }: { brand: BrandComparison; answers: number }) {
  return (
    <li className="py-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="min-w-0 text-lg font-bold break-words lg:text-xl">
          <GenRankLink to="brand" slug={brand.slug}>{brand.name}</GenRankLink>
        </h3>
        <p className="shrink-0 text-sm text-muted tabular-nums">
          AI {answers}개 중 {brand.models}개가 추천
        </p>
      </div>
      <dl className="mt-2 space-y-1">
        <Points label="겹치는 점" items={brand.shared} />
        <Points label="다른 점" items={brand.different} />
      </dl>
      {brand.quote && (
        <blockquote className="mt-3 rounded-2xl bg-soft px-5 py-4">
          <p>{unbroken(brand.quote.text)}</p>
          <footer className="mt-1 text-sm text-muted">{brand.quote.model}의 답변</footer>
        </blockquote>
      )}
    </li>
  );
}

export async function Analysis({ idea, categoryKey }: { idea: string; categoryKey: string }) {
  let data;
  try {
    data = await analyzeIdea(idea, categoryKey);
  } catch (error) {
    console.error("GenRank analysis failed:", error);
    return <Notice>{errorMessage(error)}</Notice>;
  }
  if (!data) return <Notice>이 분야는 아직 비교할 AI 답변이 없습니다.</Notice>;

  const { comparison, sources } = data;
  const { brands, ideaPoints, expected } = comparison;
  const rare = ideaPoints.filter((p) => p.brands <= brands.length / 3);

  return (
    <div className="space-y-14">
      <section aria-labelledby="compare">
        <h2 id="compare" className="text-2xl leading-snug font-extrabold lg:text-[2rem]">
          경쟁사마다 다른 점
        </h2>
        <p className="mt-2 text-muted">
          {data.direct ? "내 아이템과 가장 가까운 질문" : "딱 맞는 질문이 없어 이 분야의 대표 질문"}인{" "}
          <strong className="text-foreground">
            &ldquo;
            <GenRankLink to="question" slug={data.question.slug}>{data.question.text}</GenRankLink>
            &rdquo;
          </strong>
          {"\u2060"}에 AI가 답한 내용을 비교했습니다. 언급되지 않았다고 그 기능이 없다는 뜻은 아닙니다.{" "}
          {measuredIn(data.week)}.
        </p>

        {brands.length > 0 ? (
          <>
            {(rare.length > 0 || expected.length > 0) && (
              <ul className="mt-5 space-y-2 rounded-2xl bg-mark px-5 py-4 text-[1.0625rem] lg:text-lg">
                {rare.length > 0 && (
                  <li>
                    <strong>차별점 후보:</strong>{" "}
                    {rare
                      .map((p) => p.brands === 0
                          ? `${p.point}(언급된 브랜드 없음)`
                          : `${p.point}(브랜드 ${brands.length}개 중 ${p.brands}개만 언급)`,
                      )
                      .join(", ")}
                  </li>
                )}
                {expected.length > 0 && (
                  <li>
                    <strong>경쟁 브랜드가 흔히 내세우는 점:</strong>{" "}
                    {expected.map((p) => p.point).join(", ")}
                  </li>
                )}
              </ul>
            )}
            <ul className="divide-y divide-line">
              {brands.map((b) => (
                <Brand key={b.id} brand={b} answers={comparison.answers} />
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-4">이 질문의 답변에는 비교할 만한 브랜드 설명이 없습니다.</p>
        )}
      </section>

      <section aria-labelledby="demand">
        <h2 id="demand" className="text-2xl leading-snug font-extrabold lg:text-[2rem]">
          찾는 사람이 있는지
        </h2>
        <p className="mt-2 text-lg">
          {data.interest === null ? (
            "가까운 질문의 관심도가 아직 집계되지 않아, 찾는 사람이 있는지 판단할 수 없습니다."
          ) : (
            <>
              가까운 질문의 관심도는{" "}
              <strong>
                {INTEREST[interestLevel(data.interest)]}({Math.round(data.interest)}점)
              </strong>
              입니다.
            </>
          )}
        </p>
        <p className="mt-1 text-muted">
          관심도는 GenRank가 검색량과 AI 추정으로 매긴 0~100점의 상대 점수이며, 실제 이용자 수가
          아닙니다.
        </p>
      </section>

      {sources && sources.domains.length > 0 && (
        <section aria-labelledby="sources">
          <h2 id="sources" className="text-2xl leading-snug font-extrabold lg:text-[2rem]">
            AI가 많이 참고하는 곳
          </h2>
          <p className="mt-2 text-muted">
            이 분야를 답할 때 AI가 인용한 곳입니다. 출시 후 소개 글을 어디에 먼저 낼지 정할 때
            참고하세요.
            {sources.types.length > 0 &&
              ` 종류로는 ${sources.types
                .map((t) => `${SOURCES[t.type] ?? t.type} ${percent(t.share)}`)
                .join(", ")} 순입니다.`}
            {sources.week && ` ${measuredIn(sources.week)}.`}
          </p>
          <ul className="mt-2 divide-y divide-line">
            {sources.domains.map((d) => {
              const page = d.urls.find((u) => /^https?:\/\//.test(u.url));
              return (
                <li key={d.domain} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="min-w-0">
                    <span className="font-bold break-all">{d.domain}</span>
                    {page && (
                      <a
                        href={page.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block break-words underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
                      >
                        {page.title || "가장 많이 인용된 글"}
                      </a>
                    )}
                  </span>
                  <span className="shrink-0 text-sm text-muted tabular-nums">
                    답변 {d.responses}개
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

import { interestLevel, openness, type BrandComparison, type Lead } from "@/lib/analysis";
import { measuredIn } from "@/lib/links";
import { analyzeIdea, errorMessage } from "@/lib/search";
import { Notice } from "./feedback";
import { GenRankLink } from "./genrank-link";

const OPENNESS = { open: "강자 없음", contested: "경쟁 중", held: "강자 뚜렷" };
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
        <h3 className="min-w-0 text-lg font-semibold break-words">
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
        <blockquote className="mt-3 rounded-lg bg-surface px-4 py-3">
          <p>{brand.quote.text}</p>
          <footer className="mt-1 text-sm text-muted">{brand.quote.model}의 답변</footer>
        </blockquote>
      )}
    </li>
  );
}

function Share({ lead }: { lead: Lead }) {
  return (
    <span aria-hidden className="mt-2 block h-2 overflow-hidden rounded-full bg-line">
      <span className="block h-full bg-accent" style={{ width: percent(lead.share) }} />
    </span>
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

  const { comparison, openQuestions, models, sources } = data;
  const { brands, ideaPoints, expected } = comparison;
  const rare = ideaPoints.filter((p) => p.brands <= brands.length / 3);

  return (
    <>
      <section aria-labelledby="compare">
        <h2 id="compare" className="text-2xl font-bold">
          비슷하지만 다른 점
        </h2>
        <p className="mt-2 text-muted">
          {data.direct ? "내 아이템과 가장 가까운 질문" : "딱 맞는 질문이 없어 이 분야의 대표 질문"}인{" "}
          <strong className="text-foreground">
            &ldquo;
            <GenRankLink to="question" slug={data.question.slug}>{data.question.text}</GenRankLink>
            &rdquo;
          </strong>
          에 AI가 답한
          내용을 비교했습니다. 언급되지 않았다고 그 기능이 없다는 뜻은 아닙니다.{" "}
          {measuredIn(data.week)}.
        </p>

        {brands.length > 0 ? (
          <>
            {(rare.length > 0 || expected.length > 0) && (
              <ul className="mt-4 space-y-2 border-y border-line py-4 text-lg">
                {rare.length > 0 && (
                  <li>
                    <strong className="text-accent">차별점 후보:</strong>{" "}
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

      <section aria-labelledby="gap">
        <h2 id="gap" className="text-2xl font-bold">
          수요와 진입 빈틈
        </h2>
        <p className="mt-2 text-lg">
          {data.interest === null ? (
            "가까운 질문의 검색 관심도는 아직 집계되지 않아, 수요가 있는지 판단할 수 없습니다."
          ) : (
            <>
              가까운 질문의 관심도는{" "}
              <strong className="text-accent">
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

        {openQuestions.length > 0 && (
          <>
            <h3 className="mt-8 text-lg font-semibold">질문별 경쟁 강도</h3>
            <p className="text-muted">
              {openQuestions.every((q) => openness(q.lead.share) === "held")
                ? "살펴본 질문 모두 강자가 뚜렷합니다. 같은 기능으로 맞붙기보다 경쟁 브랜드가 다루지 않는 대상이나 상황으로 좁히는 편이 낫습니다."
                : "관심은 높고 강자는 약한 질문부터 보여드립니다."}
            </p>
            <ul className="divide-y divide-line">
              {openQuestions.map((q) => (
                <li key={q.slug} className="py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="min-w-0 font-semibold">
                      <GenRankLink to="question" slug={q.slug}>{q.text}</GenRankLink>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-accent">
                      {OPENNESS[openness(q.lead.share)]}
                    </span>
                  </div>
                  <p className="text-sm text-muted">
                    관심도 {q.interest === null ? "집계 전" : `${Math.round(q.interest)}점`}, 1위{" "}
                    <GenRankLink to="brand" slug={q.lead.slug}>{q.lead.name}</GenRankLink>: 4주간 답변 {q.lead.trials}개 중 {q.lead.mentions}개에 등장(
                    {percent(q.lead.share)})
                  </p>
                  <Share lead={q.lead} />
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted">
              1위 브랜드의 등장 비율이 35% 미만이면 강자 없음, 60% 이상이면 강자 뚜렷으로
              나눴습니다. GenRank 수치로 이 앱이 정한 기준입니다.
            </p>
          </>
        )}

        {models.length > 0 && (
          <>
            <h3 className="mt-8 text-lg font-semibold">AI마다 가장 많이 추천하는 브랜드</h3>
            <p className="text-muted">&ldquo;{data.question.text}&rdquo; 기준, 최근 4주. {measuredIn(data.week)}</p>
            <table className="mt-2 w-full text-left">
              <thead className="text-sm text-muted">
                <tr>
                  <th scope="col" className="py-2 font-normal">AI</th>
                  <th scope="col" className="py-2 font-normal">1위 브랜드</th>
                  <th scope="col" className="py-2 text-right font-normal">등장</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-y border-line">
                {models.map((m) => (
                  <tr key={m.model}>
                    <th scope="row" className="py-3 pr-3 font-normal">{m.model}</th>
                    <td className="py-3 pr-3 break-words">
                      <GenRankLink to="brand" slug={m.lead.slug}>{m.lead.name}</GenRankLink>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap tabular-nums">
                      {m.lead.trials}번 중 {m.lead.mentions}번
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {sources && sources.domains.length > 0 && (
          <>
            <h3 className="mt-8 text-lg font-semibold">AI가 많이 참고하는 곳</h3>
            <p className="text-muted">
              이 분야를 답할 때 AI가 인용한 곳입니다. 출시 후 소개 글을 어디에 먼저 낼지 정할 때 참고하세요.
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
                      <span className="font-semibold break-all">{d.domain}</span>
                      {page && (
                        <a
                          href={page.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block break-words text-accent underline underline-offset-4"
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
          </>
        )}
      </section>
    </>
  );
}

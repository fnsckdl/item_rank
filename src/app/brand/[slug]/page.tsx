import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TenChairs } from "@/components/chair";
import { Marked } from "@/components/change-text";
import { Message, Notice, Skeleton } from "@/components/feedback";
import { FtcBrandBox } from "@/components/ftc-card";
import { GenRankLink } from "@/components/genrank-link";
import { IdeaForm } from "@/components/idea-form";
import { Retry } from "@/components/retry";
import { openness } from "@/lib/analysis";
import { REALITY_CATEGORIES } from "@/lib/ftc";
import { findFtcBrand } from "@/lib/ftc-data";
import { getEntityOverview } from "@/lib/genrank";
import { measuredIn } from "@/lib/links";
import { isMarket } from "@/lib/market";
import { brandPath, decodeSlug, marketPath, questionPath } from "@/lib/pages";
import { errorMessage, secondsToRetry } from "@/lib/search";
import { SITE_NAME } from "@/lib/site";

type Props = PageProps<"/brand/[slug]">;

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const overview = await getEntityOverview("ko", slug).catch(() => null);
  if (!overview) return {};
  const { entity, categories, questions } = overview;
  const topMarket = categories.find((c) => isMarket(c)) ?? categories[0];
  const title = `${entity.name}, AI 추천 시장과 경쟁 빈자리`;
  const description = [
    `${entity.name}: GenRank.com 한국 데이터 기준`,
    topMarket ? `${topMarket.name_ko} ${topMarket.rank}위` : null,
    questions[0] ? `대표 질문 ‘${questions[0].text}’` : null,
    "창업 전 경쟁 강도와 빈자리를 확인하세요.",
  ]
    .filter(Boolean)
    .join(" · ");
  const url = brandPath(entity.slug);
  const image = { url: `/og?${new URLSearchParams({ q: entity.name })}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function Brand({ params }: Props) {
  const slug = decodeSlug((await params).slug);
  let overview;
  try {
    overview = await getEntityOverview("ko", slug);
  } catch (error) {
    console.error("Brand overview failed:", error);
    const seconds = secondsToRetry(error);
    return (
      <>
        <Notice>{errorMessage(error)}</Notice>
        {seconds !== null && <Retry seconds={seconds} />}
      </>
    );
  }
  if (!overview) notFound();

  const { entity, categories, questions, co_mentions, sources, runs } = overview;
  const markets = categories.filter((c) => isMarket(c));
  const activeQuestions = questions.filter((q) => q.status === "active");
  const week = runs.find((r) => r.status === "completed")?.week_start ?? activeQuestions[0]?.to_week ?? null;
  const topMarket = markets[0];
  const sectorHint = topMarket ? REALITY_CATEGORIES.find((c) => c.key === topMarket.key)?.sectors : undefined;
  const ftc = await findFtcBrand(entity.name, sectorHint);
  const summary = entity.score_summary;
  const cited = sources.filter((s) => s.domain !== "genrank.com").slice(0, 6);

  return (
    <>
      <div>
        <p className="text-sm text-muted">
          브랜드 경쟁 분석 · {measuredIn(week)} ·{" "}
          <GenRankLink to="brand" slug={entity.slug}>
            GenRank.com 브랜드 페이지
          </GenRankLink>
        </p>
        <h2 className="mt-1 text-[1.75rem] leading-[1.25] font-black tracking-tight text-balance lg:text-[2.75rem]">
          {entity.name}
        </h2>
        {entity.description && <p className="mt-2 text-pretty text-muted lg:text-lg">{entity.description}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem]">
          {summary && (
            <span>
              4주 AI 언급률 <strong>{Math.round(summary.inclusion_rate_4w * 100)}%</strong>{" "}
              <span className="text-muted">({summary.questions}개 질문 기준)</span>
            </span>
          )}
          {entity.website && (
            <a
              href={entity.website.startsWith("http") ? entity.website : `https://${entity.website}`}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className={LINK}
            >
              공식 웹사이트
              <span className="sr-only"> (새 창)</span>
            </a>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            href={{
              pathname: "/item",
              query: { q: topMarket?.name_ko ?? entity.name, ...(topMarket && { c: topMarket.key }) },
            }}
            prefetch={false}
            className="inline-flex min-h-11 items-center rounded-xl bg-button px-5 font-bold text-on-button hover:bg-button-hover"
          >
            {topMarket ? `${topMarket.name_ko} 빈자리 찾아보기` : `${entity.name} 빈자리 찾아보기`}
          </Link>
          <Link
            href="/market"
            className="inline-flex min-h-11 items-center rounded-xl bg-soft px-4 font-bold hover:bg-soft-hover"
          >
            관심 분야 추천 보기
          </Link>
        </div>
      </div>

      {ftc && <FtcBrandBox ftc={ftc} />}

      {markets.length > 0 ? (
        <section aria-labelledby="brand-markets" className="pt-4">
          <h3 id="brand-markets" className="text-xl font-extrabold lg:text-2xl">
            자리를 잡은 시장
          </h3>
          <p className="mt-1 text-pretty text-muted">
            이 브랜드가 AI 추천 순위에 올라 있는 시장입니다. 시장을 눌러 한국·북미·일본 브랜드를 비교할 수 있습니다.
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {markets.slice(0, 9).map((c) => (
              <li key={c.key} className="rounded-2xl bg-soft p-4">
                <p className="text-lg font-bold">
                  <Link href={marketPath(c.key)} prefetch={false} className={LINK}>
                    {c.name_ko}
                  </Link>
                </p>
                <p className="mt-1 text-[0.9375rem]">
                  <strong>{c.rank}위</strong> <span className="text-muted">/ {c.total}곳</span>
                </p>
                <p className="mt-1 text-sm text-muted">
                  4주 언급 {c.mentions_4w}회 ·{" "}
                  <GenRankLink to="market" slug={c.key}>
                    GenRank 순위
                  </GenRankLink>
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <Notice>이 브랜드가 순위에 올라 있는 사업 시장 자료가 아직 없습니다.</Notice>
      )}

      {activeQuestions.length > 0 ? (
        <section aria-labelledby="brand-questions" className="pt-4">
          <h3 id="brand-questions" className="text-xl font-extrabold lg:text-2xl">
            AI가 이 브랜드를 추천하는 질문
          </h3>
          <p className="mt-1 text-pretty text-muted">
            의자 10개 가운데 이 브랜드가 차지한 자리입니다. 빈 의자가 많은 질문일수록 후발 주자가 파고들 여지가 큽니다.
          </p>
          <ul className="mt-2 divide-y divide-line">
            {activeQuestions.map((q) => {
              const share = Math.round(q.inclusion_rate_4w * 100);
              const isOpen = openness(q.inclusion_rate_4w) === "open";
              return (
                <li
                  key={q.slug}
                  className="grid gap-y-2 py-4 lg:grid-cols-[minmax(0,1fr)_16rem_auto] lg:items-center lg:gap-x-8"
                >
                  <div>
                    <p className="font-bold lg:text-lg">
                      <Link href={questionPath(q.slug)} prefetch={false} className={LINK}>
                        {q.text}
                      </Link>
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      {isOpen && (
                        <>
                          <Marked>빈자리 있음</Marked> ·{" "}
                        </>
                      )}
                      4주 AI 답변의 {share}% ·{" "}
                      <GenRankLink to="question" slug={q.slug}>
                        GenRank 질문 보기
                      </GenRankLink>
                    </p>
                  </div>
                  <TenChairs share={q.inclusion_rate_4w} className="h-6 w-full max-w-[16rem]" />
                  <Link
                    href={questionPath(q.slug)}
                    prefetch={false}
                    className="inline-flex min-h-11 items-center justify-self-start rounded-xl bg-soft px-4 text-[0.9375rem] font-bold hover:bg-soft-hover lg:justify-self-end"
                  >
                    질문 빈자리 보기
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <Notice>최근 4주 동안 이 브랜드가 추천된 활성 질문 자료가 없습니다.</Notice>
      )}

      {co_mentions.length > 0 && (
        <section aria-labelledby="brand-rivals" className="pt-4">
          <h3 id="brand-rivals" className="text-xl font-extrabold lg:text-2xl">
            함께 자주 언급되는 경쟁 브랜드
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {co_mentions.slice(0, 12).map((m) => (
              <li key={m.id}>
                <Link
                  href={brandPath(m.slug)}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center rounded-xl bg-soft px-3.5 text-[0.9375rem] font-bold hover:bg-soft-hover"
                >
                  {m.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {cited.length > 0 && (
        <section aria-labelledby="brand-sources" className="pt-4">
          <h3 id="brand-sources" className="text-xl font-extrabold lg:text-2xl">
            AI가 참고한 주요 출처
          </h3>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-muted">
            {cited.map((s) => (
              <li key={s.domain}>
                <strong className="text-foreground">{s.domain}</strong> ({s.answers}건)
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function BrandPage(props: Props) {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Suspense fallback={<Skeleton label="브랜드 경쟁 자료를 불러오는 중입니다" rows={5} />}>
          <Brand {...props} />
        </Suspense>
      </Message>
    </main>
  );
}

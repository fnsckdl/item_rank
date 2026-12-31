import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TenChairs } from "@/components/chair";
import { Brands, Marked } from "@/components/change-text";
import { Message, Notice, Skeleton } from "@/components/feedback";
import { GenRankLink } from "@/components/genrank-link";
import { IdeaForm } from "@/components/idea-form";
import { StarButton } from "@/components/keep-button";
import { Retry } from "@/components/retry";
import { shorten, standings } from "@/lib/analysis";
import { getCategories, getQuestionResults } from "@/lib/genrank";
import { unbroken } from "@/lib/lines";
import { measuredIn } from "@/lib/links";
import { brandPath, decodeSlug, marketPath, questionPath, roomHeadline } from "@/lib/pages";
import { PLACES } from "@/lib/places";
import { errorMessage, secondsToRetry } from "@/lib/search";
import { SITE_NAME } from "@/lib/site";
import { directionName, phraseAsked } from "@/lib/variants";

type Props = PageProps<"/question/[slug]">;

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const res = await getQuestionResults("ko", [slug]).catch(() => null);
  const item = res?.results[0];
  if (!item) return {};
  const titleText = phraseAsked(item.question.text) ?? item.question.text;
  const [lead] = standings(item);
  const title = `${titleText}, AI 추천 1위 비중과 빈자리`;
  const description = lead
    ? `‘${item.question.text}’ 질문의 1위 브랜드는 ${lead.name}(AI 답변의 ${Math.round(lead.share * 100)}%)입니다. GenRank.com 데이터로 빈자리를 확인하세요.`
    : `‘${item.question.text}’ 질문에 대한 AI 추천 브랜드와 빈자리를 GenRank.com 데이터로 확인하세요.`;
  const url = questionPath(item.question.slug);
  const image = { url: `/og?${new URLSearchParams({ q: titleText })}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function QuestionDetail({ params }: Props) {
  const slug = decodeSlug((await params).slug);
  let result, koCats, enCats, jaCats;
  try {
    const [qRes, ko, en, ja] = await Promise.all([
      getQuestionResults("ko", [slug]),
      getCategories("ko"),
      getCategories("en").catch(() => null),
      getCategories("ja").catch(() => null),
    ]);
    result = qRes.results[0] ?? null;
    koCats = ko.categories;
    enCats = en?.categories ?? [];
    jaCats = ja?.categories ?? [];
  } catch (error) {
    console.error("Question detail failed:", error);
    const seconds = secondsToRetry(error);
    return (
      <>
        <Notice>{errorMessage(error)}</Notice>
        {seconds !== null && <Retry seconds={seconds} />}
      </>
    );
  }
  if (!result) notFound();

  const { question, week_start, models, responses } = result;
  const titleText = phraseAsked(question.text) ?? question.text;
  const searchName = directionName(question.text) || titleText;
  const ranked = standings(result);
  const [lead] = ranked;
  const marketKey = question.categories?.find((k) => koCats.some((c) => c.key === k));
  const market = marketKey ? koCats.find((c) => c.key === marketKey) ?? null : null;
  const abroad = market
    ? (
        [
          ["en", enCats],
          ["ja", jaCats],
        ] as const
      ).flatMap(([language, list]) => {
        const match = list.find((c) => c.key === market.key);
        return match && match.brands > 0 ? [{ language, total: match.brands, leaders: match.leaders.slice(0, 3) }] : [];
      })
    : [];
  const modelNames = new Map(models.map((m) => [m.model_id, m.name]));
  const excerpts = responses
    .filter((r) => r.status === "ok" && r.response_text)
    .slice(0, 3)
    .map((r) => ({
      model: modelNames.get(r.model_id) ?? r.model_id,
      text: shorten(r.response_text!.replace(/[#*`>]+/g, " ").replace(/\s+/g, " ").trim(), 220),
    }));
  const headline = lead ? roomHeadline(lead.share) : null;

  return (
    <>
      <div>
        <p className="text-sm text-muted">
          {market && (
            <>
              <Link href={marketPath(market.key)} prefetch={false} className={LINK}>
                {market.name_ko}
              </Link>{" "}
              ·{" "}
            </>
          )}
          {measuredIn(week_start)} ·{" "}
          <GenRankLink to="question" slug={question.slug}>
            GenRank.com 질문 페이지
          </GenRankLink>
        </p>
        <h2 className="mt-1 text-[1.75rem] leading-[1.25] font-black tracking-tight text-balance lg:text-[2.75rem]">
          {unbroken(titleText)}
        </h2>
        <p className="mt-2 text-pretty text-muted lg:text-lg">
          실제 질문: ‘{question.text}’
        </p>
      </div>

      {lead && headline ? (
        <section aria-label="빈자리 요약" className="rounded-[1.75rem] bg-soft px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
          <h3 className="text-xl font-black tracking-tight text-balance lg:text-3xl">
            <Marked>{unbroken(headline.title)}</Marked>
          </h3>
          <p className="mt-2 text-pretty lg:text-lg">{headline.summary}</p>
          <div className="mt-4 grid gap-y-2 sm:grid-cols-[minmax(0,1fr)_18rem] sm:items-center sm:gap-x-8">
            <p className="lg:text-lg">
              1위{" "}
              <strong>
                <Link href={brandPath(lead.slug)} prefetch={false} className={LINK}>
                  {lead.name}
                </Link>
              </strong>{" "}
              <span className="text-muted">
                · 4주 AI 답변의 {Math.round(lead.share * 100)}% (
                <GenRankLink to="brand" slug={lead.slug}>
                  GenRank
                </GenRankLink>
                )
              </span>
            </p>
            <TenChairs share={lead.share} className="h-7 w-full max-w-[18rem]" />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Link
              href={{ pathname: "/item", query: { q: searchName, ...(market && { c: market.key }) } }}
              prefetch={false}
              className="inline-flex min-h-11 items-center rounded-xl bg-button px-5 font-bold text-on-button hover:bg-button-hover"
            >
              이 방향으로 한국·북미·일본 비교하기
            </Link>
            <StarButton
              item={{ name: searchName, ...(market && { market: market.key }) }}
              className="bg-background px-4 font-bold hover:bg-soft-hover"
            >
              즐겨찾기
            </StarButton>
          </div>
        </section>
      ) : (
        <Notice>이 질문에 대해 최근 4주 동안 집계된 추천 브랜드가 아직 없습니다.</Notice>
      )}

      {ranked.length > 0 && (
        <section aria-labelledby="question-brands" className="pt-4">
          <h3 id="question-brands" className="text-xl font-extrabold lg:text-2xl">
            AI가 추천한 브랜드 (4주 비중 순)
          </h3>
          <ol className="mt-2 divide-y divide-line">
            {ranked.slice(0, 10).map((b, i) => (
              <li
                key={b.id}
                className="grid gap-y-2 py-3.5 sm:grid-cols-[minmax(0,1fr)_14rem_auto] sm:items-center sm:gap-x-6"
              >
                <div>
                  <p className="font-bold lg:text-lg">
                    <span className="mr-2 text-muted">{i + 1}</span>
                    <Link href={brandPath(b.slug)} prefetch={false} className={LINK}>
                      {b.name}
                    </Link>
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    AI 답변의 {Math.round(b.share * 100)}% ({b.mentions}/{b.trials}회) ·{" "}
                    <GenRankLink to="brand" slug={b.slug}>
                      GenRank
                    </GenRankLink>
                  </p>
                </div>
                <TenChairs share={b.share} className="h-5 w-full max-w-[14rem]" />
                <Link
                  href={brandPath(b.slug)}
                  prefetch={false}
                  className="inline-flex min-h-11 items-center justify-self-start rounded-xl bg-soft px-3.5 text-sm font-bold hover:bg-soft-hover sm:justify-self-end"
                >
                  브랜드 분석
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {abroad.length > 0 && market && (
        <section aria-labelledby="question-abroad" className="pt-4">
          <h3 id="question-abroad" className="text-xl font-extrabold lg:text-2xl">
            해외 같은 시장 ({market.name_ko})
          </h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {abroad.map((a) => (
              <li key={a.language} className="rounded-2xl bg-soft p-4">
                <p className="font-bold">
                  {PLACES[a.language]} {a.total}곳{" "}
                  <span className="text-sm font-normal text-muted">
                    ·{" "}
                    <GenRankLink to="market" slug={market.key} language={a.language}>
                      GenRank 순위
                    </GenRankLink>
                  </span>
                </p>
                <p lang={a.language} className="mt-1 text-[0.9375rem] text-muted">
                  <Brands list={a.leaders} language={a.language} />
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            <Link href={marketPath(market.key)} prefetch={false} className={`py-2 font-bold ${LINK}`}>
              {market.name_ko} 3개국 시장 비교 보기
            </Link>
          </p>
        </section>
      )}

      {excerpts.length > 0 && (
        <section aria-labelledby="question-answers" className="pt-4">
          <h3 id="question-answers" className="text-xl font-extrabold lg:text-2xl">
            실제 AI 답변 일부
          </h3>
          <ul className="mt-3 space-y-3">
            {excerpts.map((e) => (
              <li key={e.model} className="rounded-2xl border border-line p-4">
                <p className="text-sm font-bold text-muted">{e.model}</p>
                <p className="mt-1 text-[0.9375rem] text-pretty">{e.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function QuestionPage(props: Props) {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Suspense fallback={<Skeleton label="질문별 AI 추천 자료를 불러오는 중입니다" rows={5} />}>
          <QuestionDetail {...props} />
        </Suspense>
      </Message>
    </main>
  );
}

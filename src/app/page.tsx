import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Candidates } from "@/components/candidates";
import { Notice, Skeleton } from "@/components/feedback";
import { Results } from "@/components/results";
import { SearchForm } from "@/components/search-form";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";
import { EXAMPLES, SITE_LINE, SITE_NAME } from "@/lib/site";

type SearchParams = PageProps<"/">["searchParams"];

export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const typed = normalizeIdea((await searchParams).q);
  const idea = typed.length >= MIN_IDEA ? stripRequest(typed) : "";
  const title = idea ? `${idea}: ${SITE_NAME}` : SITE_NAME;
  const description = idea
    ? `'${idea}' 아이템이 이미 있는지, 경쟁사와 비슷한 브랜드는 어디인지 GenRank.com 데이터로 확인하세요.`
    : `${SITE_LINE}. GenRank.com의 AI 추천 데이터로 확인합니다.`;
  const query = idea ? `?${new URLSearchParams({ q: idea })}` : "";
  const image = { url: `/og${query}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: `/${query}` },
    // An idea someone typed is theirs: only our own examples belong in search engines.
    robots: idea && !EXAMPLES.includes(idea) ? { index: false, follow: false } : undefined,
    openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url: `/${query}`, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function Search({ searchParams }: { searchParams: SearchParams }) {
  const { q, c, detail, abroad } = await searchParams;
  const idea = normalizeIdea(q);
  return (
    <>
      <SearchForm idea={idea} />
      <div className="mt-10">
        {idea.length >= MIN_IDEA ? (
          <Suspense
            key={idea}
            fallback={<Skeleton label="이미 있는지 찾는 중입니다" rows={6} />}
          >
            <Results
              idea={stripRequest(idea)}
              original={idea}
              categoryKey={typeof c === "string" ? c : undefined}
              detail={detail === "1"}
              abroad={abroad === "1"}
            />
          </Suspense>
        ) : (
          <>
            {idea && <Notice>두 글자 이상 입력해 주세요.</Notice>}
            <section aria-labelledby="how" className="mb-10">
              <h2 id="how" className="text-xl font-bold">
                이렇게 적으면 경쟁사를 잘 찾습니다
              </h2>
              <p className="mt-3 rounded-lg bg-surface px-4 py-4 text-xl font-semibold">
                <span className="text-muted">특징</span> + <span className="text-accent">무엇</span>
                <span className="mt-1 block text-base font-normal">
                  예: 무선 <span className="font-semibold text-accent">이어폰</span>, 디카페인{" "}
                  <span className="font-semibold text-accent">커피</span>
                </span>
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                <li>
                  <strong>마지막 단어가 가장 중요합니다.</strong> 커피, 이어폰처럼 제품 종류로 끝내세요.
                  이 단어로 경쟁 시장을 정합니다.
                </li>
                <li>
                  <strong>특징은 한두 개만</strong> 적으세요. 많을수록 맞는 경쟁사가 줄어듭니다.
                </li>
                <li>
                  <strong>앱이나 서비스는 하는 일을 적으세요.</strong> &lsquo;영어 앱&rsquo;보다
                  &lsquo;영어 회화를 연습하는 앱&rsquo;이 좋습니다.
                </li>
                <li>
                  <strong>업체나 가게는 대상과 하는 일을 적으세요.</strong> 예: 노트북 수리 업체, 신발
                  세탁 가게
                </li>
                <li>띄어쓰기는 신경 쓰지 않아도 됩니다.</li>
              </ul>
            </section>
            <h2 className="font-semibold">눌러서 바로 찾아보기</h2>
            <ul className="mt-2 divide-y divide-line">
              {EXAMPLES.map((example) => (
                <li key={example}>
                  <Link
                    href={{ pathname: "/", query: { q: example } }}
                    prefetch={false}
                    className="block py-3 text-accent underline-offset-4 hover:underline"
                  >
                    {example}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:py-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        <Link href="/">이거 이미 있나?</Link>
      </h1>
      <p className="mt-3 mb-8 text-lg text-muted">
        창업 아이템을 적으면 이미 있는지, 얼마나 비슷한 것이 있는지, 경쟁사는 누구인지 찾아드립니다.
      </p>
      <Suspense fallback={<SearchForm />}>
        <Search searchParams={searchParams} />
      </Suspense>
      <Candidates />
    </main>
  );
}

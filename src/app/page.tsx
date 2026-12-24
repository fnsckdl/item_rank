import Link from "next/link";
import { Suspense } from "react";
import { Notice, Skeleton } from "@/components/feedback";
import { Results } from "@/components/results";
import { SearchForm } from "@/components/search-form";
import { MIN_IDEA, normalizeIdea } from "@/lib/idea";

const EXAMPLES = [
  "AI로 영어 회화를 연습하는 앱",
  "중고 명품을 거래하는 앱",
  "반려동물 보험을 비교하는 서비스",
];

type SearchParams = PageProps<"/">["searchParams"];

async function Search({ searchParams }: { searchParams: SearchParams }) {
  const { q, c } = await searchParams;
  const idea = normalizeIdea(q);
  return (
    <>
      <SearchForm idea={idea} />
      <div className="mt-10">
        {idea.length >= MIN_IDEA ? (
          <Suspense
            key={idea}
            fallback={<Skeleton label="비슷한 서비스를 찾는 중입니다" rows={6} />}
          >
            <Results idea={idea} categoryKey={typeof c === "string" ? c : undefined} />
          </Suspense>
        ) : (
          <>
            {idea && <Notice>두 글자 이상 입력해 주세요.</Notice>}
            <h2 className="mt-4 font-semibold">이런 아이템으로 시작해 보세요</h2>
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
        창업 아이템을 적으면 비슷한 서비스, 서로 다른 점, 아직 강자가 없는 빈틈을 보여드립니다.
      </p>
      <Suspense fallback={<SearchForm />}>
        <Search searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

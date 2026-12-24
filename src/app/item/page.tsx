import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Examples, Tips } from "@/components/help";
import { Notice } from "@/components/feedback";
import { IdeaForm } from "@/components/idea-form";
import { Results, ResultsPending } from "@/components/results";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";
import { SITE_NAME, titleOf } from "@/lib/site";

type Props = PageProps<"/item">;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const typed = normalizeIdea((await searchParams).q);
  if (typed.length < MIN_IDEA) return { alternates: { canonical: "/" } };
  const idea = stripRequest(typed);
  const query = new URLSearchParams({ q: idea });
  const title = titleOf(idea);
  const description = `${idea}: 한국, 북미, 일본에 이미 있는 브랜드와, 조금 바꾸면 들어갈 수 있는 방향을 GenRank.com 데이터로 확인했습니다.`;
  const image = { url: `/og?${query}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: `/item?${query}` },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      url: `/item?${query}`,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function Item({ searchParams }: Props) {
  const { q, from, c, detail, abroad } = await searchParams;
  const idea = normalizeIdea(q);
  const before = normalizeIdea(from);
  if (idea.length < MIN_IDEA) {
    return (
      <>
        <IdeaForm compact idea={idea} />
        <div className="mt-8 space-y-8">
          <Notice>아이템을 두 글자 이상 적어 주세요.</Notice>
          <Tips />
          <Examples />
        </div>
      </>
    );
  }
  return (
    <>
      <IdeaForm compact idea={idea} />
      {before.length >= MIN_IDEA && before !== idea && (
        <p className="mt-4">
          <span className="text-muted">바꾸기 전: </span>
          <Link
            href={{ pathname: "/item", query: { q: before } }}
            prefetch={false}
            className="py-2 underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {before}
          </Link>
        </p>
      )}
      <Suspense key={idea} fallback={<ResultsPending />}>
        <Results
          idea={stripRequest(idea)}
          original={idea}
          from={before.length >= MIN_IDEA ? before : undefined}
          categoryKey={typeof c === "string" ? c : undefined}
          detail={detail === "1"}
          abroad={abroad === "1"}
        />
      </Suspense>
    </>
  );
}

export default function ItemPage({ searchParams, params }: Props) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-4 pb-16 sm:px-8 sm:pt-8">
      <Suspense
        fallback={
          <>
            <IdeaForm compact />
            <ResultsPending />
          </>
        }
      >
        <Item searchParams={searchParams} params={params} />
      </Suspense>
    </main>
  );
}

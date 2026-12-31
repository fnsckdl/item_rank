import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Tips } from "@/components/help";
import { Browse } from "@/components/browse";
import { Message, Notice, Skeleton } from "@/components/feedback";
import { FieldIdeas } from "@/components/field-ideas";
import { IdeaForm } from "@/components/idea-form";
import { StarButton } from "@/components/keep-button";
import { Results, ResultsPending } from "@/components/results";
import { MIN_IDEA, normalizeIdea, saysNothing, stripRequest } from "@/lib/idea";
import { SITE_NAME, titleOf } from "@/lib/site";

type Props = PageProps<"/item">;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const typed = normalizeIdea((await searchParams).q);
  if (typed.length < MIN_IDEA) return { alternates: { canonical: "/" } };
  const idea = stripRequest(typed);
  const query = new URLSearchParams({ q: idea });
  const title = titleOf(idea);
  const description = `${idea}: 한국, 북미, 일본에 똑같은 것이 이미 있는지, 바꾼다면 어떤 방향이 있는지 GenRank.com 데이터로 확인했습니다.`;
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

/** The search box, with room at its side for the star of what was searched. */
function Search({ idea, star, children }: { idea?: string; star?: ReactNode; children?: ReactNode }) {
  return (
    <div className="bg-sky">
      <div className="page-width pt-1 lg:pt-2">
        <div className="grid grid-cols-[1fr_2.75rem] items-end gap-1 lg:grid-cols-[1fr_7rem] lg:items-center lg:gap-4">
          <IdeaForm compact idea={idea} />
          {star}
        </div>
        {children}
      </div>
    </div>
  );
}

async function Item({ searchParams }: Props) {
  const { q, from, c, detail, abroad } = await searchParams;
  const idea = normalizeIdea(q);
  const before = normalizeIdea(from);
  if (idea.length < MIN_IDEA) {
    return (
      <>
        <Search idea={idea} />
        <Message>
          <Notice>아이템을 두 글자 이상 적어 주세요.</Notice>
          <Tips />
        </Message>
      </>
    );
  }
  const name = stripRequest(idea);
  if (saysNothing(name)) {
    return (
      <>
        <Search idea={idea} />
        <Message>
          <Suspense fallback={<Skeleton label="분야를 불러오는 중입니다" rows={6} />}>
            <FieldIdeas />
            <div className="pt-6">
              <Browse />
            </div>
          </Suspense>
        </Message>
      </>
    );
  }
  const market = typeof c === "string" ? c : undefined;
  return (
    <>
      <Search
        idea={idea}
        star={
          <StarButton item={{ name, market }} className="mb-1.5 lg:mb-0">
            <span className="hidden font-bold lg:inline">즐겨찾기</span>
          </StarButton>
        }
      >
        {before.length >= MIN_IDEA && before !== idea && (
          <p className="pt-3 text-[0.9375rem] lg:text-base">
            <span className="text-muted">바꾸기 전 </span>
            <Link
              href={{ pathname: "/item", query: { q: before } }}
              prefetch={false}
              className="py-2 font-bold underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
            >
              {before}
            </Link>
          </p>
        )}
      </Search>
      <Suspense key={idea} fallback={<ResultsPending />}>
        <Results
          idea={name}
          original={idea}
          from={before.length >= MIN_IDEA ? before : undefined}
          categoryKey={market}
          detail={detail === "1"}
          abroad={abroad === "1"}
        />
      </Suspense>
    </>
  );
}

export default function ItemPage({ searchParams, params }: Props) {
  return (
    <main className="flex-1 pb-14">
      <Suspense
        fallback={
          <>
            {/* A space, so no "type here" flashes up for the moment before the idea is known. */}
            <Search idea=" " />
            <ResultsPending />
          </>
        }
      >
        <Item searchParams={searchParams} params={params} />
      </Suspense>
    </main>
  );
}

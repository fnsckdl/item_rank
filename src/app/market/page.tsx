import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { Browse } from "@/components/browse";
import { Message, Skeleton } from "@/components/feedback";
import { FieldIdeas } from "@/components/field-ideas";
import { AbroadOnly, ONLY_ABROAD_NOTE, ONLY_ABROAD_TITLE } from "@/components/findings";
import { IdeaForm } from "@/components/idea-form";
import { INTEREST_FIELDS, type FieldId } from "@/lib/field";
import { onlyAbroad } from "@/lib/findings";
import { SITE_NAME } from "@/lib/site";

const title = "분야별 창업 시장, 한국과 해외 브랜드 비교";
const description =
  "분야마다 한국, 북미, 일본에서 AI가 가장 많이 추천하는 브랜드와, 해외에만 자료가 있는 시장을 GenRank.com 데이터로 보여드립니다.";
const image = { url: "/og", width: 1200, height: 630, alt: SITE_NAME };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/market" },
  openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url: "/market", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

type Props = PageProps<"/market">;

async function Markets({ searchParams }: Props) {
  await connection();
  const { field } = await searchParams;
  const initialField =
    typeof field === "string" && INTEREST_FIELDS.some((f) => f.id === field) ? (field as FieldId) : undefined;
  const markets = await onlyAbroad();
  return (
    <>
      <FieldIdeas initialField={initialField} />
      {markets.length > 0 && (
        <section aria-labelledby="only-abroad" className="pt-6 pb-6">
          <h2 id="only-abroad" className="text-2xl leading-snug font-black tracking-tight text-balance lg:text-4xl">
            {ONLY_ABROAD_TITLE}
          </h2>
          <AbroadOnly markets={markets} />
          <p className="mt-2 text-sm text-pretty text-muted">{ONLY_ABROAD_NOTE}</p>
        </section>
      )}
      <div className="pt-4">
        <Browse pages />
      </div>
    </>
  );
}

export default function MarketsPage(props: Props) {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Suspense fallback={<Skeleton label="분야를 불러오는 중입니다" rows={6} />}>
          <Markets {...props} />
        </Suspense>
      </Message>
    </main>
  );
}

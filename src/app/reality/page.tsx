import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { Message, Skeleton } from "@/components/feedback";
import { IdeaForm } from "@/components/idea-form";
import { RealitySpotlight } from "@/components/reality-spotlight";
import { REALITY_CATEGORIES } from "@/lib/ftc";
import { SITE_NAME } from "@/lib/site";

type Props = PageProps<"/reality">;

const title = "AI 추천 순위 vs 공정위 2025 공식 장부 비교";
const description =
  "스터디카페, 카페·베이커리, 외식 프랜차이즈, 미용실, 세탁 서비스에서 AI가 추천한 상위 브랜드의 실제 가맹점 수·평균 연매출·폐점률을 공정거래위원회 2025년 정보공개서와 대조했습니다.";
const image = { url: `/og?${new URLSearchParams({ q: "AI 추천 vs 공정위 장부" })}`, width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/reality" },
  openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url: "/reality", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

async function RealityContent({ searchParams }: Props) {
  await connection();
  const { c } = await searchParams;
  const initialKey = typeof c === "string" && REALITY_CATEGORIES.some((x) => x.key === c) ? c : undefined;
  return (
    <>
      <RealitySpotlight initialKey={initialKey} />
      <p className="pt-4">
        <Link
          href="/market"
          className="inline-flex min-h-11 items-center rounded-xl bg-soft px-4 font-bold hover:bg-soft-hover"
        >
          관심 분야별 추천 방향과 전체 시장 보기
        </Link>
      </p>
    </>
  );
}

export default function RealityPage(props: Props) {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Suspense fallback={<Skeleton label="AI 추천과 공정위 공식 장부를 대조하는 중입니다" rows={6} />}>
          <RealityContent {...props} />
        </Suspense>
      </Message>
    </main>
  );
}

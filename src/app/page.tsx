import type { Metadata } from "next";
import { Suspense } from "react";
import { Candidates } from "@/components/candidates";
import { Examples, Tips } from "@/components/help";
import { IdeaForm } from "@/components/idea-form";
import { Sample, SamplePending } from "@/components/sample";
import { SITE_LINE, SITE_NAME } from "@/lib/site";

const description = `${SITE_LINE}. GenRank.com의 AI 추천 데이터로 확인합니다.`;
const image = { url: "/og", width: 1200, height: 630, alt: SITE_NAME };

export const metadata: Metadata = {
  title: SITE_NAME,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE_NAME,
    url: "/",
    title: SITE_NAME,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description, images: [image] },
};

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 grid-rows-[auto_1fr] content-start items-start gap-x-16 gap-y-12 px-5 pt-6 pb-16 sm:px-8 sm:pt-12 lg:grid-cols-[1fr_26rem]">
      <div className="min-w-0">
        <IdeaForm />
        <p className="mt-6 text-lg text-balance sm:mt-8 sm:text-xl">{SITE_LINE}.</p>
        <div className="mt-3">
          <Tips />
        </div>
        <Candidates />
      </div>
      <div className="min-w-0 empty:hidden lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Suspense fallback={<SamplePending />}>
          <Sample />
        </Suspense>
      </div>
      <Examples />
    </main>
  );
}

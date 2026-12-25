import type { Metadata } from "next";
import { Tips } from "@/components/help";
import { IdeaForm } from "@/components/idea-form";
import { KeptList } from "@/components/kept-list";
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
    <main
      suppressHydrationWarning // KeptList marks it before React starts
      className="group/home mx-auto w-full max-w-6xl flex-1 px-5 pt-[8vh] pb-16 sm:px-8 sm:pt-[12vh]"
    >
      <IdeaForm />
      <KeptList />
      <div className="mt-6 group-data-wait/home:invisible sm:mt-8">
        <p className="mb-3 text-lg text-balance sm:text-xl">{SITE_LINE}.</p>
        <Tips />
      </div>
    </main>
  );
}

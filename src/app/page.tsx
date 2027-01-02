import type { Metadata } from "next";
import { FieldIdeas } from "@/components/field-ideas";
import { Findings } from "@/components/findings";
import { Tips } from "@/components/help";
import { IdeaForm } from "@/components/idea-form";
import { KeptList } from "@/components/kept-list";
import { RealitySpotlight } from "@/components/reality-spotlight";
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
    <main className="flex-1">
      <div className="bg-sky">
        <div className="page-width pt-[clamp(2.5rem,7vh,4.5rem)] pb-14 lg:pt-[clamp(3rem,8vh,6rem)] lg:pb-9">
          <IdeaForm />
        </div>
      </div>
      <div className="relative -mt-7 rounded-t-[1.75rem] bg-background lg:mt-0 lg:rounded-none">
        <div
          suppressHydrationWarning // KeptList marks it before React starts
          className="group/below page-width pt-6 pb-12 lg:pt-8"
        >
          <KeptList />
          <div className="group-data-wait/below:invisible">
            <RealitySpotlight showAllLink />
            <div className="mt-10 lg:mt-16">
              <FieldIdeas />
            </div>
            <div className="mt-10 lg:mt-16">
              <Findings />
            </div>
            <div className="mt-10 lg:mt-16">
              <p className="mb-2 text-pretty text-muted lg:text-lg">{SITE_LINE}.</p>
              <Tips />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

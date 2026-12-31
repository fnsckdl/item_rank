import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { Suspense } from "react";
import { Guide } from "@/components/guide";
import { Install } from "@/components/install";
import { TopBar } from "@/components/top-bar";
import { APP_NAME, SITE_LINE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const notoKr = Noto_Sans_KR({
  variable: "--font-noto-kr",
  preload: false, // the Korean glyphs come in many small files, loaded as needed
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_LINE,
  applicationName: APP_NAME,
  appleWebApp: { title: APP_NAME },
};

// The bar around the installed app takes the color of the sky at the top of every page.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#bce2f7" },
    { media: "(prefers-color-scheme: dark)", color: "#17344f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* The address of a market is only known once it is asked for. */}
        <Suspense fallback={<div className="min-h-12 bg-sky lg:min-h-16" />}>
          <TopBar name={SITE_NAME} />
        </Suspense>
        {children}
        <footer className="page-width flex min-h-14 items-start justify-between gap-6 pb-2 text-sm text-muted">
          <p className="shrink-0 py-3">
            출처:{" "}
            <a
              href="https://www.genrank.com/ko-kr"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-4 hover:text-foreground"
            >
              GenRank.com
            </a>
          </p>
          <div className="flex gap-x-5">
            <Guide />
            <Install />
          </div>
        </footer>
      </body>
    </html>
  );
}

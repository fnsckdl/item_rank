import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import Link from "next/link";
import { KeptLink } from "@/components/keep-button";
import { Mark } from "@/components/mark";
import { SITE_LINE, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const plexKr = IBM_Plex_Sans_KR({
  variable: "--font-plex-kr",
  weight: ["400", "600", "700"],
  preload: false, // the Korean glyphs come in many small files, loaded as needed
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_LINE,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${plexKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex min-h-14 w-full max-w-6xl items-center justify-between px-5 pt-2 sm:px-8">
          <Link href="/" className="flex gap-1.5 py-2">
            <Mark fill={1} className="size-5" />
            <Mark fill={0.5} className="size-5" />
            <Mark fill={0} className="size-5" />
            <span className="sr-only">{SITE_NAME} 첫 화면</span>
          </Link>
          <KeptLink />
        </header>
        {children}
        <footer className="px-6 py-4 text-center text-sm text-muted">
          Source:{" "}
          <a
            href="https://www.genrank.com/ko-kr"
            target="_blank"
            rel="noopener"
            className="underline underline-offset-4 hover:text-accent"
          >
            GenRank.com
          </a>
        </footer>
      </body>
    </html>
  );
}

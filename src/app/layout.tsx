import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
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

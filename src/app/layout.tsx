import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import "./globals.css";

const plexKr = IBM_Plex_Sans_KR({
  variable: "--font-plex-kr",
  weight: ["400", "600", "700"],
  preload: false, // the Korean glyphs come in many small files, loaded as needed
});

export const metadata: Metadata = {
  title: "이거 이미 있나?",
  description: "창업 아이템과 비슷한 서비스를 AI 추천 데이터로 찾아보는 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${plexKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="px-6 py-4 text-center text-sm text-muted">Source: GenRank.com</footer>
      </body>
    </html>
  );
}

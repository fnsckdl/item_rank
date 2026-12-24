import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";

const font = readFile(join(process.cwd(), "assets/IBMPlexSansKR-Bold.ttf"));
const LONGEST = 40;

/** The picture shown when a page is shared. It asks GenRank nothing, so it costs no calls. */
export async function GET(request: Request) {
  const typed = stripRequest(normalizeIdea(new URL(request.url).searchParams.get("q") ?? ""))
    // Only what the font can draw: for anything else ImageResponse would fetch a font.
    .replace(/[^\p{Script=Hangul}\x20-\x7e]/gu, "")
    .trim();
  const idea = typed.length >= MIN_IDEA ? typed : "";
  const shown = idea.length > LONGEST ? `${idea.slice(0, LONGEST)}...` : idea;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#00695a",
          color: "#ffffff",
          fontFamily: "Plex",
          wordBreak: "keep-all",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.3 }}>
          <div>내 창업 아이템</div>
          <div
            style={{
              display: "flex",
              alignSelf: "stretch",
              borderBottom: "6px solid #ffffff",
              fontSize: shown.length > 22 ? 58 : shown.length > 14 ? 76 : 104,
              minHeight: 140,
              alignItems: "flex-end",
              color: "#ffe066",
            }}
          >
            {shown}
          </div>
          <div style={{ marginTop: 12 }}>이미 있나?</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <div>한국, 북미, 일본에서 찾아드립니다</div>
          <div style={{ color: "#a9ecdf" }}>Source: GenRank.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Plex", data: await font, weight: 700 }],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=2592000" },
    },
  );
}

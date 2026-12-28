import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { Chair } from "@/components/chair";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";

const font = readFile(join(process.cwd(), "assets/NotoSansKR-Black.ttf"));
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
          padding: "76px 64px 44px",
          background: "#bce2f7",
          color: "#12304e",
          fontFamily: "Noto",
          fontSize: 92,
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          wordBreak: "keep-all",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>내 창업 아이템</div>
          <div
            style={{
              display: "flex",
              position: "relative",
              alignItems: "center",
              minHeight: 156,
              margin: "20px 0",
              padding: "18px 44px 22px",
              borderRadius: 40,
              background: "#ffffff",
              fontSize: !shown || shown.length > 22 ? 52 : shown.length > 13 ? 64 : 88,
              color: shown ? "#12304e" : "#6b849b",
            }}
          >
            {shown || "아이템을 입력하세요"}
            <div style={{ display: "flex", position: "absolute", right: 56, top: -184 }}>
              <Chair seating="free" width={151} height={187} />
            </div>
          </div>
          <div>빈자리 있나?</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, letterSpacing: 0 }}>
          <div>한국, 북미, 일본에서 찾아드립니다</div>
          <div>Source: GenRank.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Noto", data: await font, weight: 900 }],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=2592000" },
    },
  );
}

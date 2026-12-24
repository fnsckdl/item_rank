import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";
import { SITE_LINE, SITE_NAME } from "@/lib/site";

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
        <div style={{ display: "flex", flexDirection: "column" }}>
          {shown && (
            <div style={{ fontSize: shown.length > 20 ? 64 : 84, lineHeight: 1.25, color: "#a9ecdf" }}>
              {shown}
            </div>
          )}
          <div style={{ fontSize: shown ? 104 : 136, lineHeight: 1.25, marginTop: shown ? 12 : 60 }}>
            {SITE_NAME}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 34, lineHeight: 1.5 }}>
          <div>{SITE_LINE}</div>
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

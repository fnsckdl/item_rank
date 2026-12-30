import type { NextRequest } from "next/server";
import { GenRankError } from "@/lib/genrank";
import { MIN_IDEA, normalizeIdea, stripRequest } from "@/lib/idea";
import { errorMessage, weekOf } from "@/lib/search";
import { mayLook, visitorOf } from "@/lib/visits";

/** Where one kept idea stands, and what the latest week changed for it. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const idea = normalizeIdea(searchParams.get("q") ?? undefined);
  if (idea.length < MIN_IDEA) {
    return Response.json({ error: "아이템을 두 글자 이상 적어 주세요." }, { status: 400 });
  }
  const visitor = visitorOf(request.headers);
  if (visitor && !mayLook(visitor, stripRequest(idea))) {
    return Response.json({ error: "한 시간 동안 아이템을 많이 찾으셨습니다. 잠시 뒤에 다시 열어 주세요." }, { status: 429 });
  }
  try {
    const weekly = await weekOf(stripRequest(idea), searchParams.get("c") ?? undefined);
    return Response.json(weekly, { headers: { "Cache-Control": "private, max-age=3600" } });
  } catch (error) {
    console.error("Weekly comparison failed:", error);
    const limited = error instanceof GenRankError && error.code === "RATE_LIMITED";
    return Response.json(
      { error: errorMessage(error, "열어"), retryAfter: limited ? (error.retryAfterSeconds ?? 60) : null },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

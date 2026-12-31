import type { NextRequest } from "next/server";
import { calendarFile, googleCalendar } from "@/lib/calendar";
import { MIN_IDEA, normalizeIdea } from "@/lib/idea";
import { SITE_URL } from "@/lib/site";

/** A weekly reminder to look at an idea again. Asks nothing of GenRank. */
export function GET({ nextUrl: { searchParams } }: NextRequest) {
  const idea = normalizeIdea(searchParams.get("q") ?? undefined);
  if (idea.length < MIN_IDEA) {
    return Response.json({ error: "아이템을 두 글자 이상 적어 주세요." }, { status: 400 });
  }
  const market = searchParams.get("c");
  const page = `${SITE_URL}/item?${new URLSearchParams({ q: idea, ...(market && { c: market }) })}`;
  const now = new Date();
  if (searchParams.get("to") === "google") {
    return new Response(null, { status: 302, headers: { Location: googleCalendar(idea, page, now) } });
  }
  return new Response(calendarFile(idea, page, now), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="idea-gap.ics"',
      "Cache-Control": "no-store",
    },
  });
}

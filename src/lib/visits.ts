// One visitor must not use up the day's calls for all. Kept in memory, so each server counts for
// itself: enough against somebody who searches without end, no exact account.

const HOUR_MS = 60 * 60 * 1000;
export const IDEAS_AN_HOUR = 60;
const VISITORS = 5000;

const visits = new Map<string, Map<string, number>>();

/** Whether a visitor may look for one more idea. The same idea again costs nothing: it is stored. */
export function mayLook(visitor: string, idea: string, now = Date.now()): boolean {
  const ideas = visits.get(visitor) ?? new Map<string, number>();
  for (const [name, at] of ideas) if (now - at > HOUR_MS) ideas.delete(name);
  if (!ideas.has(idea)) {
    if (ideas.size >= IDEAS_AN_HOUR) return false;
    ideas.set(idea, now);
  }
  // Put last again, so the first in line is who has been away the longest.
  visits.delete(visitor);
  visits.set(visitor, ideas);
  if (visits.size > VISITORS) visits.delete(visits.keys().next().value!);
  return true;
}

/** The address the host saw. Null on one's own computer, where nothing is counted. */
export function visitorOf(headers: Pick<Headers, "get">): string | null {
  const address = headers.get("x-forwarded-for")?.split(",")[0].trim();
  return address && !/^(::1|(::ffff:)?127\..*)$/.test(address) ? address : null;
}

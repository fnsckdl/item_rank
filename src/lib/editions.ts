export interface Run {
  week_start: string;
  status: string;
  scope?: string;
}

const KST_MS = 9 * 60 * 60 * 1000;

/** GenRank allows a tenth of the calls on a Sunday, Korean time. */
export function isSundayInKorea(now: Date): boolean {
  return new Date(now.getTime() + KST_MS).getUTCDay() === 0;
}

/**
 * The editions to read, newest first. A new Korean edition comes out on a Sunday, when the
 * key allows only a tenth of its calls, so it is taken up from Monday on.
 */
export function editionsToRead(runs: Run[], now: Date): string[] {
  const today = new Date(now.getTime() + KST_MS).toISOString().slice(0, 10);
  const done = runs
    .filter((r) => r.status === "completed" && (r.scope ?? "national") === "national")
    .map((r) => r.week_start);
  const known = [...new Set(done)].sort().reverse();
  const settled = known.filter((week) => week < today);
  return (settled.length > 0 ? settled : known).slice(0, 2);
}

const EDITIONS = { ko: "ko-kr", en: "en-us", ja: "ja-jp" } as const;
const PAGES = { brand: "e", market: "c", question: "q" } as const;

/** The GenRank.com page a figure comes from. */
export function genrankPage(
  kind: keyof typeof PAGES,
  slug: string,
  language: keyof typeof EDITIONS = "ko",
): string {
  return `https://www.genrank.com/${EDITIONS[language]}/${PAGES[kind]}/${encodeURIComponent(slug)}`;
}

/** "12월 20일 주": the edition of the week that starts on this Sunday. */
export function weekName(date: string): string {
  const [, month, day] = date.split("-").map(Number);
  return month && day ? `${month}월 ${day}일 주` : "이번 주";
}

/** When the edition after this one is read: it is measured on the next Sunday. */
export function mondayAfter(week: string): string {
  const [, month, day] = new Date(Date.parse(week) + 8 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10)
    .split("-")
    .map(Number);
  return `${month}월 ${day}일 월요일`;
}

/** "2026-12-20" as people read it. The Korean index is measured weekly, the others monthly. */
export function measuredIn(date: string | null, language: keyof typeof EDITIONS = "ko"): string {
  if (!date) return "측정한 날 표시 없음";
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return language === "ko" ? `${year}년 ${month}월 ${day}일 주 측정` : `${year}년 ${month}월 측정`;
}

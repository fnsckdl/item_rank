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

/** "2026-12-20" as people read it. The Korean index is measured weekly, the others monthly. */
export function measuredIn(date: string, language: keyof typeof EDITIONS = "ko"): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return language === "ko" ? `${year}년 ${month}월 ${day}일 주 측정` : `${year}년 ${month}월 측정`;
}

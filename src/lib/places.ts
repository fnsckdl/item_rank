export const PLACES = { ko: "한국", en: "북미", ja: "일본" } as const;
export type PlaceKey = keyof typeof PLACES;

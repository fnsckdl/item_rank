export const SITE_NAME = "내 창업 아이템, 이미 있나?";
/** Under the icon of the installed app, where a phone shows only a few letters. */
export const APP_NAME = "창업 아이템";
export const SITE_LINE = "시작하기 전에 한국, 북미, 일본에 이미 있는지 찾아보고, 겹치면 조금 바꿔 보세요";

/** The page of one idea, named like the site: '디카페인 커피' 창업 아이템, 이미 있나? */
export const titleOf = (idea: string) => `'${idea}' 창업 아이템, 이미 있나?`;

// SITE_URL for a domain of your own; Vercel names its address by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL =
  process.env.SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

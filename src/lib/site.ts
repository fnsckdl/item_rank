export const SITE_NAME = "내 창업 아이템, 이미 있나?";
export const SITE_LINE = "시작하기 전에 한국, 북미, 일본에 이미 있는지 찾아보고, 겹치면 조금 바꿔 보세요";

/** The page of one idea, named like the site: '디카페인 커피' 창업 아이템, 이미 있나? */
export const titleOf = (idea: string) => `'${idea}' 창업 아이템, 이미 있나?`;

// SITE_URL for a domain of your own; Vercel names its address by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL =
  process.env.SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

/**
 * Answered on the first page, to show what comes out before anyone types. Korea and Japan have
 * it and North America hardly does, so the places differ, and one brand leads by far as it is.
 */
export const SAMPLE = "드립백 커피";

export const EXAMPLES = [
  "무선 이어폰",
  "강아지똥으로 만드는 커피",
  "AI로 영어 회화를 연습하는 앱",
  "중고 명품을 거래하는 앱",
  "반려동물 보험을 비교하는 서비스",
];

export const SITE_NAME = "이거 이미 있나?";
export const SITE_LINE = "떠오른 창업 아이템, 이미 있는지 경쟁사까지 찾아드립니다";

// SITE_URL for a domain of your own; Vercel names its address by itself.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL =
  process.env.SITE_URL || (vercel ? `https://${vercel}` : "http://localhost:3000");

export const EXAMPLES = [
  "무선 이어폰",
  "강아지똥으로 만드는 커피",
  "AI로 영어 회화를 연습하는 앱",
  "중고 명품을 거래하는 앱",
  "반려동물 보험을 비교하는 서비스",
];

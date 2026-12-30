import { translate } from "./abroad.ts";
import { isApp, type Understanding } from "./idea.ts";
import { isShop } from "./market.ts";

export interface Shop {
  place: "ko" | "en" | "ja";
  name: string;
  /** What is looked for there, in the words of the place. */
  words: string;
  url: string;
}

/**
 * Where to see with one's own eyes whether something is there: GenRank knows the brands AI talks
 * about, not every product, shop or app. A place abroad is left out when a word has no translation.
 */
export function shopsFor(idea: string, { keywords, core, isJob }: Understanding, market = ""): Shop[] {
  if (!core) return [];
  const q = encodeURIComponent;
  if (isApp(idea) || market.startsWith("software-")) {
    return [{ place: "ko", name: "Google Play", words: idea, url: `https://play.google.com/store/search?q=${q(idea)}&c=apps` }];
  }
  const visited = isJob || isShop(idea) || /^(services|places)-/.test(market);
  const map: Shop = { place: "ko", name: "네이버 지도", words: idea, url: `https://map.naver.com/p/search/${q(idea)}` };
  // 쫀득쿠키 is sold by cafes and online alike.
  if (visited && !/^places-(cafes|dining)/.test(market)) return [map];
  const abroad = (language: "en" | "ja") => {
    const words = keywords.map((word) => translate(word, language)?.[0]);
    return words.every((w) => w !== undefined) ? words.join(" ") : null;
  };
  const [en, ja] = [abroad("en"), abroad("ja")];
  return [
    ...(visited ? [map] : []),
    { place: "ko", name: "네이버 쇼핑", words: idea, url: `https://search.shopping.naver.com/search/all?query=${q(idea)}` },
    ...(en ? [{ place: "en" as const, name: "Amazon", words: en, url: `https://www.amazon.com/s?k=${q(en)}` }] : []),
    ...(ja ? [{ place: "ja" as const, name: "楽天市場", words: ja, url: `https://search.rakuten.co.jp/search/mall/${q(ja)}/` }] : []),
  ];
}

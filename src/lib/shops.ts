import { translate } from "./abroad.ts";
import type { Understanding } from "./idea.ts";

export interface Shop {
  place: "ko" | "en" | "ja";
  name: string;
  /** What is looked for there, in the words of the place. */
  words: string;
  url: string;
}

/**
 * Where to see with one's own eyes whether a thing is sold: GenRank knows the brands AI talks
 * about, not every product. A place is left out when a word has no translation for it.
 */
export function shopsFor(idea: string, { keywords, core, isJob, isProduct }: Understanding): Shop[] {
  if (!core || isJob || !isProduct) return [];
  const abroad = (language: "en" | "ja") => {
    const words = keywords.map((word) => translate(word, language)?.[0]);
    return words.every((w) => w !== undefined) ? words.join(" ") : null;
  };
  const [en, ja] = [abroad("en"), abroad("ja")];
  const q = encodeURIComponent;
  return [
    { place: "ko", name: "네이버 쇼핑", words: idea, url: `https://search.shopping.naver.com/search/all?query=${q(idea)}` },
    ...(en ? [{ place: "en" as const, name: "Amazon", words: en, url: `https://www.amazon.com/s?k=${q(en)}` }] : []),
    ...(ja ? [{ place: "ja" as const, name: "楽天市場", words: ja, url: `https://search.rakuten.co.jp/search/mall/${q(ja)}/` }] : []),
  ];
}

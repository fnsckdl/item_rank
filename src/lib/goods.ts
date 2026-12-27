import apps from "./words/apps.ts";
import beauty from "./words/beauty.ts";
import family from "./words/family.ts";
import food from "./words/food.ts";
import gear from "./words/gear.ts";
import home from "./words/home.ts";
import services from "./words/services.ts";
import wear from "./words/wear.ts";

// GenRank finds a market by its name or by the words of its questions. Most everyday things
// stand in neither (빨대 is sold in 식기 및 드링크웨어), so where they belong is listed in words/.
// Being listed only says where to look. Whether a brand sells the thing is still read from answers.

export interface Good {
  /** Keys of the GenRank markets it is sold or done in. */
  markets: string[];
  /** What it is called in the North American and Japanese answers. */
  en: string[];
  ja: string[];
}

function parse(...lists: string[]): Map<string, Good> {
  const goods = new Map<string, Good>();
  let market = "";
  for (const line of lists.join("\n").split("\n")) {
    if (line.startsWith("# ")) market = line.slice(2);
    else {
      for (const entry of line.split("; ")) {
        const [word, en, ja] = entry.split("=");
        if (!ja) continue;
        const good = goods.get(word) ?? { markets: [], en: en.split(","), ja: ja.split(",") };
        good.markets.push(market);
        goods.set(word, good);
      }
    }
  }
  return goods;
}

/** Things people buy, the shops that sell them and work done for others. */
export const GOODS = parse(home, wear, beauty, gear, family, food, services);

/** What an app is for. Its rivals are other apps, not those who sell the thing itself. */
export const APPS = parse(apps);

// 배 is a pear, a ship and a belly, so of the words with one letter only the plain ones count alone.
const PLAIN = new Set("컵칼옷빗약폰펜펫껌죽밥잼꿀술물쌀귤콩햄떡쑥팥닭빵꽃춤집땅책방차");

/** A listed thing of one letter that means one thing by itself: 꽃, 술, 책. */
export const isShortThing = (word: string) => word.length === 1 && PLAIN.has(word) && GOODS.has(word);

/** Something to eat or drink, or a place that serves it. */
export const isFood = ({ markets }: Good) =>
  markets.some((m) => /^(products-food|places-(cafes|dining)|services-(food|restaurant-brands))/.test(m));

const nameOf = ({ markets, en, ja }: Good) => [markets[0], en[0], ja[0]].join("|");
const alike = new Map<string, string[]>();
for (const [word, good] of GOODS) alike.set(nameOf(good), [...(alike.get(nameOf(good)) ?? []), word]);

/** Other words for the same thing: 휴대폰 and 스마트폰 for 핸드폰, sold in one place and called the same abroad. */
export function sameAs(word: string): string[] {
  const good = GOODS.get(word);
  return good ? alike.get(nameOf(good))!.filter((other) => !word.includes(other)) : [];
}

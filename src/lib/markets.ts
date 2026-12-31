import "server-only";
import { cache } from "react";
import { getCategories, type Category } from "./genrank";
import { isMarket } from "./market";
import { PLACES, type PlaceKey } from "./places";

const KEYS = Object.keys(PLACES) as PlaceKey[];

/** Markets something can be sold in; GenRank also ranks people, places and ideas. */
const isBusiness = (c: Category) =>
  /^(services|products|software)-/.test(c.key) && c.level > 1 && isMarket(c);

/** The markets with a page of their own: those GenRank has brands of in any of the three places. */
export const marketsWithPage = cache(async (): Promise<Category[]> => {
  const [ko, ...abroad] = await Promise.all(KEYS.map((key) => getCategories(key)));
  const known = new Set(
    [ko, ...abroad].flatMap(({ categories }) => categories.filter((c) => c.brands > 0).map((c) => c.key)),
  );
  return ko.categories.filter((c) => isBusiness(c) && known.has(c.key));
});

/** One market in the three places. It takes no call of its own, however many pages a crawler opens. */
export const marketPage = cache(async (key: string) => {
  const markets = await marketsWithPage();
  const market = markets.find((c) => c.key === key);
  if (!market) return null;
  const places = await Promise.all(
    KEYS.map(async (place) => {
      const here = (await getCategories(place)).categories.find((c) => c.key === key);
      return { place, brands: here?.brands ?? 0, leaders: here?.brands ? here.leaders : [] };
    }),
  );
  const [first, ...others] = places.map((p) => p.leaders);
  return {
    market,
    places,
    /** Leading in all three places at once. */
    everywhere: first.filter((l) => others.every((list) => list.some((o) => o.id === l.id))),
    parent: markets.find((c) => c.key === market.parent_key) ?? null,
    near: markets.filter((c) => c.parent_key === market.parent_key && c.level === market.level && c.key !== key),
  };
});

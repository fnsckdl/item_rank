import assert from "node:assert/strict";
import { test } from "node:test";
import { advise } from "./advice.ts";
import type { Variant } from "./variants.ts";

const variant = (question: string, name: string, changed: string[], share: number, interest: number | null = null): Variant => ({
  name, changed, question, slug: name, interest,
  lead: { name: "1위", slug: "first", mentions: share * 100, trials: 100, share },
  openness: share < 0.35 ? "open" : share < 0.6 ? "contested" : "held",
});
const base = { idea: "꽃 배달 서비스", verdict: "exists" as const, silent: false, near: null, asIs: null, variants: [], abroad: [] };
const BOUQUET = variant("웨딩 부케 잘 만드는 꽃집 추천해 줘", "웨딩 부케 꽃집", ["웨딩", "부케", "꽃집"], 0.21);
const WREATH = variant("화환 배달 빠르게 잘하는 업체 추천해 줘", "화환 배달 업체", ["화환"], 0.8);
const ours = { language: "en" as const, verdict: "exists" as const, brands: [{ name: "Ours" }], directions: [] };

test("recommends the direction with the most room, against one that is taken", () => {
  const [first, second] = advise({ ...base, variants: [WREATH, BOUQUET] });
  assert.equal(first.title, "웨딩 부케 잘 만드는 꽃집");
  assert.deepEqual([first.lead?.share, first.against?.share], [21, 80]);
  assert.equal(second, undefined);
});

test("starts narrow with an idea that is only abroad, and stays with one open at home", () => {
  const near = { name: "가", fit: 50 };
  const only = { ...base, verdict: "similar" as const, near, abroad: [ours] };
  const [narrow] = advise({ ...only, variants: [BOUQUET] });
  assert.deepEqual([narrow.kind, narrow.abroad[0].brand.name], ["variant", "Ours"]);
  const [bring] = advise(only);
  assert.deepEqual([bring.kind, bring.abroad[0].brand.name, bring.near?.name], ["asIs", "Ours", "가"]);
  const asIs = (share: number) => variant("꽃 배달 추천해 줘", "꽃 배달 서비스", [], share);
  assert.equal(advise({ ...base, asIs: asIs(0.2) })[0].kind, "asIs");
  assert.deepEqual(advise({ ...base, asIs: asIs(0.5) }), []);
});

test("recommends nothing when no direction leads anywhere new", () => {
  const cheap = variant("비용 합리적인 꽃집 업체 추천해 줘", "비용 합리적인 꽃집", ["비용 합리적인"], 0.2);
  const unnamed = variant("화환 잘하는 곳 추천해 줘", "화환 꽃집", ["화환"], 0.2);
  assert.deepEqual(advise({ ...base, variants: [WREATH, cheap, unnamed] }), []);
  assert.deepEqual(advise({ ...base, verdict: "none", silent: true, abroad: [ours] }), []);
});

test("adds what is asked only abroad", () => {
  const directions = [{ name: "꽃 구독", word: "구독", question: "What are the best flower subscriptions?", slug: "s" }];
  const advice = advise({ ...base, variants: [BOUQUET, WREATH], abroad: [{ ...ours, directions }] });
  assert.deepEqual(advice.map((a) => a.kind), ["variant", "abroad"]);
});

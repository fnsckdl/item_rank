import assert from "node:assert/strict";
import test from "node:test";
import { translate } from "./abroad.ts";
import { BRANDS, goesBy } from "./brands.ts";
import { understand } from "./idea.ts";
import { scoreBrands, splitBrands } from "./score.ts";

test("a name is not translated by its parts", () => {
  assert.deepEqual(translate("아이폰", "en"), ["iPhone"]); // no kids phone
  assert.deepEqual(translate("당근마켓", "en"), ["Karrot"]);
});

test("every name has a market, a name abroad and is read whole", () => {
  for (const [name, { markets, en, ja }] of BRANDS) {
    assert.ok([...markets, ...en, ...ja].every((t) => t && t === t.trim()), name);
    assert.deepEqual(understand(name).keywords, [name]);
  }
});

test("a name is found in any spelling, but not inside another", () => {
  assert.ok(goesBy("Apple iPhone 18 Pro", "아이폰"));
  assert.ok(goesBy("애플 아이폰17e", "아이폰"));
  assert.ok(goesBy("NewBalance 530", "뉴발란스"));
  assert.ok(!goesBy("Tuber", "우버"));
});

test("what is only compared with a named thing is not that thing", () => {
  const phones = { key: "products-electronics-phones", name_ko: "스마트폰 및 태블릿", name_en: "", name_ja: "", level: 2 };
  const told = (name: string, text: string) => ({ name, texts: [{ text, model: "m" }], questions: [{ text: "스마트폰 추천", mentions: 3 }] });
  const said = understand("아이폰");
  const brands = scoreBrands(said, phones, [], [], new Map([
    ["a", told("iPhone 18 Pro", "카메라가 좋습니다.")],
    ["b", told("Z 폴드8", "아이폰보다 화면이 큽니다.")],
  ]));
  const { verdict, close } = splitBrands(brands, said);
  assert.equal(verdict, "exists");
  assert.deepEqual(close.map((b) => b.name), ["iPhone 18 Pro"]);
});

test("a brand itself is found by its own name", () => {
  const cafes = { key: "places-cafes", name_ko: "카페 및 베이커리", name_en: "", name_ja: "", level: 2 };
  const said = understand("스타벅스");
  const brands = scoreBrands(said, cafes, [], [], new Map([["s", { name: "스타벅스", texts: [], questions: [{ text: "카페 추천", mentions: 2 }] }]]));
  assert.equal(splitBrands(brands, said).verdict, "exists");
});

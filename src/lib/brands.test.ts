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

test("a brand found via foreign entity search in another sub-category still counts as exists", () => {
  const skincare = { key: "products-beauty-skincare", name_ko: "스킨케어", name_en: "Skincare", name_ja: "スキンケア", level: 2 };
  const said = understand("메디큐브");
  const entities = [
    { id: "1", slug: "medicube-jp", name: "メディキューブ", type: "brand", aliases: [], website: null, categories: [{ key: "products-beauty-derma", name_ko: "더마 코스메틱", name_en: "", name_ja: "", level: 2 }] },
    { id: "2", slug: "medicube-pack", name: "MEDICUBE ゼロ毛穴クレイパック", type: "brand", aliases: [], website: null, categories: [{ key: "products-beauty-masks", name_ko: "마스크팩", name_en: "", name_ja: "", level: 2 }] },
    { id: "3", slug: "other", name: "AGE-R ブースタープロ", type: "brand", aliases: [], website: null, categories: [{ key: "products-beauty-devices", name_ko: "뷰티 디바이스", name_en: "", name_ja: "", level: 2 }] },
  ];
  const { verdict, close } = splitBrands(scoreBrands(said, skincare, [], entities, new Map()), said);
  assert.equal(verdict, "exists");
  assert.deepEqual(close.map((b) => b.name), ["メディキューブ", "MEDICUBE ゼロ毛穴クレイパック"]);
});

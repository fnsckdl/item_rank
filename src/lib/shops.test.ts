import assert from "node:assert/strict";
import test from "node:test";
import { isApp, understand } from "./idea.ts";
import { shopsFor } from "./shops.ts";

const shops = (idea: string) => shopsFor(idea, understand(idea));

test("a thing can be looked for in the shops of each place, in its own words", () => {
  assert.deepEqual(shops("유리 빨대").map((s) => [s.place, s.words]), [["ko", "유리 빨대"], ["en", "glass straw"], ["ja", "ガラス ストロー"]]);
  assert.ok(shops("유리 빨대").every((s) => URL.canParse(s.url) && !s.url.includes(" ")));
});

test("a word nobody translated leaves out the shops abroad; work is on the map and an app in the store", () => {
  assert.deepEqual(shops("쫀득쿠키").map((s) => s.place), ["ko"]);
  assert.deepEqual(shops("노트북 수리 업체").map((s) => s.name), ["네이버 지도"]);
  assert.ok(isApp("영어 회화 앱"));
  assert.deepEqual(shops("영어 회화 앱").map((s) => s.name), ["Google Play"]);
  const at = (idea: string, market: string) => shopsFor(idea, understand(idea), market).map((s) => s.name);
  assert.deepEqual(at("코인 노래방", "places-entertainment"), ["네이버 지도"]);
  assert.deepEqual(at("쫀득쿠키", "places-cafes"), ["네이버 지도", "네이버 쇼핑"]);
});

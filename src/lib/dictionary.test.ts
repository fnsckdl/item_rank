import assert from "node:assert/strict";
import test from "node:test";
import { translate } from "./abroad.ts";
import { dictionarySize, lookupDictionary } from "./dictionary.ts";

test("fallback dictionary loads tens of thousands of entries", () => {
  assert.ok(dictionarySize() > 20_000, `expected >20k entries, got ${dictionarySize()}`);
});

test("general words outside curated lists are translated by the fallback dictionary", () => {
  assert.ok(translate("규조토", "en")?.includes("diatomaceous earth"));
  assert.ok(translate("접이식", "en")?.includes("foldable"));
  assert.ok(translate("크루아상", "en")?.includes("croissant"));
  assert.ok(translate("크루아상", "ja")?.includes("クロワッサン"));
});

test("brands outside the hand-curated brand table are translated via Wikidata", () => {
  assert.ok(translate("파나소닉", "en")?.includes("Panasonic"));
  assert.ok(translate("파나소닉", "ja")?.includes("パナソニック"));
});

test("curated lists keep priority over the fallback dictionary", () => {
  assert.deepEqual(translate("아이폰", "en"), ["iPhone"]);
  assert.deepEqual(translate("당근마켓", "en"), ["Karrot"]);
  assert.equal(lookupDictionary("들꽃잠", "en"), null);
});

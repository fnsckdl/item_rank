import assert from "node:assert/strict";
import test from "node:test";
import { marker, translate, unmark, untranslated } from "./abroad.ts";
import { describeBrand } from "./analysis.ts";
import { understand } from "./idea.ts";
import { contradicts, scoreBrands, splitBrands, type Described } from "./score.ts";

const market = (name_ko: string) => ({ key: name_ko, name_ko, name_en: "", name_ja: null, level: 3 });

test("foreign sentences are marked with the Korean word and restored", () => {
  const en = marker(["노트북", "수리"], "en");
  assert.equal(en("They repair laptops. Prices vary."), "⟦노트북⟧⟦수리⟧They repair laptops. Prices vary.");
  assert.equal(unmark(en("They repair laptops. Prices vary.")), "They repair laptops. Prices vary.");
  assert.equal(unmark("⟦노트북⟧⟦수"), "");
  assert.equal(marker(["노트북", "수리"], "ja")("ノートパソコンの修理が得意です。"), "⟦노트북⟧⟦수리⟧ノートパソコンの修理が得意です。");
  assert.equal(marker(["고양이"], "en")("A new category"), "A new category");
});

test("every line of the word list has both languages", () => {
  for (const word of ["무선", "수리", "쌀", "연습"]) {
    assert.ok(translate(word, "en")!.every(Boolean) && translate(word, "ja")!.every(Boolean));
  }
  assert.equal(translate("뚱딴지", "en"), null);
  assert.deepEqual(translate("LED", "ja"), ["LED"]);
});

test("a word nobody translated is reported, unless the market says it", () => {
  assert.deepEqual(untranslated(understand("뚱딴지 커피"), market("커피"), "en"), ["뚱딴지"]);
  assert.deepEqual(untranslated(understand("무선 청소기"), market("청소기"), "en"), []);
});

test("foreign answers are scored like Korean ones", () => {
  const u = understand("노트북 수리 업체");
  const mark = marker(u.keywords, "en");
  const say = (name: string, text: string): [string, Described] => [name, { name, texts: [{ text: mark(text), model: "M" }], questions: [] }];
  const r = splitBrands(
    scoreBrands(u, market("수리업체"), [], [], new Map([say("A", "Great laptop repair shops."), say("B", "Fixes washing machines.")])),
    u,
  );
  assert.deepEqual([r.verdict, r.close.map((b) => b.name)], ["exists", ["A"]]);
  assert.ok(contradicts(marker(["유선", "이어폰"], "en")("The best wireless earbuds"), ["유선"]));
});

test("the magazine WIRED is not a wired earphone, and a quote is about its own brand", () => {
  const mark = marker(["유선"], "en");
  assert.equal(mark("WIRED names it the best pick."), "WIRED names it the best pick.");
  assert.equal(mark("Wired reliability."), "⟦유선⟧Wired reliability.");
  const answer = "## Sony WF-1000XM6\nThe AirPods Pro 3 is the safest bet for calls.";
  assert.equal(describeBrand(answer, "Sony WF-1000XM6", ["Apple AirPods Pro 3"]), "");
  assert.equal(describeBrand("Best Buy: long waits for drop\\-offs in the store.", "Best Buy", []), "Best Buy: long waits for drop-offs in the store.");
});

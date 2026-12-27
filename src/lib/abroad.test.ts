import assert from "node:assert/strict";
import test from "node:test";
import { directionsAbroad, marker, marketWords, translate, unmark, untranslated } from "./abroad.ts";
import { describeBrand } from "./analysis.ts";
import { GLOSSARY } from "./glossary.ts";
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
  for (const [word, { en, ja }] of GLOSSARY) {
    assert.ok(word && en.length > 0 && ja.length > 0 && [...en, ...ja].every((t) => t && t === t.trim()), word);
  }
  assert.equal(translate("뚱딴지", "en"), null);
  assert.deepEqual(translate("LED", "ja"), ["LED"]);
});

test("compounds, descriptions and market names are read too", () => {
  assert.ok(translate("무선청소기", "en")!.includes("cordless vacuum"));
  assert.ok(translate("빨리 마르는", "ja")!.includes("速乾"));
  assert.ok(translate("물에 안 젖는", "en")!.includes("waterproof"));
  const name = (name_ko: string, name_en: string, name_ja: string) => ({ ...market(name_ko), name_en, name_ja });
  const markets = marketWords([name("액션캠 및 드론", "Action Cameras and Drones", "アクションカメラとドローン"), name("비데 변기", "Bidet Toilets", "温水洗浄便座")]);
  assert.deepEqual([...markets], [["비데 변기", { en: ["Bidet Toilet"], ja: ["温水洗浄便座"] }]]);
  assert.deepEqual(translate("비데 변기", "ja", markets), ["温水洗浄便座"]);
});

const ask = (text: string, status: "active" | "retired" = "active") => ({ id: text, slug: text, text, status, rank: null });
const directions = (idea: string, foreign: string[], korean: string[]) =>
  directionsAbroad(idea, understand(idea), foreign.map((t) => ask(t)), korean.map((t) => ask(t)), "en").map((d) => d.name);

test("a direction from abroad is one no Korean question names", () => {
  const foreign = ["What are the best decaf coffees?", "What are the best coffee subscriptions?", "What are the best bottled cold brew coffees?"];
  assert.deepEqual(directions("캡슐 커피", foreign, ["디카페인 커피 추천해 줘"]), ["커피 구독", "콜드브루 커피"]);
  assert.deepEqual(directions("신발 세탁 가게", ["Which laundry pickup and delivery services are best?"], ["세탁물 수거해 가는 곳 추천해 줘"]), []);
  assert.deepEqual(directions("기저귀", ["What are the best cloth diapers?"], []), ["천기저귀"]);
});

test("a direction keeps the rest of the sentence when only one word has to change", () => {
  assert.deepEqual(directions("AI로 영어 회화를 연습하는 앱", ["What is the best app for learning Spanish?"], []), ["AI로 스페인어 회화를 연습하는 앱"]);
  assert.deepEqual(directions("강아지똥으로 만드는 커피", ["What are the best coffee subscriptions?"], []), ["커피 구독"]);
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

test("a Japanese word inside another one is not that word", () => {
  const says = (word: string, text: string) => marker([word], "ja")(text) !== text;
  assert.ok(says("입술", "落ちないリップは？") && !says("입술", "ドリップバッグコーヒー"));
  assert.ok(says("대출", "住宅ローン") && !says("대출", "ドローン"));
  assert.ok(says("국어", "国語の塾") && !says("국어", "韓国語を学ぶ"));
});

test("a sweet potato is no potato", () => {
  const mark = marker(["감자"], "en");
  assert.equal(mark("purple sweet potato pastries"), "purple sweet potato pastries");
  assert.equal(mark("sweet potato and potato bread"), "⟦감자⟧sweet potato and potato bread");
});

test("counts, kinds and plain words have a translation", () => {
  assert.deepEqual(translate("4인용", "ja"), ["4人用", "4人"]);
  assert.ok(translate("75인치", "en")!.includes("75-inch"));
  assert.ok(translate("1박2일", "en")!.includes("overnight"));
  assert.deepEqual(translate("기숙사형", "en"), translate("기숙사", "en"));
  assert.ok(translate("디톡스", "ja")!.includes("デトックス"));
  assert.ok(translate("스스로 물 주는", "en")!.includes("self-watering"));
  assert.equal(translate("들꽃잠", "en"), null);
});

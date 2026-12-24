import assert from "node:assert/strict";
import test from "node:test";
import type { Category, Entity } from "./genrank.ts";
import { buildQueries, extractKeywords, matchNames, mergeEntities, normalizeIdea, rankCategories } from "./idea.ts";

const ref = (key: string) => ({ key, name_ko: key, name_en: key, name_ja: null, level: 3 });
const category = (key: string, score: number, brands = 10): Category => ({
  ...ref(key), parent_key: null, questions: 1, regional_questions: 0, brands, leaders: [],
  match: { kind: "name", score },
});
const entity = (id: string, kind: "semantic" | "sound" | "name", score: number, keys: string[] = []): Entity => ({
  id, slug: id, name: id, type: "brand", aliases: [], website: null, categories: keys.map(ref),
  match: { kind, score },
});

test("keywords drop particles, verbs and generic words", () => {
  assert.deepEqual(extractKeywords("AI로 영어 회화를 연습하는 앱"), ["영어", "회화", "연습"]);
  assert.deepEqual(extractKeywords("1인 가구를 위한 밀키트 구독 서비스"), ["밀키트", "구독"]);
  assert.deepEqual(extractKeywords("헬스장 하루 이용권을 파는 앱"), ["헬스장", "하루", "이용권"]);
  assert.deepEqual(extractKeywords("고양이 피부과 예약"), ["고양이", "피부과", "예약"]);
});

test("an idea of generic words only is still searched as it is", () => {
  assert.equal(buildQueries("AI 앱").specific, "AI 앱");
});

test("normalizeIdea trims, takes the first value and caps the length", () => {
  assert.equal(normalizeIdea(["  a   b ", "c"]), "a b");
  assert.equal(normalizeIdea(undefined), "");
  assert.equal(normalizeIdea("가".repeat(150)).length, 100);
});

test("mergeEntities removes duplicates and weak sound matches", () => {
  const merged = mergeEntities([
    [entity("a", "semantic", 0.6), entity("x", "sound", 0.48)],
    [entity("b", "semantic", 0.7), entity("a", "semantic", 0.8)],
  ]);
  assert.deepEqual(merged.map((e) => [e.id, e.match?.score]), [["a", 0.8], ["b", 0.7]]);
});

test("mergeEntities puts partial name matches after matches by meaning", () => {
  const merged = mergeEntities([[entity("toy", "name", 0.8), entity("app", "semantic", 0.7)]]);
  assert.deepEqual(merged.map((e) => e.id), ["app", "toy"]);
});

test("matchNames scores the whole name, a word of it, then a part", () => {
  const list = ["보험", "보험 대리점", "펫보험", "시계"].map((name) => category(name, 0));
  const [{ categories }] = matchNames(["보험"], list);
  assert.deepEqual(categories.map((c) => [c.key, c.match?.score]), [["보험", 1], ["보험 대리점", 0.7], ["펫보험", 0.5]]);
});

test("matchNames finds a category named by the stem of a keyword", () => {
  const [{ categories }] = matchNames(["세탁물"], [category("세탁 서비스", 0)]);
  assert.equal(categories[0].match?.score, 0.5);
});

test("an action word alone does not place an idea in a category", () => {
  const list = ["파일 공유", "밀키트", "구독 박스"].map((name) => category(name, 0));
  const top = (idea: string) => rankCategories(matchNames(extractKeywords(idea), list), [], idea).map((c) => c.key);
  assert.deepEqual(top("주차장 공유"), []);
  const software = { ...category("파일 공유", 0), key: "software-files" };
  assert.deepEqual(rankCategories(matchNames(["주차장", "공유"], [software]), [], "주차장 공유 플랫폼"), []);
  assert.deepEqual(top("밀키트 구독"), ["밀키트"]);
});

test("an app is placed by what it does once its subject is known", () => {
  const list = [category("치과", 0), { ...category("병원 예약 앱", 0), key: "software-booking" }];
  assert.equal(rankCategories(matchNames(["치과", "예약"], list), [], "치과 예약 플랫폼")[0].key, "software-booking");
  assert.equal(rankCategories(matchNames(["치과", "예약"], list), [], "치과 예약")[0].key, "치과");
});

test("rankCategories prefers software when the idea is an app", () => {
  const results = [{ query: "치과", categories: [category("services-dental", 1), category("software-booking", 0.6)] }];
  assert.equal(rankCategories(results, [], "치과 예약 플랫폼")[0].key, "software-booking");
  assert.equal(rankCategories(results, [], "치과")[0].key, "services-dental");
});

test("rankCategories adds up evidence and skips categories without brands", () => {
  const ranked = rankCategories(
    [
      { query: "보험", categories: [category("empty", 1, 0), category("broad", 0.5)] },
      { query: "치과 예약", categories: [category("specific", 0.42)] },
    ],
    [entity("a", "semantic", 0.7, ["specific"])],
  );
  assert.deepEqual(ranked.map((c) => c.key), ["specific", "broad"]);
});

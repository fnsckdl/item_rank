import assert from "node:assert/strict";
import test from "node:test";
import type { CategoryRef, Entity, Ranking } from "./genrank.ts";
import { understand } from "./idea.ts";
import { contradicts, scoreBrands, splitBrands, weigh, type Described } from "./score.ts";

const market = (name_ko: string): CategoryRef => ({ key: name_ko, name_ko, name_en: "", name_ja: null, level: 3 });
const ranked = (...names: string[]): Ranking[] =>
  names.map((name, i) => ({ id: name, slug: name, name, rank: i + 1, score: 1, previous_rank: null }));
const said = (name: string, text: string) => [name, { name, texts: [{ text, model: "M" }], questions: [] }] as [string, Described];
const found = (name: string, score: number, category?: string): Entity => ({
  id: name, slug: name, name, type: "", aliases: [], website: null,
  categories: category ? [market(category)] : [], match: { kind: "semantic", score },
});
const run = (idea: string, category: string | null, names: string[], texts: [string, Described][] = [], entities: Entity[] = []) => {
  const u = understand(idea);
  return splitBrands(scoreBrands(u, category ? market(category) : null, ranked(...names), entities, new Map(texts)), u);
};

test("the core outweighs the features", () => {
  assert.deepEqual(weigh(understand("강아지똥으로 만드는 커피")), [{ word: "커피", weight: 70 }, { word: "강아지똥", weight: 30 }]);
  assert.deepEqual(weigh(understand("커피")), [{ word: "커피", weight: 100 }]);
});

test("a market without the twist gives rivals, not matches", () => {
  const r = run("강아지똥으로 만드는 커피", "커피", ["스타벅스", "프릳츠"]);
  assert.equal(r.verdict, "none");
  assert.deepEqual(r.rivals.map((b) => [b.name, b.score]), [["스타벅스", 70], ["프릳츠", 70]]);
});

test("a related twist is similar, the same twist exists", () => {
  const similar = run("강아지똥으로 만드는 커피", "커피", ["A"], [said("A", "코끼리가 배설한 원두를 씁니다.")]);
  assert.deepEqual([similar.verdict, similar.close[0].score], ["similar", 85]);
  const same = run("디카페인 커피", "커피", ["A", "일리 디카페인"]);
  assert.deepEqual([same.verdict, same.close[0].name], ["exists", "일리 디카페인"]);
});

test("close in meaning is not enough for a product of another kind", () => {
  assert.equal(run("쌀로 만든 빵", "카페 및 베이커리", ["A"], [], [found("쌀로별", 0.66, "스낵 및 과자")]).verdict, "none");
});

test("services are judged by meaning too", () => {
  const app = run("AI로 영어 회화를 연습하는 앱", null, [], [], [found("영어 회화 톡", 0.76)]);
  assert.equal(app.verdict, "exists");
});

const asked = (name: string, question: string, mentions: number, text = ""): [string, Described] =>
  [name, { name, texts: text ? [{ text, model: "M" }] : [], questions: [{ text: question, mentions }] }];

test("rivals come from questions like the idea, not from the category ranking", () => {
  const brands = [asked("헤드폰", "가장 좋은 헤드폰은?", 20), asked("버즈", "무선 이어폰 추천해 줘", 9)];
  const r = run("무선 이어폰", "오디오 및 헤드폰", ["헤드폰", "버즈"], brands);
  assert.equal(r.verdict, "exists");
  assert.deepEqual(r.close.map((b) => b.name), ["버즈"]);
});

test("the opposite of the idea is no rival", () => {
  const brands = [
    asked("에어팟", "무선 이어폰 추천해 줘", 20),
    asked("줄이어폰", "운동할 때 좋은 이어폰 추천해 줘", 2, "유선 연결이라 충전이 필요 없습니다."),
  ];
  const r = run("유선 이어폰", "오디오 및 헤드폰", ["에어팟", "줄이어폰"], brands);
  assert.deepEqual([...r.close, ...r.rivals].map((b) => b.name), ["줄이어폰"]);
  const unsure = run("유선 이어폰", "오디오 및 헤드폰", ["샥즈"], [asked("샥즈", "운동할 때 좋은 이어폰", 9)]);
  assert.deepEqual(unsure.rivals, []);
  assert.equal(contradicts("유선과 무선을 모두 지원", ["유선"]), false);
  assert.equal(contradicts("블루투스 이어폰", ["무선"]), false);
});

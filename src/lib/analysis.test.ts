import assert from "node:assert/strict";
import test from "node:test";
import { compareBrands, describeBrand, findOpenQuestions, leadersByModel, interestLevel, openness, pickQuestions, sourceTypes } from "./analysis.ts";
import type { Question, QuestionResult } from "./genrank.ts";

const question = (slug: string, text: string, score = 0, status: "active" | "retired" = "active"): Question =>
  ({ id: slug, slug, text, status, rank: { score, basis: "combined" } });

const names = [{ id: "s", slug: "s", name: "Speak" }, { id: "d", slug: "d", name: "듀오링고" }];
const result: QuestionResult = {
  question: { slug: "q", text: "회화 앱?" },
  week_start: "2026-12-20",
  models: [{ model_id: "m1", name: "M1" }, { model_id: "m2", name: "M2" }],
  responses: [
    { model_id: "m1", status: "ok", entities: [{ id: "s", name: "Speak", rank: 1 }, { id: "d", name: "듀오링고", rank: 2 }],
      response_text: "## Speak\n- AI와 회화를 연습하며 월 9,900원에 구독합니다.\n## 듀오링고\n- 게임처럼 배우는 무료 앱으로 입문자에게 좋습니다." },
    { model_id: "m2", status: "ok", entities: [{ id: "s", name: "Speak", rank: 1 }],
      response_text: "**Speak**는 AI 음성 대화에 강한 앱이고 구독이 필요합니다." },
  ],
  cells_4w: { from_week: "", to_week: "", cells: [
    { model_id: "m1", entity_id: "s", trials: 4, mentions: 4 }, { model_id: "m2", entity_id: "s", trials: 4, mentions: 1 },
    { model_id: "m1", entity_id: "d", trials: 4, mentions: 2 }, { model_id: "m2", entity_id: "d", trials: 4, mentions: 2 },
  ] },
  entities: names,
};

test("pickQuestions prefers shared words, then rank, and skips retired ones", () => {
  const qs = [question("a", "토익 앱", 100), question("b", "회화 연습 앱", 1), question("c", "회화 연습", 99, "retired")];
  assert.deepEqual(pickQuestions("영어 회화를 연습하는 앱", qs), {
    picked: [{ slug: "b", interest: 1 }, { slug: "a", interest: 100 }],
    direct: true,
  });
  assert.equal(pickQuestions("주차장 공유", qs).direct, false);
  const guessed: Question = { ...question("e", "회화", 0), rank: { score: 0, basis: "estimate_only" } };
  assert.equal(pickQuestions("회화", [guessed]).picked[0].interest, null);
});

test("describeBrand reads the lines under a heading and stops at the next brand", () => {
  const text = describeBrand(result.responses[0].response_text!, "Speak", ["듀오링고"]);
  assert.match(text, /회화를 연습/);
  assert.doesNotMatch(text, /게임처럼/);
});

test("describeBrand does not take a longer name for the brand", () => {
  assert.equal(describeBrand("TrySpeak는 발음 교정에 아주 좋은 서비스입니다.", "Speak", []), "");
});

test("describeBrand removes markdown and source links", () => {
  assert.equal(
    describeBrand("- **산타**는 약점을 분석해 문제를 추천합니다. ([play.google.com](https://play.google.com/a?b=c))[1, 2]", "산타", []),
    "산타 는 약점을 분석해 문제를 추천합니다.",
  );
  assert.equal(describeBrand("### 2. 굿닥 (병원 찾기와 비대면 진료를 함께 하는 앱)", "굿닥", []), "굿닥 (병원 찾기와 비대면 진료를 함께 하는 앱)");
});

test("compareBrands separates shared points from differences", () => {
  const c = compareBrands("AI로 회화를 연습하는 앱", result);
  assert.deepEqual(c.brands.map((b) => [b.name, b.models]), [["Speak", 2], ["듀오링고", 1]]);
  assert.deepEqual(c.brands[0].shared, ["연습", "AI 활용"]);
  assert.deepEqual(c.brands[0].different, ["유료·구독"]);
  assert.deepEqual(c.brands[1].shared, []);
  assert.deepEqual(c.brands[1].different, ["무료 이용", "초보자용"]);
});

test("advice to compare is not a comparison service", () => {
  const answer = (text: string): QuestionResult => ({
    ...result,
    responses: [{ model_id: "m1", status: "ok", entities: [{ id: "s", name: "Speak", rank: 1 }], response_text: text }],
  });
  const shared = (text: string) => compareBrands("보험 비교 앱", answer(text)).brands[0].shared;
  assert.deepEqual(shared("Speak도 비교적 저렴하니 함께 비교하는 편이 좋습니다."), []);
  assert.deepEqual(shared("Speak는 여러 회사의 상품을 한눈에 비교할 수 있습니다."), ["비교"]);
});

test("questions people care about with a weak leader come first", () => {
  const other = { ...result, question: { slug: "p", text: "인기 질문" } };
  const order = findOpenQuestions([result, other], new Map([["q", 10], ["p", 90]]));
  assert.deepEqual(order.map((q) => q.slug), ["p", "q"]);
  assert.deepEqual([90, 50, 10].map(interestLevel), ["high", "medium", "low"]);
});

test("leaders come from four-week counts, weakest first", () => {
  assert.equal(findOpenQuestions([result], new Map())[0].lead.share, 5 / 8);
  assert.deepEqual(leadersByModel(result).map((m) => [m.model, m.lead.name]), [["M2", "듀오링고"], ["M1", "Speak"]]);
  assert.deepEqual([0.34, 0.35, 0.6].map(openness), ["open", "contested", "held"]);
});

test("sourceTypes handles a category without answers", () => {
  assert.deepEqual(sourceTypes({ week_start: null, answers: [], types: [], domains: [] }), []);
});

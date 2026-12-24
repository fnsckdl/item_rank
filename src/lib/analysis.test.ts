import assert from "node:assert/strict";
import test from "node:test";
import { compareBrands, describeBrand, findOpenQuestions, interestLevel, openness, pickQuestions, sourceTypes } from "./analysis.ts";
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

test("of two questions with one word each, the rarer word goes first", () => {
  const qs = [question("a", "이어폰 추천", 90), question("b", "가성비 이어폰", 80), question("c", "운동용 헤드폰", 10)];
  assert.deepEqual(pickQuestions("운동 이어폰", qs, 2).picked.map((p) => p.slug), ["c", "a"]);
});

test("questions people care about with a weak leader come first", () => {
  const other = { ...result, question: { slug: "p", text: "인기 질문" } };
  const order = findOpenQuestions([result, other], new Map([["q", 10], ["p", 90]]));
  assert.deepEqual(order.map((q) => q.slug), ["p", "q"]);
  assert.deepEqual([90, 50, 10].map(interestLevel), ["high", "medium", "low"]);
});

test("the leader comes from four-week counts", () => {
  assert.equal(findOpenQuestions([result], new Map())[0].lead.share, 5 / 8);
  assert.deepEqual([0.34, 0.35, 0.6].map(openness), ["open", "contested", "held"]);
});

test("sourceTypes handles a category without answers", () => {
  assert.deepEqual(sourceTypes({ week_start: null, answers: [], types: [], domains: [] }), []);
});

test("describeBrand knows a brand by other spellings of its name", () => {
  const answer = [
    "- **갤럭시 사용자:** 갤럭시 버즈4 프로가 좋습니다. AirPods Pro 3 and Samsung Galaxy Buds4 Pro are the best.",
    "- **가성비:** 앤커 사운드코어 P31i가 자주 꼽힙니다. QCY 멜로버즈는 앱 연결이 번거롭습니다.",
  ].join("\n");
  const names = ["Apple AirPods Pro 3", "Samsung Galaxy Buds 4 Pro", "앤커 P31i", "QCY 멜로버즈"];
  const about = (name: string) => describeBrand(answer, name, names.filter((n) => n !== name));
  assert.equal(about("Apple AirPods Pro 3"), "");
  assert.equal(about("QCY 멜로버즈"), "QCY 멜로버즈는 앱 연결이 번거롭습니다.");
  assert.equal(about("앤커 P31i"), "가성비: 앤커 사운드코어 P31i가 자주 꼽힙니다.");
});

test("describeBrand leaves out what decorates an answer, not a trademark", () => {
  assert.equal(
    describeBrand("🍎 에어팟™: ✅ 주변 소음을 아주 잘 막아 주는 이어폰입니다.", "에어팟", []),
    "에어팟™: 주변 소음을 아주 잘 막아 주는 이어폰입니다.",
  );
});

test("describeBrand drops Google's source marks", () => {
  assert.equal(
    describeBrand("- 에어팟: 주변 소음을 아주 잘 막아 주는 무선 이어폰입니다 (노써치 리뷰 _yaUma4KtLumhiLMP4cux8Q0_31 )", "에어팟", []),
    "에어팟: 주변 소음을 아주 잘 막아 주는 무선 이어폰입니다",
  );
  assert.equal(
    describeBrand("헤이딜러 _faAma9HuKJifqtsPv6-r4A8_38 에 차 사진을 올리고 여러 견적을 받아 비교합니다.", "헤이딜러", []),
    "헤이딜러에 차 사진을 올리고 여러 견적을 받아 비교합니다.",
  );
});

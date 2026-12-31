import assert from "node:assert/strict";
import test from "node:test";
import type { QuestionResult } from "./genrank.ts";
import { understand } from "./idea.ts";
import { askedAsIs, phraseAsked, thingAsked, variantsOf } from "./variants.ts";

test("the thing asked for is left when the asking and the praise go", () => {
  const cases: [string, string][] = [
    ["디카페인 커피 브랜드 중에 맛있는 거 추천해 줘", "디카페인 커피"],
    ["홈카페용으로 가장 좋은 커피는?", "홈카페 커피"],
    ["마케팅 카피에 가장 좋은 AI 도구는?", "마케팅 카피 AI 도구"],
    ["운동할 때 끼기 좋은 이어폰 추천해 줘", "운동 이어폰"],
    ["먼지 안 날리는 두루마리 휴지 추천해 줘", "먼지 안 날리는 두루마리 휴지"],
    ["수리비가 합리적인 자동차 정비소는 어디인가요?", "수리비 합리적인 자동차 정비소"],
    ["음질 제일 좋은 헤드폰은?", "음질 좋은 헤드폰"],
    ["산미 적고 고소한 원두 추천해 줘", "산미 적은 원두"],
    ["공식 서비스센터 말고 믿을 만한 사설 정비소 추천해 줘", "사설 정비소"],
    ["가장 좋은 커피 브랜드는?", "커피"],
    ["40대 50대 돌싱이 쓰기 좋은 만남 앱 추천해 줘", "40대 50대 돌싱 만남"],
    ["요거트랑 같이 먹기 좋은 그래놀라 제품 추천해 줘", "요거트 그래놀라"],
  ];
  for (const [question, thing] of cases) assert.equal(thingAsked(question).join(" "), thing, question);
});

const asked = (text: string, mentions: number): QuestionResult => ({
  question: { slug: text, text }, week_start: "2026-12-20", models: [], responses: [],
  cells_4w: { from_week: "", to_week: "", cells: [{ model_id: "m", entity_id: "e", trials: 100, mentions }] },
  entities: [{ id: "e", slug: "e", name: "1위" }],
});

test("directions come least taken first, without the idea itself", () => {
  const questions = ["무선 이어폰 추천해 줘", "블루투스 이어폰 추천해 줘", "가장 좋은 이어폰은?"].map((q) => asked(q, 10));
  const found = variantsOf(
    "무선 이어폰",
    understand("무선 이어폰"),
    [...questions, asked("운동할 때 끼기 좋은 이어폰 추천해 줘", 77), asked("수면용 이어폰 추천해 줘", 20)],
    new Map(),
  );
  assert.deepEqual(found.map((v) => [v.name, v.changed, v.openness]), [["수면 이어폰", ["수면"], "open"], ["운동 이어폰", ["운동"], "held"]]);
});

const named = (idea: string, question: string) => variantsOf(idea, understand(idea), [asked(question, 10)], new Map()).map((v) => [v.name, v.changed]);

test("a direction keeps what kind of thing it is, and shows only what changed", () => {
  assert.deepEqual(named("AI로 영어 회화를 연습하는 앱", "토익 공부할 때 좋은 앱 추천해 줘"), [["토익 공부 앱", ["토익", "공부"]]]);
  assert.deepEqual(named("디카페인 커피", "편의점 컵커피 중에 맛있는 거 추천해 줘"), [["편의점 컵커피", ["편의점", "컵"]]]);
  assert.deepEqual(named("모바일 신분증", "모바일 신분증 앱 뭐가 있어?"), []);
});

test("the idea as it is has a market only when people ask for just that", () => {
  const results = [asked("디카페인 커피 추천해 줘", 12), asked("가장 좋은 커피는?", 40)];
  const asIs = (idea: string) => askedAsIs(idea, understand(idea), results, new Map())?.lead.share;
  assert.deepEqual([asIs("디카페인 커피"), asIs("커피"), asIs("강아지똥 커피")], [0.12, 0.4, undefined]);
});

test("a question becomes the name of a thing, or nothing when it names none", () => {
  const cases: [string, string | null][] = [
    ["입질 심한 강아지 교정 잘하는 훈련소 어디야?", "입질 심한 강아지 교정 잘하는 훈련소"],
    ["대학생들이 많이 쓰는 소개팅 앱 뭐야?", "대학생들이 많이 쓰는 소개팅 앱"],
    ["편의점 컵커피 중에 맛있는 거 추천해 줘", "편의점 컵커피"],
    ["유명한 크로스핏 박스 추천해 줘", "크로스핏 박스"],
    ["홈카페용 유리컵 예쁜 브랜드 추천해 줘", "홈카페용 유리컵"],
    ["셀프 젤네일 입문 세트 가성비 좋은 거 추천해 줘", "셀프 젤네일 입문 세트"],
    ["요즘 나온 제로 음료 중에 맛있는 거 추천해 줘", "제로 음료"],
    ["스포츠나 아웃도어 장비로 가장 좋은 브랜드는?", null],
    ["화환 배달 빠르게 잘하는 곳 추천해 줘", null],
    ["계곡이나 바다에서 신을 스포츠 샌들 뭐가 괜찮아?", null],
    ["가장 좋은 커피는?", null],
  ];
  for (const [question, name] of cases) assert.equal(phraseAsked(question), name, question);
});

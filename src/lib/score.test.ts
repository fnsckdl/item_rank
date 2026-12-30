import assert from "node:assert/strict";
import test from "node:test";
import type { CategoryRef, Entity, Ranking } from "./genrank.ts";
import { says } from "./analysis.ts";
import { understand } from "./idea.ts";
import { bond, contradicts, readAs, scoreBrands, splitBrands, weigh, weighByMarket, type Described } from "./score.ts";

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

test("a service in the same market is similar; the same service exists", () => {
  const idea = "반려동물 보험을 비교하는 서비스";
  assert.equal(run(idea, "보험", ["A"], [said("A", "보험을 비교해 주는 서비스입니다.")]).verdict, "similar");
  assert.equal(run(idea, "보험", ["A"], [said("A", "보험 견적을 한눈에 비교합니다. 반려동물 상품도 있습니다.")]).verdict, "exists");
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

test("a feature weighs less the more a market asks about it", () => {
  const u = understand("무선 이어폰");
  const weightOf = (questions: string[]) => weighByMarket(u, questions)[1].weight;
  const rare = weightOf(["이어폰 추천", "좋은 이어폰", "싼 이어폰"]);
  const common = weightOf(["무선 이어폰 추천", "무선 이어폰", "싼 이어폰"]);
  assert.ok(rare > common && rare < 50);
  const many = weighByMarket(understand("제주 비건 수제 커피"), ["커피 추천"]);
  assert.ok(many[0].weight >= 50);
  assert.equal(Math.round(many.reduce((n, w) => n + w.weight, 0)), 100);
});

test("brands that all cover the idea still differ by how often AI names them", () => {
  const q = "무선 이어폰 추천해 줘";
  const r = run("무선 이어폰", "이어폰", ["C", "B", "A"], [asked("A", q, 40), asked("B", q, 10), asked("C", q, 1)]);
  assert.deepEqual(r.close.map((b) => b.name), ["A", "B", "C"]);
  assert.equal(new Set(r.close.map((b) => b.fit)).size, 3);
  assert.ok(r.close.every((b) => b.fit >= 50 && b.fit <= 100));
});

test("words said together count more than words said apart", () => {
  const of = (texts: string[]) => bond("노트북", "수리", { own: "", texts, questions: [] }, false);
  assert.equal(of(["노트북 수리를 잘합니다."]), "together");
  assert.equal(of(["노트북을 팝니다. 수리도 합니다."]), "near");
  assert.equal(of(["노트북을 팝니다.", "가전 수리를 합니다."]), "apart");
  const r = run("노트북 수리 업체", "수리업체", ["B", "A"], [
    said("A", "노트북 수리를 맡길 수 있습니다."),
    said("B", "노트북을 사고팝니다. 가전 수리 업체도 찾을 수 있습니다."),
  ]);
  assert.deepEqual(r.close.map((b) => b.name), ["A", "B"]);
  assert.ok(r.close[0].fit > r.close[1].fit);
});

test("a name full of the right words does not beat a brand AI keeps naming", () => {
  const q = "무선 이어폰 추천해 줘";
  const r = run("무선 이어폰", "이어폰", [], [asked("펩시 무선 이어폰", q, 1), asked("버즈", q, 30), asked("무선 이어폰", q, 9)]);
  assert.deepEqual(r.close.map((b) => b.name), ["버즈", "펩시 무선 이어폰"]);
});

test("무선 펜슬 is one thing being repaired, and outweighs the repairing", () => {
  const u = understand("무선 펜슬을 수리해주는 업체");
  assert.deepEqual([u.core, u.object?.phrase, u.object?.head], ["수리", "무선 펜슬", "펜슬"]);
  for (const questions of [["수리 업체 추천"], ["펜슬 수리 업체 추천"]]) {
    const rows = readAs(u, weighByMarket(u, questions));
    assert.deepEqual(rows.map((r) => [r.role, r.word]), [["대상", "무선 펜슬"], ["하는 일", "수리"]]);
    assert.ok(rows[0].weight > rows[1].weight);
    assert.equal(Math.round(rows[0].weight + rows[1].weight), 100);
  }
  assert.equal(understand("노트북 출장 수리 업체").object?.phrase, "노트북");
});

test("무선 counts only when it describes the 펜슬", () => {
  const r = run("무선 펜슬을 수리해주는 업체", "수리업체", ["A", "B", "C"], [
    said("A", "무선 펜슬 수리를 합니다."),
    said("B", "펜슬 수리를 합니다."),
    said("C", "무선 청소기 수리를 합니다."),
  ]);
  // Once the very same is found, what is only like it steps back.
  assert.deepEqual([r.verdict, r.close.map((b) => b.name)], ["exists", ["A"]]);
  assert.deepEqual(r.rivals.map((b) => b.name), ["B", "C"]);
  assert.deepEqual(r.near.map((b) => b.name), ["A", "B"]);
  assert.ok(r.near[0].fit > r.near[1].fit);
});

test("how the job is done takes its weight from the job, not from the object", () => {
  const u = understand("노트북 출장 수리 업체");
  const rows = readAs(u, weighByMarket(u, ["노트북 수리 업체 추천", "가전 수리"]));
  assert.deepEqual(rows.map((r) => r.word), ["노트북", "수리", "출장"]);
  assert.ok(rows[0].weight > rows[1].weight + rows[2].weight);
});

test("what only shares the market and a feature is no 유리 빨대", () => {
  const plate = said("코렐", "특수 유리 소재의 그릇입니다."), straw = said("A", "유리 빨대를 만듭니다."), steel = said("B", "스테인리스 빨대입니다.");
  const only = run("유리 빨대", "식기 및 드링크웨어", ["코렐"], [plate]);
  assert.deepEqual([only.verdict, only.close, only.silent], ["none", [], "빨대"]);
  const some = run("유리 빨대", "식기 및 드링크웨어", ["코렐", "A", "B"], [plate, straw, steel]);
  assert.deepEqual([some.verdict, some.silent], ["exists", null]);
  assert.deepEqual([some.close, some.rivals].map((l) => l.map((b) => b.name)), [["A"], ["B"]]);
  // Holds for a word nobody listed, and not for a market named after the thing.
  assert.equal(run("쫀득쿠키", "카페 및 베이커리", ["스타벅스"]).silent, "쫀득쿠키");
  assert.equal(run("강아지똥 커피", "커피", ["스타벅스"]).silent, null);
});

test("an app nobody says a word of has no data, and 병원 예약 is still near 치과 예약", () => {
  assert.equal(run("독서모임 앱", "소셜 미디어 플랫폼", ["트위터"], [said("트위터", "짧은 글을 올립니다.")]).silent, "독서모임");
  assert.equal(run("치과 예약 플랫폼", "병원 예약 앱", ["똑닥"], [said("똑닥", "병원 예약을 합니다.")]).silent, null);
});

test("what anyone would call the thing is no brand, nor is a brand that only holds the word", () => {
  const r = run("노트북 거치대", null, [], [], ["접이식 노트북 거치대", "오르다 노트북 거치대"].map((n) => found(n, 0.9)));
  assert.deepEqual(r.close.map((b) => b.name), ["오르다 노트북 거치대"]);
  assert.equal(run("무인 아이스크림", "아이스크림", ["무인양품 아이스크림"]).verdict, "none");
  assert.ok(contradicts("고양이 호텔", ["반려견"]) && !contradicts("강아지와 고양이 호텔", ["반려견"]));
});

test("약 is not in 예약, 계약 or 약 3만원", () => {
  for (const text of ["병원 예약 앱", "전자계약", "약 3만원", "약속 시간"]) assert.ok(!says(text, "약"), text);
  for (const text of ["약 먹을 시간", "감기약을 챙깁니다", "약을 관리합니다"]) assert.ok(says(text, "약"), text);
});

test("a shop is no brand of what it sells", () => {
  const u = understand("무인 아이스크림 가게");
  const brands = scoreBrands(u, market("아이스크림"), ranked("A"), [], new Map([said("A", "무인 매장용 아이스크림입니다.")]));
  assert.equal(splitBrands(brands, u).verdict, "exists");
  assert.equal(splitBrands(brands, { ...u, onlyWares: true }).verdict, "similar");
});

test("an app must do more than touch one word of three", () => {
  const app = (text: string) => run("약 복용 알림 앱", "병원 예약 앱", ["A"], [said("A", text)]);
  assert.equal(app("약을 배송합니다.").silent, "약");
  assert.equal(app("약 먹을 시간에 알림을 보냅니다.").verdict, "similar");
});

test("a name that goes on after the thing is another thing", () => {
  const named = (name: string): Entity => ({ ...found(name, 0.9), match: { kind: "name", score: 0.9 } });
  const r = run("빨대", null, [], [], ["빨대 블록", "빨대컵", "아토 빨대", "빨대 세트"].map(named));
  assert.deepEqual(r.close.map((b) => b.name).sort(), ["아토 빨대"]);
});

test("a plain 키보드 is no AI 키보드, whatever its letters", () => {
  const texts = [said("A", "AI 키보드로 문장을 다듬어 줍니다."), said("B", "AirPods와 스마트폰에 연결하는 키보드입니다."), said("C", "인공지능 키보드입니다.")];
  const r = run("ai키보드", "키보드", ["A", "B", "C"], texts);
  assert.deepEqual([r.verdict, r.close.map((b) => b.name).sort(), r.rivals.map((b) => b.name)], ["exists", ["A", "C"], ["B"]]);
  assert.equal(run("AI 키보드", "키보드", ["B"], [texts[1]]).verdict, "none");
  assert.equal(run("인공지능 키보드", "키보드", ["B"], [said("B", "K70 RAINBOW 키보드입니다.")]).verdict, "none");
  assert.equal(run("스마트 키보드", "키보드", ["B"], [texts[1]]).verdict, "none");
});

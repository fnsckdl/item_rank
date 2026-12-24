import assert from "node:assert/strict";
import test from "node:test";
import type { Category, Entity } from "./genrank.ts";
import {
  buildQueries, extractKeywords, matchNames, mergeEntities, normalizeIdea,
  guessSplit, rankCategories, respace, stripRequest, vocabularyOf, understand,
} from "./idea.ts";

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
  assert.equal(buildQueries("AI 앱", understand("AI 앱")).specific, "AI 앱");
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

test("stripRequest keeps the idea and drops the asking", () => {
  const idea = "강아지똥으로 만드는 커피";
  for (const asked of [
    "내가 강아지똥으로 만드는 커피를 하고 싶은데 이게 있냐",
    "강아지똥으로 만드는 커피 있나요?",
    "혹시 강아지똥으로 만드는 커피를 팔려고 하는데 이미 있을까?",
    idea,
  ]) assert.equal(stripRequest(asked), idea, asked);
  assert.equal(stripRequest("있나"), "있나");
});

test("understand puts the thing itself at the core", () => {
  const u = understand("강아지똥으로 만드는 커피");
  assert.deepEqual([u.core, u.features, u.isProduct], ["커피", ["강아지똥"], true]);
  assert.equal(understand("치과 예약 플랫폼").core, "치과");
  assert.equal(understand("치과 예약 플랫폼").isProduct, false);
});

test("the core decides the market", () => {
  const list = ["강아지", "커피"].map((name) => category(name, 0));
  const idea = "강아지똥으로 만드는 커피";
  assert.equal(rankCategories(matchNames(extractKeywords(idea), list), [], idea)[0].key, "커피");
});

test("one-letter things and materials are kept, other single letters are not", () => {
  assert.deepEqual(extractKeywords("쌀로 만든 빵"), ["쌀", "빵"]);
  assert.deepEqual(extractKeywords("제주 귤 술"), ["제주", "술"]);
  assert.deepEqual(matchNames(["차"], [category("자동차", 0), category("차", 0)])[0].categories.map((c) => c.key), ["차"]);
});

test("spacing does not matter", () => {
  const words = vocabularyOf(["커피", "커피머신", "오디오 및 헤드폰", "언어 학습 앱", "스터디카페", "보험"].map(ref));
  const cases: [string, string][] = [
    ["무선이어폰", "무선 이어폰"],
    ["무선 이어폰", "무선 이어폰"],
    ["강아지똥커피", "강아지똥 커피"],
    ["강아지똥으로만드는커피", "강아지똥으로 만드는 커피"],
    ["영어회화앱", "영어 회화 앱"],
    ["커피머신", "커피머신"],
    ["스터디카페", "스터디카페"],
    ["반려동물보험을 비교하는 서비스", "반려동물 보험을 비교하는 서비스"],
  ];
  for (const [typed, spaced] of cases) assert.equal(respace(typed, words), spaced);
  assert.equal(guessSplit("접는우산"), "접는 우산");
  assert.equal(guessSplit("커피"), null);
});

test("a business is its job and the object, never the word 업체", () => {
  for (const idea of [
    "펜슬을 수리해주는 업체", "펜슬을 수리해준느 업체", "펜슬을 수리해 주는 업체", "펜슬 고쳐주는 곳",
    "펜슬 수리 서비스", "펜슬 수리 센터",
  ]) {
    const u = understand(idea);
    assert.deepEqual([u.core, u.features, u.isJob, u.isProduct], ["수리", ["펜슬"], true, true], idea);
  }
  assert.equal(understand("신발을 세탁해주는 가게").core, "세탁");
  assert.equal(understand("이사 도와주는 회사").core, "이사");
  assert.equal(understand("수제 버거 가게").core, "버거");
  assert.equal(understand("노트북 수리 앱").isJob, false);
  assert.equal(respace("펜슬수리업체", vocabularyOf([ref("전자기기 수리업체")])), "펜슬 수리 업체");
});

test("a repairer competes with repairers, not with every kind of 업체", () => {
  const list = ["판금도색 업체", "가전 및 전자기기 수리업체", "펜 및 필기구"].map((n) => category(n, 0));
  const idea = "펜슬을 수리해준느 업체";
  assert.deepEqual(
    rankCategories(matchNames(extractKeywords(idea), list), [], idea).map((c) => c.key),
    ["가전 및 전자기기 수리업체", "펜 및 필기구"],
  );
});

test("a particle never stays on half of a split word", () => {
  const words = vocabularyOf([ref("노트"), ref("여행 가방")]);
  assert.equal(understand(respace("삼성 노트북을 수리해주는 업체", words)).object?.phrase, "삼성 노트북");
  assert.equal(understand(respace("무선펜슬을수리해주는업체", words)).object?.phrase, "무선 펜슬");
});

test("휴지 belongs with 화장지, not with 물티슈", () => {
  const list = ["기저귀 및 물티슈", "화장지 및 키친타월"].map((n) => category(n, 0));
  const idea = "물에 안 젖는 휴지";
  assert.deepEqual(rankCategories(matchNames(extractKeywords(idea), list), [], idea).map((c) => c.key), ["화장지 및 키친타월"]);
});

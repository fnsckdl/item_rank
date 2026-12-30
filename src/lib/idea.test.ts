import assert from "node:assert/strict";
import test from "node:test";
import type { Entity } from "./genrank.ts";
import { APPS, GOODS } from "./goods.ts";
import {
  buildQueries, extractKeywords, mergeEntities, normalizeIdea,
  guessSplit, isApp, respace, stripRequest, vocabularyOf, saysNothing, understand,
} from "./idea.ts";

const ref = (key: string) => ({ key, name_ko: key, name_en: key, name_ja: null, level: 3 });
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

test("AI and 스마트 set a thing apart, but not an app", () => {
  const words = vocabularyOf([ref("키보드")]);
  const cases: [string, string, string[]][] = [
    ["ai키보드", "키보드", ["AI"]], ["AI 키보드", "키보드", ["AI"]], ["AI 무선 키보드", "키보드", ["AI", "무선"]],
    ["AI 기반 키보드", "키보드", ["AI"]], ["스마트 키보드", "키보드", ["스마트"]], ["스마트키보드", "키보드", ["스마트"]],
    ["인공지능 키보드", "키보드", ["인공지능"]], ["키보드", "키보드", []],
    ["ai스피커", "AI스피커", []], ["AI 스피커", "AI스피커", []], ["스마트 워치", "스마트워치", []],
  ];
  for (const [idea, core, features] of cases) {
    const u = understand(respace(idea, words));
    assert.deepEqual([u.core, u.features], [core, features], idea);
  }
  assert.deepEqual(understand("AI 영어 회화 앱").keywords, ["영어", "회화"]);
});

test("a restaurant is told by its dish, and 맞춤 sets a thing apart", () => {
  const cases: [string, string, string[]][] = [
    ["1인 샤브샤브 식당", "샤브샤브", ["1인"]], ["대학가 식당", "식당", ["대학가"]],
    ["맞춤 베개", "베개", ["맞춤"]], ["맞춤형 베개", "베개", ["맞춤"]], ["약 복용 알림 앱", "약", ["복용", "알림"]],
  ];
  for (const [idea, core, features] of cases) {
    const u = understand(idea);
    assert.deepEqual([u.core, u.features], [core, features], idea);
  }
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

test("stripRequest keeps the idea and drops the asking", () => {
  const idea = "강아지똥으로 만드는 커피";
  for (const asked of [
    "내가 강아지똥으로 만드는 커피를 하고 싶은데 이게 있냐",
    "강아지똥으로 만드는 커피 있나요?",
    "혹시 강아지똥으로 만드는 커피를 팔려고 하는데 이미 있을까?",
    idea,
  ]) assert.equal(stripRequest(asked), idea, asked);
  assert.equal(stripRequest("있나"), "있나");
  for (const asked of [
    "이유식 배달 추천해 줘", "이유식 배달 업체 순위 알려줘", "이유식 배달은 어디가 제일 좋아?", "이유식 배달 뭐 있어?",
  ]) assert.deepEqual(extractKeywords(stripRequest(asked)), ["이유식", "배달"], asked);
});

test("a price, a number or a word such as 브랜드 is never the thing itself", () => {
  const cores: [string, string][] = [
    ["10만원 이하 가성비 캠핑 의자", "의자"],
    ["30대 여성을 위한 저렴한 비건 화장품 브랜드", "화장품"],
    ["안전한 강아지 장난감", "장난감"],
    ["버려진 우산으로 만든 가방 제품", "가방"],
    ["캠핑장비 대여 공간", "캠핑장비"],
  ];
  for (const [idea, core] of cores) assert.equal(understand(idea).core, core, idea);
  assert.equal(understand(respace("차 수리비", new Set())).core, "수리");
});

test("a long idea keeps the words that say what it is", () => {
  const { core, keywords } = understand("직장인이 점심시간에 먹는 저당 도시락 정기 배송");
  assert.equal(core, "도시락");
  assert.ok(keywords.length <= 4 && keywords.includes("저당"), keywords.join());
});

test("marks between words are spaces, and plurals are the word itself", () => {
  assert.deepEqual(extractKeywords("커피·디저트 카페"), extractKeywords("커피 디저트 카페"));
  assert.deepEqual(extractKeywords("아이들 장난감"), ["아이", "장난감"]);
  assert.deepEqual(extractKeywords("여러 가지 반찬 가게"), ["반찬"]);
  for (const odd of ["··", "()", "한가지", "?!", "😀😀"]) assert.doesNotThrow(() => understand(respace(odd, new Set())), odd);
});

test("understand puts the thing itself at the core", () => {
  const u = understand("강아지똥으로 만드는 커피");
  assert.deepEqual([u.core, u.features, u.isProduct], ["커피", ["강아지똥"], true]);
  assert.equal(understand("치과 예약 플랫폼").core, "치과");
  assert.equal(understand("치과 예약 플랫폼").isProduct, false);
});

test("one-letter things and materials are kept, other single letters are not", () => {
  assert.deepEqual(extractKeywords("쌀로 만든 빵"), ["쌀", "빵"]);
  assert.deepEqual(extractKeywords("제주 귤 술"), ["제주", "귤", "술"]);
  assert.deepEqual(extractKeywords("눈 화장품"), ["화장품"]); // an eye, or snow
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
    ["물 티슈", "물티슈"],
    ["꽃배달", "꽃 배달"],
    ["꽃 배달", "꽃 배달"],
    ["치킨집", "치킨 가게"],
    ["화장실찾기 앱", "화장실 찾기 앱"],
  ];
  for (const [typed, spaced] of cases) assert.equal(respace(typed, words), spaced);
  assert.equal(guessSplit("접는우산"), "접는 우산");
  assert.equal(guessSplit("커피"), null);
});

test("a word that only looks like a compound stays whole", () => {
  for (const word of ["아이디어", "국회의원", "스프레이", "브라질리언", "소유자", "술집", "블로그글쓰기", "구매대행"]) {
    assert.equal(respace(word, new Set()), word);
  }
});

test("a trade, a shop and a kind are read by what they deal in", () => {
  const cases: [string, string][] = [
    ["세탁업", "세탁 업체"], ["부동산중개업", "부동산 중개 업체"], ["과자류", "과자"], ["치킨집", "치킨 가게"],
    // These only end alike.
    ["수업", "수업"], ["작업", "작업"], ["메이크업", "메이크업"], ["스타트업", "스타트업"], ["체험학습", "체험학습"],
  ];
  for (const [word, spaced] of cases) assert.equal(respace(word, new Set()), spaced, word);
});

test("only software is an app, not whatever is called a 시스템 or a 프로그램", () => {
  for (const idea of ["매장 예약 시스템", "회계 프로그램", "AI로 영어 회화 연습", "주차장 공유 플랫폼"]) assert.ok(isApp(idea) || /AI/.test(idea), idea);
  for (const idea of ["환기 시스템", "체험학습 프로그램", "앱으로 주문하는 세탁소"]) assert.ok(!isApp(idea), idea);
});

test("whom it is for is not the thing itself, but it is kept", () => {
  assert.equal(understand("외국인 상담").core, "상담");
  assert.equal(understand("여행객 짐 배송").core, "배송");
  assert.equal(understand("수제 맥주, 과일 맥주").core, "맥주");
  assert.ok(understand("바른 자세 잡아 주는 유아 책상 의자").keywords.includes("유아"));
  // What is made stays beside the making, however long the idea.
  assert.ok(understand("반려동물 헌옷 리폼 의류 제작").keywords.includes("의류"));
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

test("a particle never stays on half of a split word", () => {
  const words = vocabularyOf([ref("노트"), ref("여행 가방")]);
  assert.equal(understand(respace("삼성 노트북을 수리해주는 업체", words)).object?.phrase, "삼성 노트북");
  assert.equal(understand(respace("무선펜슬을수리해주는업체", words)).object?.phrase, "무선 펜슬");
});

test("how or when it is done is not what is done", () => {
  assert.equal(understand("세차 출장").core, "세차");
  assert.equal(understand("꽃 정기 배송").core, "꽃");
  assert.equal(understand("약 먹는 시간 알림 앱").core, "약");
  assert.equal(understand("혼자 사는 사람을 위한 상담").core, "상담");
});

test("a known thing is read whole, and so is what can be done with it", () => {
  for (const word of GOODS.keys()) {
    assert.equal(understand(word).core, word);
    assert.equal(understand(`안 젖는 ${word}`).core, word);
  }
  assert.deepEqual(extractKeywords("먹을 수 있는 숟가락"), ["먹을 수 있는", "숟가락"]);
});


test("an idea has to say what it is", () => {
  for (const idea of ["창업 아이템", "창업 아이텝", "창업아이템", "새로운 사업 아이디어", "앱"]) assert.ok(saysNothing(idea), idea);
  for (const word of [...GOODS.keys(), ...[...APPS.keys()].map((w) => `${w} 앱`)]) assert.ok(!saysNothing(word), word);
  for (const idea of ["무인 매장", "앱 개발", "창업 컨설팅", "브랜드 디자인"]) assert.ok(!saysNothing(idea), idea);
});

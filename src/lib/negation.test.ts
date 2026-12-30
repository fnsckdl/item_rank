import assert from "node:assert/strict";
import test from "node:test";
import { translate } from "./abroad.ts";
import { says } from "./analysis.ts";
import { respace, understand } from "./idea.ts";
import { contradicts, scoreBrands, splitBrands, type Described } from "./score.ts";
import { thingAsked } from "./variants.ts";

const read = (idea: string) => {
  const u = understand(respace(idea, new Set()));
  return [u.core, ...u.features];
};

test("a negative feature stays whole", () => {
  assert.deepEqual(read("물에 안젖는 휴지"), ["휴지", "물에 안 젖는"]);
  assert.deepEqual(read("물에안젖는휴지"), ["휴지", "물에 안 젖는"]);
  assert.deepEqual(read("물에 젖지 않는 휴지"), ["휴지", "물에 젖지 않는"]);
  assert.deepEqual(read("냄새 안 나는 쓰레기통"), ["쓰레기통", "냄새 안 나는"]);
  assert.deepEqual(read("안 매운 떡볶이"), ["떡볶이", "안 매운"]);
  assert.deepEqual(read("먼지 없는 휴지"), ["휴지", "먼지 없는"]);
  assert.deepEqual(read("대나무 안 찢어지는 휴지"), ["휴지", "대나무", "안 찢어지는"]);
  assert.deepEqual(read("소음 적은 청소기"), ["청소기", "소음 적은"]);
  assert.deepEqual(read("안마하는 의자"), ["의자", "안마"]);
  assert.deepEqual(read("길을 안내하는 로봇").at(0), "로봇");
});

test("texts say it in their own way, and the reverse does not count", () => {
  for (const t of ["물에 젖지 않습니다", "안 젖는 휴지", "방수 코팅"]) assert.ok(says(t, "물에 안 젖는"), t);
  for (const t of ["물에 잘 녹는 휴지", "물에 젖는 휴지"]) assert.ok(!says(t, "물에 안 젖는"), t);
  assert.ok(says("맵지 않은 떡볶이", "안 매운"));
  assert.ok(!says("매운 떡볶이", "안 매운"));
  for (const t of ["먼지 안나는 휴지", "먼지 날림이 적은", "먼지없는 휴지"]) assert.ok(says(t, "먼지 안 날리는"), t);
  assert.ok(!says("먼지가 많이 나는 휴지", "먼지 안 날리는"));
  assert.ok(says("소음이 적고 가볍습니다", "소음 적은"));
  assert.ok(!says("흡수력이 없습니다", "냄새 안 나는"));
  assert.ok(contradicts("먼지없는 물에잘녹는 휴지", ["물에 안 젖는"]));
  assert.ok(!contradicts("물에 잘 풀어지지 않는 휴지", ["물에 안 젖는"]));
});

test("tissue that dissolves in water is neither a match nor a rival of one that stays dry", () => {
  const u = understand("물에 안젖는 휴지");
  const category = { key: "t", name_ko: "화장지 및 키친타월", name_en: "", name_ja: null, level: 3 };
  const say = (name: string, text: string): [string, Described] => [
    name, { name, texts: [{ text, model: "M" }], questions: [{ text: "휴지 추천해 줘", mentions: 3 }] },
  ];
  const r = splitBrands(
    scoreBrands(u, category, [], [], new Map([
      say("실크 휴지 물에잘녹는", "먼지가 없습니다."), say("크리넥스", "도톰한 화장지입니다."), say("방수 휴지", "물에 젖지 않습니다."),
    ])),
    u,
  );
  assert.deepEqual([r.verdict, r.close.map((b) => b.name), r.rivals.map((b) => b.name)], ["exists", ["방수 휴지"], ["크리넥스"]]);
});

test("what is left out is never read as put in", () => {
  assert.deepEqual(read("밀가루 안 들어간 빵"), ["빵", "밀가루 안 들어간"]);
  assert.deepEqual(read("설탕 안 넣은 잼"), ["잼", "설탕 안 넣은"]);
  assert.deepEqual(read("눈물 덜 생기는 사료"), ["사료", "눈물 덜 생기는"]);
  assert.ok(says("밀가루가 안 들어간 쌀빵", "밀가루 안 들어간"));
  assert.ok(says("밀가루 없이 구운 빵", "밀가루 안 들어간"));
  assert.ok(!says("국산 밀가루로 만든 빵", "밀가루 안 들어간"));
  assert.deepEqual(thingAsked("밀가루 안 들어간 쌀빵이나 글루텐프리 빵 추천해 줘"), ["밀가루 안 들어간", "쌀빵", "글루텐프리"]);
  assert.ok(translate("밀가루 안 들어간", "en")?.includes("gluten-free"));
});

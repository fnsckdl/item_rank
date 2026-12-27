import assert from "node:assert/strict";
import test from "node:test";
import { understand, without } from "./idea.ts";
import { isKoreanOnly, telling } from "./telling.ts";

const told = (idea: string) => telling(understand(idea)).keywords;

test("words every brand would claim are not looked for", () => {
  assert.deepEqual(told("반려견 동반 펜션"), ["반려견", "펜션"]);
  assert.deepEqual(told("유명한 떡볶이 전문점"), ["떡볶이"]);
  assert.deepEqual(told("가장 좋은 무선 이어폰"), ["무선", "이어폰"]);
  assert.deepEqual(told("믿고 맡길 수 있는 어린이집"), ["어린이집"]);
});

test("words that tell what it is stay", () => {
  assert.deepEqual(told("물에 안 젖는 휴지"), ["물에 안 젖는", "휴지"]);
  assert.deepEqual(told("빨리 마르는 수건"), ["빨리 마르는", "수건"]);
  assert.deepEqual(told("먹을 수 있는 빨대"), ["먹을 수 있는", "빨대"]);
});

test("an idea never loses all it says", () => {
  assert.ok(told("장비 대여").length > 0);
  assert.ok(told("제품 추천").length > 0);
});

test("Korean places and prices are left out abroad, but not the thing itself", () => {
  const abroad = (idea: string) => without(telling(understand(idea)), isKoreanOnly).keywords;
  assert.deepEqual(abroad("서울 원룸 청소"), ["원룸", "청소"]);
  assert.deepEqual(abroad("10만원 이하 무선 이어폰"), ["무선", "이어폰"]);
  assert.ok(!isKoreanOnly("사천") && !isKoreanOnly("진주"));
});

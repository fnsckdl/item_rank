import assert from "node:assert/strict";
import { test } from "node:test";
import { genrankPage, measuredIn, mondayAfter, weekName } from "./links.ts";

test("points at the GenRank page of each edition", () => {
  // Addresses GenRank answers themselves cite.
  assert.equal(genrankPage("brand", "공임나라"), "https://www.genrank.com/ko-kr/e/%EA%B3%B5%EC%9E%84%EB%82%98%EB%9D%BC");
  assert.equal(genrankPage("question", "coffees-home-brewing-ko"), "https://www.genrank.com/ko-kr/q/coffees-home-brewing-ko");
  assert.equal(genrankPage("market", "products-food-coffee", "en"), "https://www.genrank.com/en-us/c/products-food-coffee");
});

test("says when the data was measured", () => {
  assert.equal(measuredIn("2026-12-20"), "2026년 12월 20일 주 측정");
  assert.equal(measuredIn("2026-12-06", "ja"), "2026년 12월 측정");
  assert.equal(measuredIn("unknown"), "unknown");
  assert.equal(measuredIn(null), "측정한 날 표시 없음");
});

test("names a week, and the Monday its successor is read", () => {
  assert.equal(weekName("2026-12-20"), "12월 20일 주");
  assert.equal(mondayAfter("2026-12-20"), "12월 28일 월요일");
  assert.equal(mondayAfter("2026-12-27"), "1월 4일 월요일");
});

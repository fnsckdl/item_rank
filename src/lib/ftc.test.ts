import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildRealityCheck,
  formatMan,
  matchFtcBrand,
  parseFtcRow,
  REALITY_CATEGORIES,
  shortMan,
} from "./ftc.ts";

test("parseFtcRow converts 천 원 to 만 원 and computes closure rate", () => {
  const b = parseFtcRow({
    yr: "2025",
    indutyLclasNm: "외식",
    indutyMlsfcNm: "커피",
    corpNm: "(주)테스트",
    brandNm: "컴포즈커피(COMPOSE COFFEE)",
    frcsCnt: 2649,
    newFrcsRgsCnt: 311,
    ctrtEndCnt: 20,
    ctrtCncltnCnt: 12,
    avrgSlsAmt: 271883,
    arUnitAvrgSlsAmt: 18500,
  });
  assert.ok(b);
  assert.equal(b.closed, 32);
  assert.equal(b.closeRate, 1.2);
  assert.equal(b.avgSalesMan, 27188);
  assert.equal(b.salesPerPyungMan, 1850);
  assert.equal(shortMan(b.avgSalesMan), "2.7억");
  assert.equal(formatMan(8999), "8,999만 원");
});

test("matchFtcBrand resolves aliases and parenthetical names within allowed sectors", () => {
  const list = [
    parseFtcRow({ yr: "2025", indutyLclasNm: "외식", indutyMlsfcNm: "커피", brandNm: "메가엠지씨커피(MEGA MGC COFFEE)", frcsCnt: 3325, avrgSlsAmt: 390000 })!,
    parseFtcRow({ yr: "2025", indutyLclasNm: "서비스", indutyMlsfcNm: "기타 서비스", brandNm: "CHOSIM(초심)", frcsCnt: 163, avrgSlsAmt: 90000 })!,
    parseFtcRow({ yr: "2025", indutyLclasNm: "서비스", indutyMlsfcNm: "기타 서비스", brandNm: "멘토즈", frcsCnt: 181, avrgSlsAmt: 130000 })!,
  ];
  assert.equal(matchFtcBrand("메가커피", list, ["커피"])?.brand, "메가엠지씨커피(MEGA MGC COFFEE)");
  assert.equal(matchFtcBrand("Chosim Study Cafe", list, ["기타 서비스"])?.brand, "CHOSIM(초심)");
  assert.equal(matchFtcBrand("멘토즈 스터디카페", list, ["기타 서비스"])?.brand, "멘토즈");
  assert.equal(matchFtcBrand("메가커피", list, ["세탁"]), null);
});

test("buildRealityCheck highlights high-closure vs safe lower-ranked reversal", () => {
  const spec = REALITY_CATEGORIES[0];
  const check = buildRealityCheck({
    spec,
    week: "2026-12-27",
    rows: [
      {
        aiRank: 2,
        aiName: "르하임스터디카페",
        aiSlug: "르하임스터디카페",
        ftc: parseFtcRow({ yr: "2025", indutyMlsfcNm: "기타 서비스", brandNm: "르하임스터디카페", frcsCnt: 160, newFrcsRgsCnt: 0, ctrtEndCnt: 34, avrgSlsAmt: 89996 })!,
      },
      {
        aiRank: 5,
        aiName: "멘토즈 스터디카페",
        aiSlug: "멘토즈-스터디카페",
        ftc: parseFtcRow({ yr: "2025", indutyMlsfcNm: "기타 서비스", brandNm: "멘토즈", frcsCnt: 181, newFrcsRgsCnt: 15, ctrtEndCnt: 2, avrgSlsAmt: 130000 })!,
      },
    ],
  });
  assert.ok(check);
  assert.match(check.headline, /르하임스터디카페/);
  assert.match(check.headline, /17\.5%/);
  assert.match(check.headline, /멘토즈/);
});

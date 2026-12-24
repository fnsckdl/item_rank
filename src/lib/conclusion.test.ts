import assert from "node:assert/strict";
import test from "node:test";
import { conclude, type Finding } from "./conclusion.ts";
import { particle } from "./particle.ts";

const lead = (share: number) => ({ name: "스타벅스", slug: "s", mentions: share * 100, trials: 100, share });
const at = (place: string, verdict: Finding["verdict"]) => ({ place, verdict });
const say = (korea: Finding["verdict"], abroad: Finding[] = [], share?: number) =>
  conclude({ korea, abroad, lead: share === undefined ? null : lead(share), canChange: true });

test("taken in Korea: whether one brand owns it decides the advice", () => {
  assert.match(say("exists", [], 0.12).title, /독차지한 브랜드는 없습니다/);
  assert.match(say("exists", [], 0.12).text, /스타벅스도 AI 답변의 12%/);
  assert.match(say("exists", [], 0.8).title, /조금 바꿔 보세요/);
  assert.doesNotMatch(conclude({ korea: "exists", abroad: [], lead: null, canChange: false }).title, /바꿔/);
});

test("abroad counts only when Korea has nothing the same", () => {
  assert.equal(say("none", [at("북미", "exists"), at("일본", "exists")]).title, "북미와 일본에는 있고, 한국에서는 찾지 못했습니다");
  assert.equal(say("similar", [at("북미", "none"), at("일본", "exists")]).title, "일본에는 있고, 한국에서는 찾지 못했습니다");
  assert.equal(say("none", [at("북미", "none"), at("일본", "similar")]).title, "한국, 북미, 일본 모두 똑같은 건 찾지 못했습니다");
  assert.equal(say("none").title, "한국에서 똑같은 건 찾지 못했습니다");
});

test("what was not found is never said not to exist", () => {
  for (const korea of ["none", "similar"] as const) {
    for (const abroad of [[], [at("북미", "none")], [at("북미", "exists")]]) {
      assert.match(say(korea, abroad).title, /찾지 못했습니다$/);
    }
  }
});

test("particles follow the last sound", () => {
  assert.deepEqual(["커피", "이어폰", "P31", "CMF", "Speak app"].map((w) => particle(w, "을", "를")), ["를", "을", "을", "를", "를"]);
});

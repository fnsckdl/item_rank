import assert from "node:assert/strict";
import { test } from "node:test";
import { factOf, type Found } from "./finding.ts";

const at = (verdict: Found["verdict"]): Found => ({ verdict, brands: [], total: 0, quote: null, week: null });

test("says where an idea is and where it was not found", () => {
  const fact = (ko: Found["verdict"], en: Found["verdict"], ja: Found["verdict"]) =>
    factOf({ places: { ko: at(ko), en: at(en), ja: at(ja) } });
  assert.equal(fact("similar", "exists", "exists"), "북미와 일본에는 있는데, 한국에서는 비슷한 것만 나왔습니다");
  assert.equal(fact("exists", "none", "similar"), "한국에는 있는데, 북미와 일본에서는 똑같은 걸 찾지 못했습니다");
  assert.equal(fact("exists", "exists", "exists"), "한국, 북미, 일본에 모두 이미 있습니다");
  assert.equal(fact("none", "none", "none"), "한국, 북미, 일본에서 똑같은 걸 찾지 못했습니다");
});

test("leaves out a place that could not be looked at", () => {
  assert.equal(factOf({ places: { ko: at("exists"), en: at(null), ja: null } }), "한국에 이미 있습니다");
  assert.equal(factOf({ places: { ko: at(null), en: null, ja: null } }), "아직 확인하지 못했습니다");
});

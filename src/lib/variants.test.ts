import assert from "node:assert/strict";
import test from "node:test";
import type { QuestionResult } from "./genrank.ts";
import { understand } from "./idea.ts";
import { thingAsked, variantsOf } from "./variants.ts";

test("the thing asked for is left when the asking and the praise go", () => {
  const cases: [string, string][] = [
    ["디카페인 커피 브랜드 중에 맛있는 거 추천해 줘", "디카페인 커피"],
    ["홈카페용으로 가장 좋은 커피는?", "홈카페 커피"],
    ["마케팅 카피에 가장 좋은 AI 도구는?", "마케팅 카피 AI 도구"],
    ["운동할 때 끼기 좋은 이어폰 추천해 줘", "운동 이어폰"],
    ["먼지 안 날리는 두루마리 휴지 추천해 줘", "먼지 안 날리는 두루마리 휴지"],
    ["수리비가 합리적인 자동차 정비소는 어디인가요?", "수리비 자동차 정비소"],
    ["공식 서비스센터 말고 믿을 만한 사설 정비소 추천해 줘", "사설 정비소"],
    ["가장 좋은 커피 브랜드는?", "커피"],
  ];
  for (const [question, thing] of cases) assert.equal(thingAsked(question).join(" "), thing, question);
});

const asked = (text: string, mentions: number): QuestionResult => ({
  question: { slug: text, text }, week_start: "2026-12-20", models: [], responses: [],
  cells_4w: { from_week: "", to_week: "", cells: [{ model_id: "m", entity_id: "e", trials: 100, mentions }] },
  entities: [{ id: "e", slug: "e", name: "1위" }],
});

test("directions come least taken first, without the idea itself", () => {
  const found = variantsOf(
    understand("무선 이어폰"),
    [asked("무선 이어폰 추천해 줘", 10), asked("운동할 때 끼기 좋은 이어폰 추천해 줘", 77), asked("수면용 이어폰 추천해 줘", 20), asked("가장 좋은 이어폰은?", 5)],
    new Map(),
  );
  assert.deepEqual(found.map((v) => [v.name, v.openness]), [["수면 이어폰", "open"], ["운동 이어폰", "held"]]);
});

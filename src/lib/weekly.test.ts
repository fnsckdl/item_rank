import assert from "node:assert/strict";
import { test } from "node:test";
import { standings } from "./analysis.ts";
import type { QuestionResult, Ranking } from "./genrank.ts";
import { understand } from "./idea.ts";
import { describeAll, scoreBrands } from "./score.ts";
import { beforeLatest, latestChanges, type Change } from "./weekly.ts";

const WEEK = "2026-12-20";
type Answers = string[][];

/** A question from its weeks of answers, the latest last. An answer is the brands one model named. */
function question(text: string, ...weeks: Answers[]): QuestionResult {
  const brands = [...new Set(weeks.flat(2))];
  const models = [...new Set(weeks.flatMap((answers) => answers.map((_, i) => `m${i}`)))];
  const entity = (name: string) => ({ id: name, slug: name, name });
  return {
    question: { slug: text, text },
    week_start: WEEK,
    models: models.map((model_id) => ({ model_id, name: model_id })),
    responses: (weeks.at(-1) ?? []).map((names, i) => ({
      model_id: `m${i}`,
      response_text: names.join("\n"),
      entities: names.map((name, at) => ({ ...entity(name), rank: at + 1 })),
      status: "ok" as const,
    })),
    cells_4w: {
      from_week: "2026-11-29",
      to_week: WEEK,
      cells: models.flatMap((model_id, i) =>
        brands.map((entity_id) => ({
          model_id,
          entity_id,
          trials: weeks.filter((answers) => answers[i]).length,
          mentions: weeks.filter((answers) => answers[i]?.includes(entity_id)).length,
        })),
      ),
    },
    entities: brands.map(entity),
  };
}

const ranked = (name: string, rank: number, previous_rank: number | null): Ranking => ({ id: name, slug: name, name, rank, previous_rank, score: 1 });

/** What the week changed for 무선 이어폰. */
function changes(results: QuestionResult[], rankings: Ranking[] = [], week = WEEK): Change[] {
  const understanding = understand("무선 이어폰");
  const market = { key: "audio", name_ko: "오디오 및 헤드폰", name_en: "", name_ja: null, level: 3 };
  const brands = scoreBrands(understanding, market, rankings, [], describeAll(results));
  return latestChanges({ brands, understanding, results, ranking: { week_start: week, rankings }, asked: ASKED }).changes;
}

const ASKED = "무선 이어폰 추천해 줘";
const same: Answers = [["버즈"], ["버즈"]];
const names = (change?: Change) => change && "brands" in change && change.brands.map((b) => b.name);

test("without its latest answers a question is as the weeks before left it", () => {
  const weeks: Answers[] = [[["가", "나"], ["가"], ["다"]], [["나"], ["가"]], [["가"], ["나"]]];
  const latest: Answers = [["나", "라"], ["나"]];
  assert.deepEqual(standings(beforeLatest(question(ASKED, ...weeks, latest))), standings(question(ASKED, ...weeks)));
});

test("the same answers as before are nothing new", () => {
  assert.deepEqual(changes([question(ASKED, same, same, same, same)]), []);
});

test("a brand is new when neither the weeks before nor the last ranking had it", () => {
  const results = [
    question(ASKED, same, same, same, [["버즈", "새로"], ["버즈", "돌아온", "순위에 있던"]]),
    question("운동용 이어폰 추천해 줘", [["돌아온"]], same, same, same),
  ];
  const [change, ...rest] = changes(results, [ranked("순위에 있던", 40, 38), ranked("새로", 90, null)]);
  assert.equal(change.kind, "joined");
  assert.deepEqual(names(change), ["새로"]);
  assert.deepEqual(rest, []);
});

test("every new brand is told, since the list counts them", () => {
  const many = ["하나", "둘", "셋", "넷", "다섯"];
  const [change] = changes([question(ASKED, same, same, same, [["버즈", ...many], ["버즈", ...many]])]);
  assert.deepEqual([...(names(change) || [])].sort(), [...many].sort());
});

test("the first brand to be the idea is told as such", () => {
  const before: Answers = [["헤드폰"], ["헤드폰"]];
  const results = [question("헤드폰 추천해 줘", before, before, before, before), question(ASKED, [[], []], [[], []], [[], []], [["버즈"], []])];
  const [change] = changes(results);
  assert.deepEqual(change, { kind: "verdict", from: "none", to: "exists", brands: [{ name: "버즈", slug: "버즈" }] });
});

test("nothing is new in a question asked for the first time", () => {
  assert.deepEqual(changes([question(ASKED, [["버즈"], ["소니"]])]), []);
});

test("a climb into the top ten counts, a place or two does not", () => {
  const all = [["버즈", "소니", "앤커"]];
  const rankings = [ranked("버즈", 6, 11), ranked("소니", 9, 11), ranked("앤커", 12, 40)];
  const results = [question(ASKED, all, all, all, all)];
  assert.deepEqual(changes(results, rankings), [
    { kind: "climbed", brands: [{ name: "버즈", slug: "버즈", from: 11, to: 6 }] },
  ]);
  assert.deepEqual(changes(results, rankings, "2026-12-13"), [], "a ranking of another week is not this week's");
});

test("the leader changes when overtaken, not when the first place is shared", () => {
  const [a, b]: Answers = [["버즈"], ["소니"]];
  const both = ["버즈", "소니"];
  const week = (...answers: Answers) => answers;
  // 버즈 6 and 소니 5 of 9 before, then 소니 alone in all three.
  const before = [week(both, a, b), week(both, a, []), week(both, a, b)].map((w) => w.map((x) => [...x]));
  const overtaken = changes([question(ASKED, ...before, week(b, b, b))]);
  assert.deepEqual(overtaken.find((c) => c.kind === "leader"), {
    kind: "leader", from: { name: "버즈", slug: "버즈" }, to: { name: "소니", slug: "소니" },
  });
  const level = changes([question(ASKED, week(a, b), week(a, b), week(a, b), week(b, a))]);
  assert.deepEqual(level, []);
});

test("the leader's share is told when it moved by more than an answer or two", () => {
  const all: Answers = [["버즈"], ["버즈"], ["버즈"], ["버즈"]];
  const few: Answers = [["버즈"], [], [], []];
  assert.deepEqual(changes([question(ASKED, all, all, all, few)]), [{ kind: "share", from: 100, to: 81 }]);
  assert.deepEqual(changes([question(ASKED, all, all, all, [["버즈"], ["버즈"], ["버즈"], []])]), []);
});

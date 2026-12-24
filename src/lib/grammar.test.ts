import assert from "node:assert/strict";
import test from "node:test";
import { says } from "./analysis.ts";
import { respace, understand } from "./idea.ts";

const read = (idea: string) => understand(respace(idea, new Set())).keywords.join(" / ");

test("ideas are read by their grammar, the thing itself last", () => {
  const cases: [string, string][] = [
    ["빨리 마르는 수건", "빨리 마르는 / 수건"],
    ["스스로 접히는 우산", "스스로 접히는 / 우산"],
    ["반려견 산책을 대신 해주는 사람을 찾는 앱", "반려견 / 산책"],
    ["외국인 유학생에게 방을 구해주는 업체", "외국인 / 유학생 / 방"],
    ["손 안 대고 여는 쓰레기통", "손 안 대고 여는 / 쓰레기통"],
    ["혼자 사는 노인에게 안부 전화를 걸어주는 서비스", "혼자 사는 / 노인 / 안부 / 전화"],
    ["남은 반찬을 이웃과 나누는 앱", "남은 / 이웃 / 반찬"],
    ["시각장애인을 위한 요리책", "시각장애인 / 요리책"],
    ["폐업한 가게의 주방기기를 사고파는 플랫폼", "폐업 / 주방기기"],
    ["코골이를 줄여주는 베개", "코골이 / 베개"],
    ["자전거를 대신 세차해주는 업체", "자전거 / 세차"],
    ["곰팡이 안 생기는 욕실 매트", "곰팡이 안 생기는 / 욕실 / 매트"],
    ["전기 없이 쓰는 선풍기", "전기 없는 / 선풍기"],
    ["못 쓰는 커피 찌꺼기로 만든 화분", "못 쓰는 / 커피 / 찌꺼기 / 화분"],
    ["아이 등하원을 도와주는 업체", "아이 / 등하원"],
    ["휠체어가 들어가는 식당을 찾아주는 지도", "휠체어 / 식당 / 지도"],
    ["허리가 안 아픈 의자", "허리가 안 아픈 / 의자"],
    ["시골 빈집을 고쳐주는 회사", "시골 / 빈집 / 수리"],
    ["쌀로만든빵", "쌀 / 빵"],
    ["빨리마르는수건", "빨리 마르는 / 수건"],
  ];
  for (const [idea, expected] of cases) assert.equal(read(idea), expected, idea);
});

test("a job is known by its grammar, not only from the list", () => {
  const u = understand("자전거를 세차해주는 업체");
  assert.deepEqual([u.core, u.isJob, u.object?.phrase], ["세차", true, "자전거"]);
});

test("a described feature matches in any ending, but not its denial", () => {
  for (const t of ["금방 마른다", "빨리 말라서 좋습니다.", "빠르게 마르는 수건"]) assert.ok(says(t, "빨리 마르는"), t);
  for (const t of ["빨리 마르지 않는다", "흡수가 빨리 된다", "마르는 데 오래 걸린다"]) assert.ok(!says(t, "빨리 마르는"), t);
  assert.ok(says("버튼을 누르면 자동으로 접혀요", "스스로 접히는"));
});

import assert from "node:assert/strict";
import test from "node:test";
import { editionsToRead, isSundayInKorea } from "./editions.ts";

const run = (week_start: string, status = "completed", scope = "national") => ({ week_start, status, scope });

test("a new edition is read from Monday, not on the Sunday it comes out", () => {
  const runs = [run("2026-12-27"), run("2026-12-20"), run("2026-12-13")];
  assert.deepEqual(editionsToRead(runs, new Date("2026-12-27T12:00:00+09:00")), ["2026-12-20", "2026-12-13"]);
  assert.deepEqual(editionsToRead(runs, new Date("2026-12-28T00:30:00+09:00")), ["2026-12-27", "2026-12-20"]);
});

test("Sunday is Sunday in Korea, wherever the server is", () => {
  assert.equal(isSundayInKorea(new Date("2026-12-26T15:00:00Z")), true);
  assert.equal(isSundayInKorea(new Date("2026-12-27T14:59:00Z")), true);
  assert.equal(isSundayInKorea(new Date("2026-12-27T15:00:00Z")), false);
});

test("runs still going, failed or regional do not count", () => {
  const runs = [run("2026-12-20", "running"), run("2026-12-13", "failed"), run("2026-12-13", "completed", "regional"), run("2026-12-06")];
  assert.deepEqual(editionsToRead(runs, new Date("2026-12-24T12:00:00+09:00")), ["2026-12-06"]);
  assert.deepEqual(editionsToRead([], new Date()), []);
});

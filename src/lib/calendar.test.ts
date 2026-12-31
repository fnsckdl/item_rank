import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarFile, googleCalendar, nextMonday } from "./calendar.ts";

test("finds the Monday to come, by the days of Korea", () => {
  const day = (now: string) => nextMonday(new Date(now)).toISOString();
  assert.equal(day("2026-12-31T03:00:00Z"), "2027-01-04T00:00:00.000Z");
  assert.equal(day("2027-01-03T14:59:00Z"), "2027-01-04T00:00:00.000Z"); // Sunday night
  assert.equal(day("2027-01-03T15:00:00Z"), "2027-01-11T00:00:00.000Z"); // already Monday
});

test("writes a calendar file that programs can read", () => {
  const page = `https://example.com/item?q=${"%EA%B0%90".repeat(20)}`;
  const file = calendarFile("감자빵, 큰 것; 하나", page, new Date("2026-12-31T03:00:00Z"));
  assert.ok(file.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
  const whole = file.replaceAll("\r\n ", "");
  assert.match(whole, /DTSTART:20270104T000000Z\r\nDTEND:20270104T001000Z\r\nRRULE:FREQ=WEEKLY;BYDAY=MO/);
  assert.match(whole, /SUMMARY:감자빵\\, 큰 것\\; 하나: /);
  assert.ok(whole.includes(`URL:${page}\r\n`));
});

test("repeats every week in Google Calendar too", () => {
  const url = new URL(googleCalendar("감자빵", "https://example.com", new Date("2026-12-31T03:00:00Z")));
  assert.equal(url.searchParams.get("dates"), "20270104T000000Z/20270104T001000Z");
  assert.equal(url.searchParams.get("recur"), "RRULE:FREQ=WEEKLY;BYDAY=MO");
});

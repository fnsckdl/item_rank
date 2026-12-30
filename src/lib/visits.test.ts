import assert from "node:assert/strict";
import test from "node:test";
import { IDEAS_AN_HOUR, mayLook, visitorOf } from "./visits.ts";

test("one visitor is stopped after many ideas in an hour, the others are not", () => {
  for (let i = 0; i < IDEAS_AN_HOUR; i++) assert.ok(mayLook("a", `아이템 ${i}`, 0));
  assert.ok(!mayLook("a", "하나 더", 1000));
  assert.ok(mayLook("a", "아이템 0", 1000)); // already looked for
  assert.ok(mayLook("b", "하나 더", 1000));
  assert.ok(mayLook("a", "하나 더", 2 * 60 * 60 * 1000));
});

test("the visitor is the first address, and nobody without one", () => {
  assert.equal(visitorOf(new Headers({ "x-forwarded-for": "1.2.3.4, 5.6.7.8" })), "1.2.3.4");
  assert.equal(visitorOf(new Headers()), null);
});

test("one's own computer is not counted, whatever way it is written", () => {
  for (const own of ["::1", "127.0.0.1", "::ffff:127.0.0.1"]) {
    assert.equal(visitorOf(new Headers({ "x-forwarded-for": own })), null);
  }
  assert.equal(visitorOf(new Headers({ "x-forwarded-for": "203.0.113.7" })), "203.0.113.7");
});

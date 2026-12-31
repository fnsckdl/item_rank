import assert from "node:assert/strict";
import { test } from "node:test";
import { firstLook, messageOf, questionsFor, type Seen } from "./steps.ts";

const at = (place: Seen["place"], verdict: Seen["verdict"], ...names: string[]): Seen => ({
  place,
  verdict,
  brands: names.map((name) => ({ name })),
});

test("looks first at the same thing, in Korea before abroad", () => {
  const first = (...seen: Seen[]) => firstLook(seen)?.brand.name;
  assert.equal(first(at("ko", "exists", "가"), at("en", "exists", "A")), "가");
  assert.equal(first(at("ko", "similar", "가"), at("en", "exists", "A")), "A");
  assert.equal(first(at("ko", "similar", "가"), at("en", "similar", "A")), "가");
  assert.equal(first(at("ko", "none"), at("ja", "none", "あ")), undefined);
  assert.equal(first(at("ko", null, "가")), undefined);
});

test("offers the Korean brands as answers", () => {
  const brands = ["가", "나", "다", "라"].map((name) => ({ name }));
  assert.match(questionsFor("감자빵", brands)[1], /예: 가, 나, 다, 그냥 참았다/);
  assert.doesNotMatch(questionsFor("감자빵", [])[1], /예:/);
  assert.match(messageOf(questionsFor("감자빵", [])), /\n1\. .*감자빵.*\n2\. /);
});

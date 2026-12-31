import assert from "node:assert/strict";
import { test } from "node:test";
import { brandPath, decodeSlug, featuredSlugs, questionPath, roomHeadline } from "./pages.ts";

test("decodeSlug decodes UTF-8 Korean slugs and tolerates malformed sequences", () => {
  assert.equal(decodeSlug("%EC%97%AC%EB%B3%B4%EC%95%BC"), "여보야");
  assert.equal(decodeSlug("already-plain"), "already-plain");
  assert.equal(decodeSlug("%E0%A4%A"), "%E0%A4%A");
});

test("internal path helpers percent-encode Korean slugs", () => {
  assert.equal(brandPath("여보야"), "/brand/%EC%97%AC%EB%B3%B4%EC%95%BC");
  assert.equal(questionPath("dating-apps-divorced-40s-50s"), "/question/dating-apps-divorced-40s-50s");
});

test("roomHeadline reflects open, contested, and held shares", () => {
  assert.match(roomHeadline(0.21).title, /자리가 많이 남아/);
  assert.match(roomHeadline(0.48).title, /틈새가 있습니다/);
  assert.match(roomHeadline(0.82).title, /강하게 자리를 잡은/);
});

test("featuredSlugs collects unique Korean brands and questions from snapshots", () => {
  const { brands, questions } = featuredSlugs(
    [
      {
        idea: "시니어 데이팅 앱",
        market: { key: "software-social-dating", name: "데이팅 앱" },
        places: {
          ko: { verdict: "similar", brands: [{ name: "Tinder", slug: "tinder-2" }], total: 1, quote: null, week: "2026-12-27" },
          en: null,
          ja: null,
        },
        direction: null,
        advice: [
          {
            kind: "variant",
            title: "40대 50대 돌싱 만남 앱",
            name: "40대 50대 돌싱 만남 앱",
            question: { text: "질문", slug: "q-ko", language: "ko" },
            lead: { name: "여보야", slug: "여보야", share: 50 },
            against: null,
            wanted: false,
            abroad: [],
            near: null,
          },
          {
            kind: "abroad",
            title: "해외 방향",
            name: "해외 방향",
            question: { text: "English?", slug: "q-en", language: "en" },
            lead: null,
            against: null,
            wanted: false,
            abroad: [],
            near: null,
          },
        ],
        week: "2026-12-27",
        change: null,
      },
    ],
    [],
  );
  assert.deepEqual(brands, ["tinder-2", "여보야"]);
  assert.deepEqual(questions, ["q-ko"]);
});

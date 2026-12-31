import assert from "node:assert/strict";
import { test } from "node:test";
import {
  abroadOnlyForField,
  INTEREST_FIELDS,
  isDirectionQuestion,
  pickFieldDirections,
  selectFieldQuestions,
} from "./field.ts";
import type { Question, QuestionResult } from "./genrank.ts";

const q = (slug: string, text: string, score: number, basis: "combined" | "estimate_only" = "combined"): Question => ({
  id: slug,
  slug,
  text,
  status: "active",
  rank: { score, basis },
});

const result = (slug: string, text: string, category: string, mentions: number, brand = "1위 브랜드"): QuestionResult => ({
  question: { slug, text, categories: [category] },
  week_start: "2026-12-27",
  models: [],
  responses: [],
  cells_4w: { from_week: "", to_week: "", cells: [{ model_id: "m", entity_id: "e", trials: 100, mentions }] },
  entities: [{ id: "e", slug: "lead", name: brand }],
});

test("direction question filter keeps concrete niches and drops generic or free asks", () => {
  assert.equal(isDirectionQuestion("홈카페용으로 가장 좋은 커피는?"), true);
  assert.equal(isDirectionQuestion("노견이랑 산책하기 좋은 개모차 추천해 줘"), true);
  assert.equal(isDirectionQuestion("무료로 들을 수 있는 코딩 부트캠프 추천해 줘"), false);
  assert.equal(isDirectionQuestion("국비지원 코딩 부트캠프 추천해 줘"), false);
  assert.equal(isDirectionQuestion("가성비 좋은 블루투스 이어폰 추천해 줘"), false);
  assert.equal(isDirectionQuestion("가성비 좋은 스키나 스노보드 장비는?"), false);
  assert.equal(isDirectionQuestion("가장 좋은 AI 이미지 생성 도구는?"), false);
  assert.equal(isDirectionQuestion("가장 좋은 커피는?"), false);
});

test("selectFieldQuestions spreads picks across sub-markets and prefers search-backed interest", () => {
  const list = [
    q("food-coffee-1", "홈카페용으로 가장 좋은 커피는?", 90, "combined"),
    q("food-coffee-2", "산미 적고 고소한 원두 추천해 줘", 85, "combined"),
    q("food-snacks-1", "건강 챙기는 사람에게 좋은 스낵 브랜드는?", 70, "combined"),
    q("food-frozen-1", "아이들 간식으로 좋은 아이스크림 추천해 줘", 60, "estimate_only"),
    q("food-bread-1", "식사 대용으로 먹기 좋은 통밀빵 추천해 줘", 80, "combined"),
  ];
  const picked = selectFieldQuestions(list, 3);
  assert.deepEqual(
    picked.map((p) => p.slug),
    ["food-coffee-1", "food-bread-1", "food-snacks-1"],
  );
});

test("pickFieldDirections prefers distinct markets, low share, high interest, and adds contrast and abroad data", () => {
  const markets = new Map([
    ["products-food-coffee", { key: "products-food-coffee", name_ko: "커피" }],
    ["products-food-snacks", { key: "products-food-snacks", name_ko: "스낵" }],
    ["products-food-breakfast", { key: "products-food-breakfast", name_ko: "아침식사 식품" }],
  ]);
  const abroadMarkets = {
    en: new Map([
      ["products-food-coffee", { key: "products-food-coffee", brands: 45, leaders: [{ id: "1", slug: "sbux", name: "Starbucks", score: 1 }] }],
    ]),
    ja: new Map([
      ["products-food-coffee", { key: "products-food-coffee", brands: 30, leaders: [{ id: "2", slug: "ucc", name: "UCC", score: 1 }] }],
    ]),
  };
  const results = [
    result("coffee-home", "홈카페용으로 가장 좋은 커피는?", "products-food-coffee", 15, "헤베커피"),
    result("coffee-drip", "캠핑할 때 마시기 좋은 드립백 커피 추천해 줘", "products-food-coffee", 18, "모모스"),
    result("coffee-capsule", "직장인 사무실용 캡슐 커피 추천해 줘", "products-food-coffee", 85, "네스프레소"),
    result("snacks-health", "건강 챙기는 사람에게 좋은 스낵 브랜드는?", "products-food-snacks", 27, "마이노멀"),
    result("breakfast-shake", "아침 식사 대용으로 먹기 좋은 셰이크 추천해 줘", "products-food-breakfast", 25, "플라이밀"),
  ];
  const picked = pickFieldDirections({
    results,
    interest: new Map([
      ["coffee-home", 75],
      ["breakfast-shake", 54],
      ["snacks-health", 20],
    ]),
    markets,
    abroadMarkets,
    fallbackMarket: { key: "products-food", name: "식품" },
  });

  assert.equal(picked.length, 3);
  // Three distinct markets, not two coffee directions
  assert.deepEqual(
    picked.map((d) => d.market.key),
    ["products-food-coffee", "products-food-breakfast", "products-food-snacks"],
  );
  assert.equal(picked[0].wanted, true);
  assert.equal(picked[0].against?.share, 85);
  assert.deepEqual(
    picked[0].abroad.map((a) => `${a.language}:${a.brand.name}`),
    ["en:Starbucks", "ja:UCC"],
  );
});

test("abroadOnlyForField matches the field prefixes", () => {
  const home = INTEREST_FIELDS.find((f) => f.id === "home")!;
  const found = abroadOnlyForField(home, [
    { key: "services-health-physical-therapy", name: "물리치료 클리닉", places: [] },
    { key: "services-home-tree", name: "수목 관리업체", places: [] },
  ]);
  assert.equal(found?.key, "services-home-tree");
});

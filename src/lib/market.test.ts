import assert from "node:assert/strict";
import test from "node:test";
import type { Category, Entity } from "./genrank.ts";
import { APPS, GOODS, sameAs } from "./goods.ts";
import { extractKeywords, respace, understand, vocabularyOf } from "./idea.ts";
import { isMarketOf, matchList, matchNames, matchNear, rankCategories, wholeWord } from "./market.ts";

const category = (key: string, score = 0, brands = 10): Category => ({
  key, name_ko: key, name_en: key, name_ja: null, level: 3,
  parent_key: null, questions: 1, regional_questions: 0, brands, leaders: [], match: { kind: "name", score },
});
/** A market known by its name; its key only has to look like one of GenRank's. */
const named = (name: string) => ({ ...category(name), key: `m-${name}` });
const entity = (id: string, score: number, keys: string[]): Entity => ({
  id, slug: id, name: id, type: "brand", aliases: [], website: null,
  categories: keys.map((key) => ({ key, name_ko: key, name_en: key, name_ja: null, level: 3 })),
  match: { kind: "semantic", score },
});

// Every market our lists name, and none of GenRank's names: what the lists say by themselves.
const LISTED = [...new Set([...GOODS.values(), ...APPS.values()].flatMap((g) => g.markets))].map((key) => category(key));
const vocabulary = vocabularyOf([]);
const marketsOf = (idea: string) => {
  const spaced = respace(idea, vocabulary);
  return rankCategories(matchList(spaced, understand(spaced), LISTED), [], spaced).map((c) => c.key);
};
const leads = (cases: [string, string][]) => {
  for (const [idea, market] of cases) assert.equal(marketsOf(idea)[0], market, idea);
};

test("matchNames scores the whole name, then a word of it, never a part", () => {
  const list = ["보험", "보험 대리점", "펫보험", "시계"].map((name) => category(name));
  const [{ categories }] = matchNames(["보험"], list);
  assert.deepEqual(categories.map((c) => [c.key, c.match?.score]), [["보험", 1], ["보험 대리점", 0.7]]);
  assert.deepEqual(matchNames(["동화"], [category("자동화 도구")])[0].categories, []);
  assert.deepEqual(matchNames(["차"], [category("자동차"), category("차")])[0].categories.map((c) => c.key), ["차"]);
});

test("a word many markets share names none of them", () => {
  assert.deepEqual(matchNames(["도구", "전기"], [category("DevOps 도구"), category("전기 및 회고록")]), []);
});

test("an action word alone does not place an idea in a category", () => {
  const list = ["파일 공유", "밀키트", "구독 박스"].map(named);
  const top = (idea: string) => rankCategories(matchNames(extractKeywords(idea), list), [], idea).map((c) => c.name_ko);
  assert.deepEqual(top("주차장 공유"), []);
  const software = { ...category("파일 공유"), key: "software-files" };
  assert.deepEqual(rankCategories(matchNames(["주차장", "공유"], [software]), [], "주차장 공유 플랫폼"), []);
  assert.deepEqual(top("밀키트 구독"), ["밀키트"]);
});

test("an app is placed by what it does once its subject is known", () => {
  const list = [named("치과"), { ...category("병원 예약 앱"), key: "software-booking" }];
  assert.equal(rankCategories(matchNames(["치과", "예약"], list), [], "치과 예약 플랫폼")[0].key, "software-booking");
  assert.equal(rankCategories(matchNames(["치과", "예약"], list), [], "치과 예약")[0].name_ko, "치과");
});

test("rankCategories prefers software when the idea is an app", () => {
  const results = [{ query: "치과", categories: [category("services-dental", 1), category("software-booking", 0.6)] }];
  assert.equal(rankCategories(results, [], "치과 예약 플랫폼")[0].key, "software-booking");
  assert.equal(rankCategories(results, [], "치과")[0].key, "services-dental");
});

test("rankCategories adds up evidence and skips what is no market", () => {
  const ranked = rankCategories(
    [
      { query: "보험", categories: [category("empty-one", 1, 0), category("broad-one", 0.5), category("products", 1), category("animals-dogs", 1)] },
      { query: "치과 예약", categories: [category("specific-one", 0.42)] },
    ],
    [entity("a", 0.7, ["specific-one"])],
  );
  assert.deepEqual(ranked.map((c) => c.key), ["specific-one", "broad-one"]);
});

test("the core decides the market", () => {
  const list = ["강아지", "커피"].map(named);
  const idea = "강아지똥으로 만드는 커피";
  assert.equal(rankCategories(matchNames(extractKeywords(idea), list), [], idea)[0].key, "m-커피");
});

test("휴지 belongs with 화장지, not with 물티슈", () => {
  const list = ["기저귀 및 물티슈", "화장지 및 키친타월"].map(named);
  const idea = "물에 안 젖는 휴지";
  assert.deepEqual(rankCategories(matchNames(extractKeywords(idea), list), [], idea).map((c) => c.name_ko), ["화장지 및 키친타월"]);
});

test("an everyday thing leads to the market it is sold in", () => {
  leads([
    ["젖지않은 빨대", "products-home-tableware"],
    ["옥수수빨대", "products-home-tableware"],
    ["안 뒤집히는 우산", "products-fashion-accessories"],
    ["피자빵", "places-cafes"],
    ["쌀과자", "products-food-snacks"],
    ["고양이털패딩", "products-fashion-outerwear"],
    ["옷가게", "products-fashion-casual"],
    ["치킨집", "services-restaurant-brands"],
  ]);
  // No 유자, 머리, 라이브, 데이트, 그림 or 가지.
  for (const word of ["소유자", "우두머리", "드라이브", "업데이트", "그림자", "나뭇가지"]) assert.deepEqual(marketsOf(word), [], word);
});

test("what it is made for can move a thing to another market", () => {
  leads([
    ["강아지 우산", "products-pets-walking"],
    ["어린이 침대", "products-baby-nursery"],
    ["캠핑 의자", "products-sports-camping"],
    ["차량용 청소기", "products-vehicles-accessories"],
    ["강아지 미용실", "services-pets-grooming"],
    ["강아지 빵", "products-pets-dog-food"],
    ["유모차 커버", "products-baby-strollers"],
    ["반려견 유모차", "products-pets-walking"],
    ["소아 치과", "services-health-pediatrics"],
    ["중고 노트북", "software-ecommerce-secondhand"],
  ]);
  // Who comes along does not change where people eat.
  assert.equal(marketsOf("반려견 동반 카페")[0], marketsOf("동네 카페")[0]);
});

test("work belongs to whoever does it to that thing", () => {
  leads([
    ["무선 펜슬을 수리해주는 업체", "services-home-appliance-repair"],
    ["차 수리", "services-auto-repair"],
    ["가방 수선", "services-home-laundry"],
    ["자동차 실내 청소", "services-auto-wash"],
    ["이유식 배달", "services-food"],
    ["꽃배달", "services-events-florists"],
    ["커피 구독", "services-subscription"],
    ["고양이 돌봄", "services-pets-boarding"],
    ["피아노 레슨", "services-education-music"],
    ["요리 수업", "services-education"],
    ["차 견인", "services-auto-repair"],
  ]);
  // A golf teacher has no golf clubs for rivals.
  assert.deepEqual(marketsOf("골프 레슨"), ["services-fitness-golf"]);
});

test("where or by what it is done is no market of its own", () => {
  leads([
    ["임플란트 치과", "services-health-implant"],
    ["꽃 자판기", "services-events-florists"],
    ["소송 비용 계산기", "services-legal"],
    ["신용대출 은행", "services-financial-loans"],
  ]);
});

test("a shop, a lesson, advice and a recipe belong with what they are about", () => {
  leads([
    ["DIY 아기용품 쇼핑몰", "products-baby"],
    ["엑셀 학원", "services-education"],
    ["수학 지도", "services-education-math"],
    ["도시 지도", "software-lifestyle-navigation"],
    ["탈모 컨설팅", "services-health-hair-transplant"],
    ["미용실 창업 컨설팅", "services-professional-consulting"],
    ["화장품 레시피", "products-beauty-skincare"],
    ["이유식 레시피", "content-recipes"],
    ["사무실 임대", "services-realestate-agents"],
    ["신발 튜닝", "services-home-laundry"],
    ["오토바이 튜닝", "services-auto-repair"],
  ]);
});

test("what is bought is no treatment, and who comes along changes no journey", () => {
  leads([
    ["피부관리 제품", "products-beauty-skincare"],
    ["피부관리", "services-beauty-skincare"],
    ["화초 영양제", "products-home-garden"],
    ["반려견 동반 펜션", "places-accommodations"],
    ["강아지와 함께 가는 여행", "services-travel-booking"],
    ["중고 자전거 매매", "software-ecommerce-secondhand"],
  ]);
});

test("the thing itself leads, whatever else is said of it", () => {
  leads([
    ["안전 교육 동화책", "content-books-children"],
    ["플라스틱 대신 종이로 만든 빨대", "products-home-tableware"],
    ["양념 판매 및 레시피 제공", "products-food-condiments"],
    ["외국인 관광객 짐 배송", "services-logistics-courier"],
    ["순두부찌개 가게", "places-dining-korean"],
    ["헬스장 회원 관리 앱", "software-industry-booking"],
  ]);
  // Better no market than a wrong one.
  for (const idea of ["구멍갈파래 바이오 소재", "철강 원자재"]) assert.deepEqual(marketsOf(idea), [], idea);
});

test("a market the idea names in so many words is its market", () => {
  const social = { ...category("software-marketing-social"), name_ko: "소셜 미디어 관리 도구" };
  const gear = { ...category("products-sports-water"), name_ko: "수상 스포츠 장비" };
  const first = (idea: string) => matchList(idea, understand(idea), [social, gear]).find((m) => m.listed! >= 1)?.categories[0].key;
  assert.equal(first("소셜 미디어 관리 앱"), "software-marketing-social");
  assert.equal(first("수상 스포츠 체험"), undefined); // buys no gear yet
});

test("what is asked of AI competes with AI", () => {
  leads([
    ["AI로 그림 그려 주는 앱", "software-ai-image"],
    ["그림 그리는 앱", "software-creative-drawing"],
  ]);
  assert.ok(!marketsOf("AI스피커").some((key) => key.startsWith("software-")));
});

test("a market whose name says most of the idea comes first", () => {
  const named = (key: string, name_ko: string) => ({ ...category(key), name_ko });
  const list = [
    named("products-office-notebooks", "노트 및 다이어리"), named("services-fitness-golf", "골프연습장 및 스크린골프"),
    named("services-home-remodeling", "인테리어 및 리모델링 업체"), named("services-auto-glass", "자동차 유리 전문점"),
    named("services-home-windows", "창호 교체업체"),
  ];
  for (const [idea, key] of [
    ["실내 스크린골프 연습장", "services-fitness-golf"], ["자동차 유리 복원 업체", "services-auto-glass"], ["노후 창호 교체 업체", "services-home-windows"],
  ]) {
    const u = understand(idea);
    const all = list.map((c) => ({ ...c, match: { kind: "name" as const, score: 0.5 } }));
    assert.equal(rankCategories([...matchList(idea, u, list), { query: u.core!, categories: all }], [], idea)[0].key, key, idea);
  }
});

test("a thing with a market of its own is not left in the wider one", () => {
  const list = [{ ...category("products-fashion-shoes"), name_ko: "신발 및 스니커즈" }, { ...category("products-fashion-sandals"), name_ko: "샌들과 슬리퍼" }];
  const u = understand("발 편한 슬리퍼");
  const found = rankCategories([...matchNames(u.keywords, list), ...matchList("발 편한 슬리퍼", u, list)], [], "발 편한 슬리퍼");
  assert.equal(found[0].key, "products-fashion-sandals");
  const care = [{ ...category("products-beauty-skincare"), name_ko: "스킨케어" }, { ...category("products-beauty-mens"), name_ko: "남성 화장품" }];
  const all = understand("화장품");
  assert.equal(rankCategories([...matchNames(all.keywords, care), ...matchList("화장품", all, care)], [], "화장품")[0].key, "products-beauty-skincare");
});

test("a second-hand shop is a shop, not an app for selling", () => {
  const list = [{ ...category("products-books"), name_ko: "실물 미디어 및 소장판" }, { ...category("software-ecommerce-secondhand"), name_ko: "중고거래 앱" }];
  const first = (idea: string) => rankCategories(matchList(idea, understand(idea), list), [], idea)[0].key;
  assert.equal(first("중고 LP 가게"), "products-books");
  assert.equal(first("중고 LP"), "software-ecommerce-secondhand");
});

test("a purpose can be said with a verb", () => {
  leads([
    ["방 구하는 앱", "software-lifestyle-realestate"],
    ["집 꾸미는 앱", "software-ecommerce-shopping"],
    ["화장실찾기 앱", "software-lifestyle-navigation"],
    ["짐 맡아 주는 곳", "services-logistics-storage"],
    ["피아노 가르쳐 주는 곳", "services-education-music"],
    ["우산 빌려주는 앱", "software-ecommerce-secondhand"],
  ]);
});

test("other names of one thing are the same thing", () => {
  assert.ok(sameAs("핸드폰").includes("스마트폰"));
  const phones = { ...category("products-electronics-phones"), name_ko: "스마트폰 및 태블릿" };
  assert.ok(isMarketOf(phones, "핸드폰"));
  assert.ok(!isMarketOf(phones, "청소기"));
});

test("every listed word has a market and a name abroad", () => {
  for (const [word, { markets, en, ja }] of [...GOODS, ...APPS]) {
    assert.ok(markets.length > 0 && [...markets, ...en, ...ja].every((t) => t && t === t.trim()), word);
  }
});

test("a new word is compared in full, not by the part that was read", () => {
  assert.equal(wholeWord("라부부", "부부"), "라부부");
  assert.equal(wholeWord("AI 글래스", "글래스"), "AI글래스");
  assert.equal(wholeWord("혼자 사는 사람을 위한 두피스케일러를", "두피스케"), "두피스케일러");
  assert.equal(wholeWord("도파민 디톡스 앱", "디톡스"), "디톡스");
  assert.equal(wholeWord("라부부", null), null);
});

test("nearness decides alone only when it is sure, and else needs GenRank to agree", () => {
  const soap = category("products-home-cleaning"), drinks = category("products-food-softdrinks");
  const near = (closest: number, share: number) => ({ closest, markets: [{ key: soap.key, share }, { key: drinks.key, share: 0.18 }] });
  const keys = (matches: ReturnType<typeof matchNear>) => matches.flatMap((m) => m.categories.map((c) => c.key));
  assert.deepEqual(keys(matchNear("제로소다", near(0.53, 0.7), [], [soap, drinks])), []);
  assert.deepEqual(keys(matchNear("제로소다", near(0.53, 0.7), [drinks], [soap, drinks])), [drinks.key]);
  assert.deepEqual(keys(matchNear("새말", near(0.8, 0.7), [], [soap, drinks])), [soap.key]);
  assert.deepEqual(keys(matchNear("새말", near(0.3, 0.7), [soap], [soap, drinks])), []);
});

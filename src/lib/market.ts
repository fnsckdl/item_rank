import type { Category, CategoryRef, Entity } from "./genrank";
import { BRANDS } from "./brands.ts";
import { GLOSSARY } from "./glossary.ts";
import { APPS, GOODS, sameAs, type Good } from "./goods.ts";
import { isOneNoun, parse, phraseOf, tidy } from "./grammar.ts";
import type { Near } from "./nearest.ts";
import { ACTIONS, SHORT_THING, WHOLE, compact, isApp, isFaint, understand, type Understanding } from "./idea.ts";

// Finds the GenRank markets an idea competes in, from the names of the markets, from our own
// lists of things and apps, and from the brands GenRank finds close to the sentence.

interface CategoryMatch {
  query: string;
  categories: Category[];
  /** Said by our own lists, and how surely. A name that merely contains the word says less. */
  listed?: number;
}

// Two words that say it only together, the thing itself, any other word of the idea.
const TOGETHER = 3.2;
const THING = 2.1;
// The nearest word we know when nobody listed the thing itself. Below 1, so GenRank is asked too.
const NEAR = 0.9;
const ASIDE = 0.5;

// GenRank also ranks animals, people, films and countries, and whole kinds such as 제품.
// Nobody opens a business in those.
const NOT_A_MARKET =
  /^(animals|people|concepts|orgs|content-(film|tv|music)|events-(sports|professional|cultural|awards|gaming|life)|places-(cities|travel|realestate)|activities-(learning|social))|^[^-]+$/;

/** Whether anybody could open a business in it. */
export const isMarket = ({ key }: CategoryRef) => !NOT_A_MARKET.test(key);

// Words in the names of markets that alone name none: 도구 is in 16 of them.
const VAGUE = new Set(
  (
    "가상 가정용 개발 개인 거리 고객 관리 관리자 교육용 교통 그래픽 기구 기기 기술 기업 네트워크 대행사 대형 데스크 데코 도구 " +
    "디바이스 디지털 라이프스타일 매장 명소 모니터링 모델링 모바일 문화 물류 미디어 발송 베이스 베이직 분석 비대면 비즈니스 빌더 " +
    "사무 사무소 산업별 생산성 생성기 설비업체 세계 소장판 소형 수상 수유 스마트 스튜디오 스페이스 시설 시술 시스템 신원 실내 실물 " +
    "야외 업체 에너지 엔진 영업 오피스 용품 운영 웹사이트 유틸리티 이미지 이유 인사 인텔리전스 일반 입주 장비 전기 전문 전문점 접근 " +
    "제품 준비 지원 차단 차단제 채널 체형 충전 케어 코드 콘솔 콘텐츠 트레이닝 패드 편집 프로그램 프로덕트 플랫폼 하드웨어 하우스 " +
    "현장 화상 확장 활동 회사 아이 AI ID IT UI UX"
  ).split(" "),
);

// One-letter things whose GenRank category goes by another word.
const CATEGORY_WORDS: Record<string, string[]> = {
  빵: ["베이커리"],
  술: ["주류", "전통주", "맥주", "와인"],
  옷: ["의류", "패션"],
  떡: ["디저트"],
  휴지: ["화장지"],
  펜슬: ["필기구"],
  연필: ["필기구"],
};

/** How much such another word says. */
const ALIAS = 0.5;

/** The thing, its other names and what GenRank calls it: 빵 and 베이커리, 핸드폰 and 스마트폰. */
export const namesOf = (thing: string) => [thing, ...(CATEGORY_WORDS[thing] ?? []), ...sameAs(thing)];

/** Whether a category is the market of the core thing itself. */
export function isMarketOf(category: CategoryRef, core: string): boolean {
  return namesOf(core).some((word) =>
    word.length >= 2 ? compact(category.name_ko).includes(compact(word)) : category.name_ko.split(/\s+/).includes(word),
  );
}

/**
 * GenRank's name match, done on the category list we already hold. Only whole words count:
 * 전기 is in 충전기, 동화 in 자동화 and 실수 in 욕실 수전, and none of them means it.
 */
export function matchNames(keywords: string[], categories: Category[]): CategoryMatch[] {
  return keywords.filter((k) => !k.includes(" ") && !phraseOf(k) && !VAGUE.has(k)).map((query) => ({
    query,
    categories: categories.flatMap((c): Category[] => {
      const words = c.name_ko.split(/[\s,/()]+/).filter(Boolean);
      const score =
        c.name_ko === query ? 1
        : words.some((w, at) => w === query || w + words[at + 1] === query) ? 0.7
        : CATEGORY_WORDS[query]?.some((w) => c.name_ko.includes(w)) ? ALIAS
        : 0;
      return score > 0 ? [{ ...c, match: { kind: score === 1 ? "exact" : "name", score } }] : [];
    }),
  }));
}

// What may follow the subject of an app without changing it: 헬스장, 관광객, 수학자.
const SUBJECT_TAIL = /^(적|자|객|비|가|국|사|장|권|인|증|들|분|꾼|물|실|료|복|용|세|회|날|부|생활|업체|센터|법인|대행사?|제작)$/;

// Endings that always say what the whole is, also where the analyzer knows the whole as one word: 손해보험, 순두부찌개.
const TELLING = new Set(
  ("찌개 볶음 구이 국수 냉면 전골 덮밥 김밥 만두 튀김 조림 무침 파스타 피자 버거 라면 과자 쿠키 케이크 커피 주스 음료 치즈 우유 맥주 와인 막걸리 " +
    "비누 샴푸 세제 화장품 양말 모자 가방 신발 운동화 책상 이불 베개 보험 대출 병원 카페 식당 호텔 용품 장난감 인형 시계 조명 청소기 냉장고 세탁기").split(" "),
);

/** The entry of a word, or of the longest ending that says what it is: 쌀과자 is a 과자. */
function entryOf(word: string, list: Map<string, Good>): Good | undefined {
  const whole = list.get(word);
  if (whole || WHOLE.has(word)) return whole;
  const made = /..화$/.test(word) && !isOneNoun(word) ? list.get(word.slice(0, -1)) : undefined; // 굿즈화
  if (made) return made;
  for (let i = 1; i <= word.length - 2; i++) {
    const good = list.get(word.slice(i));
    if (!good) continue;
    const before = word.slice(0, i);
    const known = GOODS.has(before) || GLOSSARY.has(before);
    // 소유자 is no 유자 and 대상자 no 상자: one letter before two has to be a thing itself.
    if (known || (i > 1 && TELLING.has(word.slice(i))) || ((i > 1 || word.length > 3) && ((i > 1 && word.length - i > 2) || !isOneNoun(word)))) return good;
  }
  if (list === GOODS) return SHORT_THING.test(word) ? list.get(word.at(-1)!) : undefined;
  if (GOODS.has(word)) return; // a 회의실 is a room, not a 회의
  for (let end = word.length - 1; end >= 2; end--) {
    const good = list.get(word.slice(0, end));
    if (good && SUBJECT_TAIL.test(word.slice(end))) return good;
  }
}

/** What a word is about when nobody listed what it is: a 여행플랜 has to do with 여행. */
function aboutOf(word: string, list: Map<string, Good>): Good | undefined {
  if (word.length < 4 || WHOLE.has(word) || GOODS.has(word) || isOneNoun(word)) return;
  for (let end = word.length - 1; end >= 2; end--) {
    const good = list.get(word.slice(0, end));
    if (good) return good;
  }
}

/** Neighbouring words written as one: "강아지 산책을" gives 강아지산책. */
function together(words: string[]): string[] {
  return [3, 2].flatMap((size) =>
    words.slice(0, Math.max(0, words.length - size + 1)).map((_, at) => words.slice(at, at + size).join("")),
  );
}

interface Hit {
  word: string;
  markets: string[];
  weight: number;
}

/** What a list knows about the words of an idea. */
function lookUp(idea: string, { keywords, core, object }: Understanding, list: Map<string, Good>): Hit[] {
  const written = together(idea.split(/\s+/)).map((w) => w.replace(/(?<=..)(을|를|이|가|은|는|의|도|로|으로|에서)$/, ""));
  // 층간소음 방지 매트 is a 층간소음매트 too.
  const across = keywords.filter((k) => k !== core).map((k) => k + core);
  // 집 꾸미는 is 집꾸미기, 방을 구해 주는 is 방구하기. 짐 can pass for an adverb.
  const deeds = parse(tidy(idea)).clauses.flatMap((c) =>
    [...c.nouns.map((n) => n.text), ...c.adverbs].map((said) => `${said}${c.verb === "가르치" ? "배우" : c.verb}기`),
  );
  // PT샵 회원 관리 앱 is about 회원관리, also when the last noun before it is PT.
  const ends = (word: string) => Boolean(core && (word.includes(core) || (keywords.length > 1 && word === keywords.slice(-2).join(""))));
  const pairs = new Set([...written, ...together(keywords), ...across, ...deeds, object ? object.head + core : ""]);
  const joint = [...pairs].flatMap((word): Hit[] => {
    const good = list.get(word);
    return good ? [{ word, markets: good.markets, weight: ends(word) ? TOGETHER : 1 }] : [];
  });
  const narrowed = joint.some((h) => h.weight === TOGETHER);
  const sure = new Set<string>();
  const single = keywords.flatMap((word): Hit[] => {
    const good = entryOf(word, list);
    const about = good ?? aboutOf(word, list);
    if (good) sure.add(word);
    const weight = word !== core || !good ? (ACTIONS.has(word) ? 0.3 : ASIDE) : narrowed ? ASIDE : THING;
    // 차 is a tea too, but nobody tows or repairs one.
    return about ? [{ word, markets: word === "차" && word !== core ? ["products-vehicles-cars"] : about.markets, weight }] : [];
  });
  if (!narrowed && !single.some((h) => h.weight === THING)) {
    // 자영업자 SNS마케팅 코칭: nobody listed 코칭, and 마케팅 is closer to it than 자영업자.
    const things = single.filter((h) => !ACTIONS.has(h.word) && !isFaint(h.word));
    const near = things.findLast((h) => sure.has(h.word)) ?? things.at(-1);
    if (near) {
      near.weight = NEAR;
      // An 안전교육 동화책 is a 동화책 before it is 안전교육.
      for (const hit of joint) if (!hit.word.includes(near.word)) hit.weight = Math.min(hit.weight, NEAR - 0.1);
    }
  }
  return [...joint, ...single];
}

const says = (...words: string[]) => new RegExp(`^(${words.join("|")})용?$`);
const PETS: [RegExp, string][] = [
  [/^products-(fashion|vehicles)/, "products-pets-walking"],
  [/^products-baby-(toys|dolls|boardgames|educational)/, "products-pets-toys"],
  [/^products-baby-(strollers|carriers)/, "products-pets-walking"], // 개모차
  [/^products-(beauty|home-bath)/, "products-pets-grooming"],
  [/^products-health/, "products-pets-health"],
  [/^products-(home-(furniture|bedding|mattresses|cleaning|paper)|baby-diapering)/, "products-pets-beds"],
  [/^services-realestate/, "products-pets-beds"], // 강아지 집
  [/^products-(electronics|home-(appliances|air|tableware|vacuums))/, "products-pets-tech"],
  [/^services-beauty/, "services-pets-grooming"],
  [/^(places-healthcare|services-health)/, "services-pets-vets"],
  [/^(places-accommodations|services-(travel|care-(babysitting|childcare)))/, "services-pets-boarding"],
  [/^services-care-funeral/, "services-pets-funeral"],
  [/^services-education/, "services-pets-training"],
  [/^places-(entertainment|sports|workspaces)/, "services-pets"],
];
const EATEN = /^(products-food|places-(cafes|dining)|services-(food|restaurant-brands))/;
// Where people eat stays that, whoever comes along: 반려견 동반 카페.
const TABLE = /(카페|식당|음식점|레스토랑|맛집|술집|바)$/;
const OUTDOORS = /^products-(home-(furniture|bedding|lighting|tableware|cookware|storage|appliances-small|air)|fashion-(shoes|bags|outerwear|accessories))/;
const WORN = /^products-fashion-(casual|shoes|outerwear|underwear|activewear|accessories)/;

// What is made for an animal, a child or an outing is sold there: 강아지 우산 is no rival of 우산.
// So is what goes with a thing sold there, like 유모차 커버.
const WORLDS: [RegExp, [RegExp, string][], RegExp?][] = [
  [says("고양이", "반려묘", "노령묘"), [[EATEN, "products-pets-cat-food"], ...PETS]],
  [says("강아지", "반려견", "애견", "노령견", "대형견", "소형견", "반려동물", "펫"), [[EATEN, "products-pets-dog-food"], ...PETS], /^(products|services)-pets/],
  [says("아기", "신생아", "영아", "유아", "영유아", "유아동"), [
    [/^products-fashion/, "products-baby-clothing"],
    [EATEN, "products-baby-food"],
    [/^products-beauty/, "products-baby-care"],
    [/^products-home-(furniture|bedding|mattresses|decor|lighting)/, "products-baby-nursery"],
    [/^products-home-(tableware|cookware)/, "products-baby-feeding"],
    [/^products-home-paper/, "products-baby-diapering"],
    [/^products-health$/, "products-baby-care"],
    [/^products-electronics-(cameras|smarthome)/, "products-baby-safety"],
  ], /^products-baby-(strollers|feeding|diapering|nursery|safety|formula|carriers)/],
  [says("어린이", "아이", "키즈", "초등학생", "아동", "소아", "신생아", "영유아", "유아동"), [
    [/^(places-healthcare|services-health(?!-mental))/, "services-health-pediatrics"],
    [WORN, "products-baby-clothing"],
    [/^products-home-furniture/, "products-baby-nursery"],
    [/^products-beauty/, "products-baby-care"],
    [/^content-books$/, "content-books-children"],
  ]],
  [says("캠핑", "차박", "백패킹", "등산", "야영"), [[OUTDOORS, "products-sports-camping"]], /^products-sports-camping/],
  [says("차량", "자동차", "차"), [[/^products-(home|electronics)/, "products-vehicles-accessories"]], /^products-vehicles/],
  [says("골프"), [
    [/^products-fashion-(casual|shoes|outerwear|activewear)/, "products-fashion-golfwear"],
    [/^products-(fashion|electronics)/, "products-sports-golf"],
  ], /^products-sports-golf/],
  [says("러닝", "달리기", "마라톤"), [[/^products-fashion/, "products-sports-running"]]],
  [says("자전거", "라이딩"), [[/^products-(fashion|electronics|home-lighting)/, "products-sports-cycling"]], /^products-sports-cycling/],
  [says("낚시"), [[/^products-(fashion|home)/, "products-sports-fishing"]], /^products-sports-fishing/],
  [says("수영", "서핑", "물놀이"), [[/^products-fashion/, "products-sports-water"]], /^products-sports-water/],
  [says("스키", "스노보드"), [[/^products-fashion/, "products-sports-winter"]], /^products-sports-winter/],
  [says("햄스터", "토끼", "앵무새", "열대어", "금붕어", "물고기", "거북이", "고슴도치", "소동물", "파충류", "도마뱀"), [
    [EATEN, "products-pets-small-pets"], [/^(products-(pets|home)|services-realestate)/, "products-pets-small-pets"],
  ], /^products-pets-small-pets/],
  [says("식물", "작물", "농작물", "화초", "반려식물", "텃밭", "농장", "과수원"), [
    [/^(products-(health|electronics|home-(?!garden|decor|furniture))|services-(health|beauty|education)|software-(health|education))/, "products-home-garden"],
  ]],
  [says("남성", "남자"), [[/^products-beauty/, "products-beauty-mens"]]],
  [says("중고"), [
    [/^products-vehicles-(cars|suvs|ev)/, "services-auto-dealers"],
    [/^(products-|software-|services-realestate-agents)/, "software-ecommerce-secondhand"], // 중고 … 매매
  ]],
  [says("여성", "임산부", "산모"), [[/^places-healthcare/, "services-health-obgyn"]]],
];

const LESSON = /^(레슨|수업|강습|강좌|클래스|과외|교실|학원|교육|워크숍|워크샵|특강|캠프|부트캠프|스쿨|아카데미|스터디|(?!초등|중|고등|대).{0,3}학교)$/;
// Says only that it is sold, so what is sold there counts: DIY 아기용품 쇼핑몰.
const SHOP = /^(쇼핑몰|온라인몰|전문몰|자사몰|마켓|스토어|편집샵|편집숍|셀렉트샵|직판장|할인점|판매점|대리점|마켓플레이스|오픈마켓|직거래장터|팝업스토어|팝업샵|팝업|장터)$/;

// Who does the work depends on what it is done to, the way GenRank sorts its own questions.
// null: whoever deals with the thing itself.
const WORKS: [RegExp, [RegExp, string | null][]][] = [
  [/^(배달|배송)$/, [
    [EATEN, "services-food"],
    [/^products-baby-(food|formula)/, "services-food"],
    [/^products-health-otc/, "software-health-telemedicine"],
    [/^content-books/, "content-online"],
    [/^services/, null],
  ]],
  [/^배달$/, [[/^products/, "services-logistics-courier"]]],
  [/^수거$/, [[/^products-(home|electronics)/, "services-home-cleaning"]]],
  [/^공유$/, [
    [/^products-(food-tea|vehicles-(cars|suvs|ev|motorcycles))|^services-travel-car-rental/, "services-travel-car-rental"],
  ]],
  [/^(수리|교체|설치|시공|세척|청소|점검)$/, [[/^services-(auto-|home-(plumbing|electrical|hvac|roofing|landscaping|security|locksmith|move-in))/, null]]],
  [/^자판기$/, [[/./, null]]],
  [SHOP, [[/./, null]]],
  // Advice on hair loss is asked of who treats it, advice on business of a consultant.
  [/^컨설팅$/, [
    [/^(services-(beauty|health|fitness|events|care|pets|legal|financial|realestate|education|travel|home|professional-(accounting|labor|patent))|products-(beauty|health))/, null],
  ]],
  [/^교정$/, [[/^(content|products-office|services-(education-(?!art)|freelance))/, "services-freelance"]]], // of a text, not of teeth
  [/^지도$/, [[/^services-(education|fitness)/, null]]], // 수학 지도 is no map
  [/^레시피$/, [[/^products-(beauty|home|office|sports)/, null]]], // of soap or of cosmetics, not of food
  [/^클럽$/, [[/^(content|services-education)/, "software-social-networks"]]],
  [/^박스$/, [[/^(products-(food|beauty|baby|pets|office-art)|services-(education-art|events-florists))/, null]]],
  [/^계산기$/, [[/^(services|software|digital)-/, null]]],
  // Where the work is done is no market of its own: 임플란트 치과, 신용대출 은행, 복싱 체육관.
  [/^(병원|의원|클리닉|치과|성형외과|피부과|안과|한의원|의료기관|의사|전문의)$/, [[/^(services-(health|beauty)-|products-home-garden)/, null]]],
  [/^(은행|증권사|보험사|카드사|금융사)$/, [[/^services-financial-(?!banks)/, null]]],
  [/^(변호사|로펌|법무법인|법률사무소|법무사)$/, [[/^services-legal-/, null], [/^services-legal$/, null]]],
  [/^(체육관|도장|짐|스튜디오|센터|샵|숍|전문샵|클럽|박스)$/, [[/^services-(fitness|beauty|events)-/, null]]],
  [/^구독$/, [
    [/^products-(electronics|home-(appliances|air|water))/, "services-rental"],
    [/^content-books/, "content-online"],
    [/^(products|places-cafes)/, "services-subscription"],
  ]],
  [/^(대여|렌탈|임대)$/, [
    [/^(places|services-(realestate|events|fitness|care))-/, null], // 스터디룸 렌탈
    [/^products-(food-tea|vehicles(-(cars|suvs|ev))?$)/, "services-travel-car-rental"], // 차 is a tea too
    [/^products-(electronics-(tvs|computers)|health-massage|home-(appliances|air|water|mattresses|bidets))/, "services-rental"],
    [/^content-books/, "content-online"],
  ]],
  [/^튜닝$/, [[/^products-(electronics|music|sports|baby)/, null]]],
  [/^(수리|수선|리폼|정비|교체|복원|복구|도색|튜닝)$/, [
    [/^services-home-locksmith/, "services-home-locksmith"],
    [/^products-vehicles-tires/, "services-auto-tires"],
    [/^products-(food-tea|vehicles(-(cars|suvs|ev|motorcycles|accessories))?$)/, "services-auto-repair"],
    [/^products-home-(furniture|decor)/, null],
    [/^(products-fashion-eyewear|services-health-opticians)/, "services-health-opticians"],
    [/^products-(fashion-(?!watches)|home-bedding)/, "services-home-laundry"],
    [/^products-home-(bath-fixtures|bidets)/, "services-home-plumbing"],
    [/^products-home-lighting/, "services-home-electrical"],
    [/^services-home-(?!appliance-repair)/, null],
  ]],
  [/^정리$/, [
    [/^products-(home|fashion)/, "services-home-cleaning"],
  ]],
  [/^(청소|세척|세탁|소독)$/, [
    [/^products-(food-tea|vehicles)/, "services-auto-wash"],
    [/^products-(fashion|home-bedding|baby-(dolls|clothing|carriers|strollers)|sports)/, "services-home-laundry"],
  ]],
  [/^(설치|시공)$/, [
    [/^services-home-locksmith/, "services-home-locksmith"],
    [/^products-home-air/, "services-home-hvac"],
    [/^products-home-lighting/, "services-home-electrical"],
    [/^products-home-(bath-fixtures|bidets|water)/, "services-home-plumbing"],
    [/^products-electronics-(smarthome|cameras)/, "services-home-security"],
  ]],
  [/^(돌봄|산책)$/, [
    [/^(products|services)-pets/, "services-pets-boarding"],
    [/^products-baby/, "services-care-babysitting"],
    [/^products-home-garden/, "products-home-garden"],
  ]],
  [LESSON, [
    [/^services-(education|fitness)-/, null],
    [/^products-music/, "services-education-music"],
    [/^products-sports-golf/, "services-fitness-golf"],
    [/^products-sports/, "services-fitness"],
    [/^products-office-art/, "services-education-art"],
    [/^(software-development|services-professional-it)/, "services-education-coding"],
    [/^(products|services)-pets/, "services-pets-training"],
    [/^(products|services|places|software|content)/, "services-education"],
  ]],
  [/^인쇄$/, [[/^products-fashion/, "products-fashion-casual"]]],
  [/^조립$/, [[/^products-electronics/, "products-electronics-computers"]]],
];

// What people had done by hand or in an editor, now asked of AI.
const AI = /(^|\s)(AI|인공지능)/i;
const AI_MAKES: [RegExp, string][] = [
  [/^software-(creative-videoediting|entertainment-(videostreaming|live))/, "software-ai-video"],
  [/^software-creative-(photo|graphics|drawing|uidesign)/, "software-ai-image"],
  [/^(software-entertainment-musicstreaming|services-education-music|products-music|products-electronics-(audio|speakers))/, "software-ai-audio"],
  [/^(software-(productivity-office|marketing-(social|email))|content-(online|webnovels|books))/, "software-ai-writing"],
  [/^software-development/, "software-ai-coding"],
];

/** The market of work done to a thing: 이유식 배달 is food delivery, 차 수리 a garage. */
function workplaceOf(idea: string, keywords: string[]): { word: string; markets: string[]; thing: string } | undefined {
  const app = isApp(idea);
  const at = keywords.findLastIndex((k) => WORKS.some(([work]) => work.test(k)));
  // 배달 용기 and 안전 교육 동화책 are a 용기 and a 동화책.
  if (keywords.slice(at + 1).some((k) => !ACTIONS.has(k) && !isFaint(k) && entryOf(k, GOODS))) return;
  if (keywords[at] === "컨설팅" && /창업|개업|개원|오픈/.test(idea)) return; // of a new 미용실
  const rules = WORKS.flatMap(([work, all]) => (work.test(keywords[at]) ? all : []));
  for (const thing of keywords.slice(0, Math.max(0, at)).reverse()) {
    if (WORKS.some(([work]) => work.test(thing) && work.test(keywords[at]))) continue; // 임플란트 치과 병원
    const markets = (
      entryOf(thing, GOODS) ?? (SHOP.test(keywords[at]) ? aboutOf(thing, GOODS) : LESSON.test(keywords[at]) ? entryOf(thing, APPS) : undefined) // 엑셀 학원
    )?.markets ?? [];
    const rule = rules.find(([from]) => markets.some((m) => from.test(m)));
    // An app for 영어 수업 has language apps for rivals, not schools.
    if (!rule || (app && rule[1] === null)) continue;
    return rule[1]
      ? { word: keywords[at], markets: [rule[1]], thing }
      : { word: thing, markets: markets.filter((m) => rule[0].test(m)), thing };
  }
}

/** Whether an idea is a place that sells, not what it sells. */
export const isShop = (idea: string) => /(가게|매장|전문점|판매점|할인점|편집샵|편집숍|(?<=[가-힣]\s?)[샵숍])$/.test(idea.trim());

/** The market a feature moves the thing to, if any. */
function movedBy(features: string[], { word, markets }: Hit, idea: string): string | undefined {
  // Whoever comes along changes no journey: 반려견 동반 펜션, 강아지와 함께 가는 여행.
  if (/동반|함께|같이/.test(idea) && markets.some((m) => /^(places|services-(travel|fitness|education)|software-lifestyle)/.test(m))) return;
  for (const [who, rules, home] of WORLDS) {
    const named = features.some((f) => who.test(f));
    // 유모차 has things of its own; 곤충 is as often what a thing is made of.
    if (!named && !(home && features.some((f) => !GLOSSARY.has(f) && GOODS.get(f)?.markets.some((m) => home.test(m))))) continue;
    const rule = rules.find(([from]) => (from !== EATEN || (named && !TABLE.test(word))) && markets.some((m) => from.test(m)));
    // A 중고 LP 가게 is a shop, no rival of the apps where people sell to one another.
    if (rule?.[1] === "software-ecommerce-secondhand" && isShop(idea)) continue;
    if (rule) return rule[1];
  }
}

const NO_APP = /(업체|업소|회사|가게|매장|전문점|센터|대행사|제품|용품|상품|브랜드)/;

// 피부관리 제품 are bought, not done, so they stand where such things are sold. A 어린이집 can be a 브랜드 too.
const BOUGHT = /(제품|용품|키트|기기|굿즈|피부 브랜드|모발 브랜드)(\s?(판매|제작|개발|제조|유통)(하기)?)?$/;
const SOLD_AS: [RegExp, string][] = [
  [/^services-(beauty-skincare|health-(dermatology|skin-procedures))/, "products-beauty-skincare"],
  [/^services-(beauty-(barber|hair)|health-hair-transplant)/, "products-beauty-haircare"],
  [/^services-beauty-nails/, "products-beauty-nails"],
  [/^services-beauty-lashes/, "products-beauty-eye-makeup"],
  [/^services-beauty-spa/, "products-health-massage"],
  [/^services-health-(dental|implant|orthodontics)/, "products-beauty-oral"],
  [/^services-health-(ophthalmology|opticians|vision-correction)/, "products-health-vision"],
  [/^services-health-obgyn/, "products-beauty-feminine"],
  [/^services-health-mental/, "products-health-sleep"],
  [/^services-fitness-golf/, "products-sports-golf"],
  [/^services-fitness/, "products-sports-fitness"],
  [/^services-education-art/, "products-office-art"],
  [/^services-education-music/, "products-music"],
  [/^services-pets/, "products-pets"],
  [/^services-home-(cleaning|laundry|pest-control)/, "products-home-cleaning"],
  [/^services-home-(remodeling|plumbing|electrical|locksmith)/, "products-home-tools"],
  [/^services-care-(postpartum|babysitting|childcare)/, "products-baby"],
  [/^services-care-(senior|homecare)/, "products-health"],
  [/^services-auto/, "products-vehicles-accessories"],
  [/^places-campsites/, "products-sports-camping"],
];
const asSold = (hits: Hit[]) =>
  hits.map((h) => ({ ...h, markets: [...new Set(h.markets.map((m) => SOLD_AS.find(([from]) => from.test(m))?.[1] ?? m))] }));

// What markets of every kind are called, so it tells none apart.
const CALLED = /^(도구|앱|플랫폼|소프트웨어|시스템|솔루션|서비스|업체|프로그램|회사|용품|장비|제품)$/;
const GEAR = /(용품|장비|제품)$/;

/** Markets the idea names in so many words: 소셜 미디어 관리 도구, 구독 박스. */
function namedIn(idea: string, core: string | null, categories: Category[]): Hit[] {
  const said = compact(idea);
  const names = categories.flatMap(({ key, name_ko }) =>
    name_ko.replace(/\(.*?\)/g, " ").split(/ 및 |[·,/]/).flatMap((side) => {
      const words = side.trim().split(/\s+/).filter((w) => !CALLED.test(w));
      // Who does 수상 스포츠 buys no 수상 스포츠 장비 yet.
      const gear = GEAR.test(side.trim()) && !/용품|장비|제품|브랜드/.test(idea);
      return words.length > 1 && said.includes(compact(words.join(""))) ? [{ word: words.join(" "), key, gear }] : [];
    }),
  );
  const app = isApp(idea);
  return names
    .filter((n) => !names.some((other) => other.word !== n.word && other.word.includes(n.word)))
    .map(({ word, key, gear }) => {
      const itself = core !== null && compact(word).includes(compact(core));
      const fits = app === key.startsWith("software-");
      return { word, markets: [key], weight: !itself || gear ? ASIDE : fits ? TOGETHER : app ? ASIDE : 1.5 };
    });
}

/** The word to compare by meaning: 라부부 whole, where only 부부 was read as the thing. */
export function wholeWord(idea: string, core: string | null): string | null {
  if (!core) return null;
  // AI 글래스 is no 글래스 and 제로 소다 no 소다, so a short idea is compared in full.
  const joined = idea.replace(/\s+/g, "");
  if (!isApp(idea) && joined.length <= 8) return joined;
  const word = idea.split(/\s+/).findLast((w) => w.includes(core))?.replace(/(?<=..)(을|를|은|는|의|으로)$/, "");
  return word && !/(앱|어플|플랫폼|서비스|사이트)$/.test(word) ? word : core;
}

/**
 * The markets of the nearest listed words. Hiding each listed word in turn, they were right about
 * two times in three when this near and this much of one mind. Below that they only speak
 * for a market GenRank found as well: by itself 제로소다 would be a 세제.
 */
export function matchNear(
  word: string,
  { closest, markets }: { closest: number; markets: Near[] },
  found: CategoryRef[],
  categories: Category[],
): CategoryMatch[] {
  if (closest < 0.45) return [];
  return markets.flatMap(({ key, share }) => {
    const sure = closest >= 0.6 && share >= 0.55;
    const live = categories.filter((c) => c.key === key && c.brands > 0);
    if (live.length === 0 || !(sure || (share >= 0.1 && found.some((c) => c.key === key)))) return [];
    return [{ query: word, categories: live, listed: sure ? 1.5 * share : share }];
  });
}

/** The markets our own lists give an idea: where the thing is sold, or what rival apps do. */
export function matchList(idea: string, understanding: Understanding, categories: Category[]): CategoryMatch[] {
  const { features, keywords, core } = understanding;
  const brand = core ? BRANDS.get(core) : undefined;
  if (brand) {
    const live = brand.markets.flatMap((key) => categories.filter((c) => c.key === key && c.brands > 0));
    if (live.length > 0) return live.map((c, at) => ({ query: core!, categories: [c], listed: at === 0 ? TOGETHER : 1 }));
  }
  const found = lookUp(idea, understanding, GOODS);
  const things = BOUGHT.test(idea.trim()) ? asSold(found) : found;
  const purposes = lookUp(idea, understanding, APPS);
  const surest = (hits: Hit[]) => Math.max(0, ...hits.map((h) => h.weight));
  const workplace = surest(isApp(idea) ? purposes : things) < TOGETHER ? workplaceOf(idea, keywords) : undefined;
  let hits: Hit[];
  if (workplace) {
    hits = [
      { word: workplace.word, markets: workplace.markets, weight: TOGETHER },
      // Whoever sells the thing comes second: 공기청정기 렌탈 and 공기청정기, but no 골프채 for a 골프 레슨.
      ...things.filter((h) => !SHOP.test(h.word)).map((h) => ({
        ...h,
        weight: h.word !== workplace.thing ? Math.min(h.weight, 1) : LESSON.test(workplace.word) ? ASIDE : 1.3,
      })),
    ];
  } else if (!isApp(idea)) {
    // What an app is for helps only with words that no shop or thing goes by.
    // They say less yet when it is a 업체 or a 제품.
    const less = things.length > 0 && NO_APP.test(idea) ? 0.4 : 1;
    hits = surest(things) >= THING ? things : [...purposes.filter((h) => !GOODS.has(h.word)).map((h) => ({ ...h, weight: h.weight * less })), ...things];
  } else {
    hits = purposes;
    if (surest(purposes) < 1) {
      // An app nobody listed: about work or a shop it competes there, about a product with shopping apps.
      const sold = things.filter((h) => h.weight >= NEAR);
      hits = [
        ...purposes.map((h) => ({ ...h, weight: h.weight * 3 })),
        // 유학 준비 is up to the 유학원 before whoever helps a 학생, but 세차장 예약 is up to a booking app.
        ...sold.map((h) => ({ ...h, weight: h.markets[0].startsWith("products-") ? 0.4 : h.weight >= THING && !/예약|관리/.test(idea) ? 1.8 : 1.2 })),
        ...(sold.some((h) => h.weight >= 1 && h.markets[0].startsWith("products-")) ? [{ word: sold[0].word, markets: ["software-ecommerce-shopping"], weight: 0.8 }] : []),
      ];
    }
  }
  // What it is depends on whom it is for: a 보습 크림 for 아기, unless the listed thing itself says 아기.
  const thing = !workplace && surest(hits) >= THING ? hits.find((h) => h.weight === surest(hits)) : undefined;
  const moved = thing && movedBy(features.filter((f) => !thing.word.includes(f)), thing, idea);
  if (moved) {
    hits = [
      { word: thing.word, markets: [moved], weight: TOGETHER },
      ...hits.map((h) => (h === thing ? { ...h, weight: isApp(idea) ? 0.7 : 1 } : h)),
    ];
  }
  hits = [...hits, ...namedIn(idea, core, categories)];
  if (isApp(idea) && AI.test(idea)) {
    const made = hits.flatMap((h) => AI_MAKES.filter(([from]) => h.markets.some((m) => from.test(m))).map(([, to]) => ({ ...h, markets: [to], weight: h.weight * 1.2 })));
    hits = [...made, ...hits];
  }
  if (hits.length === 0 && isApp(idea) && /커뮤니티|모임/.test(idea)) {
    hits = [{ word: "커뮤니티", markets: ["software-social-networks"], weight: ASIDE }];
  }
  if (hits.length === 0) {
    // Only a description was read: 책 못 읽는 is at least about 책.
    const said = keywords.flatMap((k) => (phraseOf(k) ? parse(k).clauses.flatMap((c) => c.nouns) : []));
    hits = said.flatMap((n) => {
      const good = entryOf(n.text, isApp(idea) ? APPS : GOODS);
      return good ? [{ word: n.text, markets: good.markets, weight: ASIDE }] : [];
    });
  }
  return hits.flatMap(({ word, markets, weight }) => {
    const live = categories.filter((c) => c.brands > 0 && markets.includes(c.key));
    return live.length > 0 ? [{ query: word, categories: live, listed: weight }] : [];
  });
}

export function rankCategories(
  results: CategoryMatch[],
  entities: Entity[],
  idea = "",
): CategoryRef[] {
  // "치과 예약 플랫폼" is software for clinics, not a clinic.
  const wantsSoftware = isApp(idea);
  const { core, object, isJob, keywords } = understand(idea);
  const scores = new Map<string, { ref: CategoryRef; score: number; listed: number }>();
  const add = (ref: CategoryRef, score: number, listed = 0) => {
    if (NOT_A_MARKET.test(ref.key)) return;
    const entry = scores.get(ref.key) ?? { ref, score: 0, listed: 0 };
    entry.score += score;
    entry.listed += listed;
    scores.set(ref.key, entry);
  };
  const surest = Math.max(0, ...results.map((r) => r.listed ?? 0));
  const subjectPlaced = results.some((r) => !ACTIONS.has(r.query) && r.categories.length > 0);
  for (const { query, categories, listed } of results) {
    if (query === "차" && query !== core && !listed) continue; // named 차(티)
    // Two words together are more specific; an action alone is not evidence.
    const action = ACTIONS.has(query);
    const weight = query.includes(" ") ? 1.6 : action ? 0.3 : 1;
    for (const c of categories) {
      if (c.brands === 0) continue;
      if (listed) {
        add(c, 0, listed);
        continue;
      }
      // For an app, what it does can name its category: 치과 예약 → 병원 예약 앱.
      const does = action && subjectPlaced && wantsSoftware && c.key.startsWith("software-");
      const named = weight === 1 && c.match?.kind !== "question" ? 1.5 : 1; // the subject itself
      // 강아지똥 커피 competes with coffee, not with dogs.
      const focus = action || query.includes(" ") ? 1 : wantsSoftware ? (query === core ? 1 : 0.6) : query === core ? 2 : object && query !== object.head ? 0.2 : 0.5;
      // 스터디 카페 is listed as one thing, so the names with 카페 in them say little, as do
      // those of other work: 책 배달 is no 음식 배달.
      const stray = !wantsSoftware && c.key.startsWith("software-") && !/도구|시스템/.test(idea); // 번역 앱 for a translator
      const known = surest < THING ? 1 : isJob || does || stray ? 0.15 : surest >= TOGETHER ? 0.3 : c.match?.score === ALIAS ? 0.4 : 1;
      add(c, (c.match?.score ?? 0) * (does ? 1 : weight * named * focus) * known);
    }
  }
  for (const e of entities) {
    // A brand listed in many categories says little about any one of them, and less than a list.
    for (const c of e.categories) add(c, ((e.match?.score ?? 0) / e.categories.length) * (surest >= THING ? 0.25 : 1));
  }
  // 스크린골프 연습장 is said almost whole by 골프연습장 및 스크린골프, whatever a list makes of 연습장.
  const saidBy = (ref: CategoryRef) => {
    if (wantsSoftware !== ref.key.startsWith("software-")) return 0;
    const name = compact(ref.name_ko);
    return keywords.filter((k) => k.length >= 2 && !isFaint(k) && !VAGUE.has(k) && name.includes(compact(k))).length;
  };
  const fullest = Math.max(0, ...[...scores.values()].map((e) => saidBy(e.ref)));
  if (fullest >= 2) {
    const top = Math.max(...[...scores.values()].map((e) => e.score + e.listed));
    for (const e of scores.values()) if (saidBy(e.ref) === fullest) e.listed += top;
  }
  // 슬리퍼 has a market of its own beside 신발 및 스니커즈: 샌들과 슬리퍼. But 화장품 is not just
  // 남성 화장품, and what is listed as a whole, like 흉터크림, stays where it is listed.
  const [likeliest] = [...scores.values()].sort((a, b) => b.score + b.listed - a.score - a.listed);
  const family = (ref: CategoryRef) => ref.key.split("-").slice(0, 2).join("-");
  const names = (ref: CategoryRef) => ref.name_ko.replace(/\(.*?\)/g, "").split(/ 및 |[과와] |[,/]/).some((side) => side.trim() === core);
  if (likeliest && !wantsSoftware && !isJob && fullest < 2 && likeliest.listed < TOGETHER && !isMarketOf(likeliest.ref, core ?? "")) {
    const own = [...scores.values()].find((e) => names(e.ref) && family(e.ref) === family(likeliest.ref));
    if (own) own.listed += likeliest.score + likeliest.listed;
  }
  const ranked = [...scores.values()]
    .filter((e) => e.score + e.listed >= 0.35) // no category is better than a wrong one
    .map(({ ref, score, listed }) => ({
      ref,
      score: !wantsSoftware ? score + listed : score * (ref.key.startsWith("software-") ? 3 : 0.4) + listed * 3,
    }))
    .sort((a, b) => b.score - a.score);
  return ranked
    .filter((e) => e.score >= ranked[0].score / 4)
    .slice(0, 5)
    .map((e) => e.ref);
}

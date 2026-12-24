import type { Category, CategoryRef, Entity } from "./genrank";
import { spaceNegatives, takeNegatives } from "./negation.ts";

export const MIN_IDEA = 2;
export const MAX_IDEA = 100; // GenRank's limit for q

// Words that say nothing about the market an idea belongs to.
const GENERIC = new Set([
  "ai", "앱", "어플", "어플리케이션", "애플리케이션", "서비스", "플랫폼", "사이트", "웹사이트", "웹",
  "프로그램", "시스템", "솔루션", "위한", "위해", "통해", "이용", "사용", "기반", "맞춤", "맞춤형",
  "사람", "사람들", "누구나", "자동", "온라인", "모바일", "스마트", "쉽게", "간편", "추천", "있는", "없는",
  "업체", "회사", "가게", "매장", "기업", "사업", "창업",
  "만든", "만들어", "만들", "넣은", "들어간", "나온", "같은", "특별한", "새로운",
]);

// Work done for a customer. When an idea ends in one, that is its market: whoever
// repairs things competes with a pencil repairer, not whoever sells pencils.
const JOBS = new Set([
  "수리", "세탁", "청소", "배달", "설치", "제작", "이사", "돌봄", "촬영", "인쇄", "번역", "포장",
  "시공", "철거", "정비",
]);
// How the job is done, not what it is done to: 노트북 출장 수리.
const MANNERS = new Set(["출장", "방문", "당일", "긴급", "야간", "무료", "저렴", "셀프", "전국", "비대면", "택배"]);
// Say who does the job, but only next to one: 수리 센터, not 데이터 센터.
const DOERS = new Set(["센터", "기사", "대행", "대행사", "전문", "전문점"]);

// "가구" alone means furniture, so household phrases go before splitting.
const PHRASES = /(1인|일인|2인|맞벌이)\s*가구/g;

function stem(token: string): string {
  if (GENERIC.has(token.toLowerCase())) return "";
  if (/^고(쳐|치[는기])/.test(token)) return "수리";
  // 수리해주는, 수리해준, and slips like 수리해준느
  const helping = token.match(/^(.*?)해(주|준|줄|드[리려린])\S*$/);
  if (helping) return helping[1];
  const verb = token.match(/^(.*?)(해주는|해|해서|하는|하기|하고)$/);
  if (verb) return verb[1];
  if (/는$/.test(token)) return ""; // 파는, 찾는, 알려주는
  // 이/가/과/도 stay: 고양이, 전문가 and 피부과 end in them.
  return token.length >= 3 ? token.replace(/(에서|에게|으로|을|를|의|에|로|와)$/, "") : token;
}

export function normalizeIdea(raw: string | string[] | undefined): string {
  const text = Array.isArray(raw) ? raw[0] : raw;
  return (text ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_IDEA).trim();
}

const OPENING = /^(내가|제가|나는|저는|나|저|우리가|우리는|혹시|지금|요즘|만약에?)\s+/;
const CLOSING = [
  /\s*(이게|이거|이런 ?게|이런 ?거|그런 ?게|그런 ?거|혹시|벌써|이미)?\s*(있(냐|냐고|나|나요|니|을까|을까요|어|어요|는지|습니까)|없(나|나요|을까|을까요|어|어요))[\s?!.~]*$/,
  /(을|를)?\s*(하|만들|팔|열|차리|내|창업하|시작하|개발하|운영하)(고 ?싶|려고|려는데).*$/,
  /\s*(어때|어떨까|어떤가요|괜찮을까|할까)(요)?[\s?!.~]*$/,
];

/** "내가 …를 하고 싶은데 이게 있냐" → "…": the idea without the asking. */
export function stripRequest(text: string): string {
  let idea = text;
  for (let before = ""; before !== idea; ) {
    before = idea;
    idea = idea.replace(OPENING, "");
    for (const tail of CLOSING) idea = idea.replace(tail, "").trim();
  }
  return idea.length >= MIN_IDEA ? idea : text;
}

// First halves of common compounds: 무선이어폰, 수제버거, 중고명품.
const PREFIXES = [
  "무선", "유선", "휴대용", "전기", "전동", "수제", "중고", "무인", "비건", "저당", "제로", "무설탕",
  "친환경", "미니", "접이식", "일회용", "맞춤", "영어", "일본어", "중국어", "반려동물", "강아지", "고양이",
  "어린이", "유아", "여성", "남성", "시니어", "제주", "수입", "국산", "유기농", "냉동", "건강", "블루투스",
];
const SERVICE_WORDS = /^(.{2,})(앱|어플|플랫폼|서비스|사이트|프로그램|솔루션)$/;

/** Text without spaces, so 무선이어폰 and 무선 이어폰 compare as the same. */
export const compact = (text: string) => text.replace(/\s+/g, "").toLowerCase();

/** Every word GenRank names its categories with. */
export function vocabularyOf(categories: CategoryRef[]): Set<string> {
  return new Set(
    categories.flatMap((c) => c.name_ko.split(/[^\p{L}\p{N}]+/u)).filter((w) => w.length >= 2),
  );
}

function splitWord(word: string, vocabulary: Set<string>): string {
  if (word.length < 4 || !/^[가-힣A-Za-z]+$/.test(word) || GENERIC.has(word)) return word;
  const shop = word.match(/^(.{2,})(업체|회사|가게|매장)$/);
  if (shop) return `${splitWord(shop[1], vocabulary)} ${shop[2]}`;
  if (vocabulary.has(word)) return word;
  const service = word.match(SERVICE_WORDS);
  if (service) return `${splitWord(service[1], vocabulary)} ${service[2]}`;
  // The longest known ending first: 강아지똥커피 is a 커피.
  for (let i = 2; i <= word.length - 2; i++) {
    if (vocabulary.has(word.slice(i)) || JOBS.has(word.slice(i))) return `${splitWord(word.slice(0, i), vocabulary)} ${word.slice(i)}`;
  }
  for (let i = word.length - 2; i >= 2; i--) {
    const head = word.slice(0, i);
    if (vocabulary.has(head) || PREFIXES.includes(head)) return `${head} ${word.slice(i)}`;
  }
  return word;
}

/** Puts back the spaces GenRank's search needs; people need not type them. */
export function respace(idea: string, vocabulary: Set<string>): string {
  return spaceNegatives(idea)
    .replace(/(으로|로)(?=만[든드들])/g, "$1 ")
    .replace(new RegExp(`(?<=[가-힣]{2}[을를])(?=${[...JOBS].join("|")})`, "g"), " ")
    .replace(/(만드는|만든|해주는|하는|위한)(?=[가-힣])/g, "$1 ")
    .split(/\s+/)
    .map((token) => {
      // 을 and 를 end few nouns, so 노트북을 loses one too; 의 and 로 need a longer word.
      const particle =
        token.match(token.length >= 5 ? /(에서|으로|을|를|의|로)$/ : /(?<=.{2})[을를]$/)?.[0] ?? "";
      return splitWord(token.slice(0, token.length - particle.length), vocabulary) + particle;
    })
    .join(" ");
}

/** A last try for a compound nobody listed: most first halves have two letters. */
export function guessSplit(idea: string): string | null {
  const guess = idea.replace(/(?<![가-힣])([가-힣]{2})([가-힣]{2,})(?![가-힣])/, "$1 $2");
  return guess === idea ? null : guess;
}

export const SOFTWARE = /앱|어플|플랫폼|사이트|프로그램|소프트웨어|솔루션/;
const SERVICE = /(앱|어플|어플리케이션|애플리케이션|플랫폼|사이트|프로그램|소프트웨어|솔루션|서비스)$/;

export function extractKeywords(idea: string): string[] {
  // One-letter words count only as the material (쌀로 만든) or the thing itself (빵, 술).
  const material = idea.match(/(?:^|\s)([가-힣])로\s*만[든드들]/)?.[1];
  const thing = idea.match(/(?:^|\s)([가-힣])$/)?.[1];
  const short = [material, thing].filter((w) => w && !"것거곳게".includes(w));
  const { rest, phrases } = takeNegatives(idea);
  const words = rest
    .replace(PHRASES, " ")
    .split(/[^\p{L}\p{N}]+/u)
    .map((w) => (material && w === `${material}로` ? material : stem(w)))
    .filter((w) => (w.length >= 2 || short.includes(w)) && !GENERIC.has(w.toLowerCase()))
    .map((w) => phrases.get(w) ?? w);
  const unique = [...new Set(words.filter((w, i) => !(DOERS.has(w) && JOBS.has(words[i - 1]))))];
  // Korean puts the thing itself last, so a long idea loses its middle.
  return unique.length > 4 ? [...unique.slice(0, 3), unique.at(-1)!] : unique;
}

// What a service does, not what it is about: 공유 alone leads a parking idea to
// file sharing, and 구독 leads a meal-kit idea to subscription boxes.
const ACTIONS = new Set([
  "공유", "구독", "예약", "비교", "거래", "판매", "구매", "관리", "검색", "연결", "매칭",
  "대여", "중개", "수거", "결제", "상담", "분석", "기록", "연습", "하루", "이용권",
]);

/**
 * What the idea is at heart, and what sets it apart: 강아지똥으로 만드는 커피 is a
 * coffee (core) made with 강아지똥 (feature).
 */
export function understand(idea: string) {
  const keywords = extractKeywords(idea);
  const subjects = keywords.filter((k) => !ACTIONS.has(k));
  const core = subjects.at(-1) ?? keywords.at(-1) ?? null;
  const isJob = core !== null && JOBS.has(core) && !SOFTWARE.test(idea);
  const features = keywords.filter((k) => k !== core);
  // 무선 펜슬을 수리: the job is done to one thing, 무선 펜슬, whose head is 펜슬.
  const things = isJob ? features.filter((f) => !MANNERS.has(f)) : [];
  return {
    keywords,
    core,
    features,
    /** The core is a job done for customers, like 수리. */
    isJob,
    /** What the job is done to: the whole phrase, and the noun the rest of it describes. */
    object: things.length > 0 ? { phrase: things.join(" "), head: things.at(-1)!, words: things } : null,
    isProduct: isJob || !SERVICE.test(idea),
  };
}

export type Understanding = ReturnType<typeof understand>;

export function buildQueries(idea: string, { keywords, core, isProduct }: Understanding) {
  const before = core ? keywords[keywords.indexOf(core) - 1] : undefined;
  return {
    /** Tried only when the full sentence finds no brand. */
    phrase: keywords.join(" "),
    /** Two words together say more than either; worth one category search. */
    specific:
      (isProduct && core ? [before, core].filter(Boolean) : keywords.slice(0, 2)).join(" ") || idea,
  };
}

// Words an answer may use for the same thing.
const RELATED = [
  ["똥", "배설", "대변"],
  ["강아지", "개", "반려견"],
  ["벌레", "곤충"],
  ["비건", "채식", "식물성"],
  ["쓰레기", "폐기물", "재활용"],
  ["무인", "자판기"],
];

/** The features and their near-synonyms, the telling part of a compound (강아지똥 → 똥) first. */
export function twistsOf(features: string[]): string[] {
  const twists = features.flatMap((f) => [
    f,
    ...RELATED.filter((group) => group.some((w) => w.length > 0 && f.includes(w)))
      .sort((a, b) => f.indexOf(b.find((w) => f.includes(w))!) - f.indexOf(a.find((w) => f.includes(w))!))
      .flatMap((group) => group.slice(0, 2)),
  ]);
  return [...new Set(twists)];
}

type CategoryMatch = { query: string; categories: Category[] };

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

/** Whether a category is the market of the core thing itself. */
export function isMarketOf(category: CategoryRef, core: string): boolean {
  return [core, ...(CATEGORY_WORDS[core] ?? [])].some((word) =>
    word.length >= 2 ? compact(category.name_ko).includes(compact(word)) : category.name_ko.split(/\s+/).includes(word),
  );
}

/** GenRank's name match, done on the category list we already hold. */
export function matchNames(keywords: string[], categories: Category[]): CategoryMatch[] {
  return keywords.filter((k) => !k.includes(" ")).map((query) => ({
    query,
    categories: categories.flatMap((c): Category[] => {
      const words = c.name_ko.split(/\s+/);
      const partial =
        (query.length >= 2 && compact(c.name_ko).includes(compact(query))) || // 차 is in 자동차
        CATEGORY_WORDS[query]?.some((w) => c.name_ko.includes(w)) ||
        words.some((w) => w.length >= 2 && !GENERIC.has(w) && query.startsWith(w)); // 세탁물, 세탁 서비스
      const score = c.name_ko === query ? 1 : words.includes(query) ? 0.7 : partial ? 0.5 : 0;
      return score > 0 ? [{ ...c, match: { kind: score === 1 ? "exact" : "name", score } }] : [];
    }),
  }));
}

export function mergeEntities(lists: Entity[][]): Entity[] {
  const best = new Map<string, Entity>();
  for (const entity of lists.flat()) {
    // Weak sound-alikes are unrelated names (치과 예약 → 지구화학).
    if (entity.match?.kind === "sound" && entity.match.score < 0.8) continue;
    const seen = best.get(entity.id);
    if (!seen || (entity.match?.score ?? 0) > (seen.match?.score ?? 0)) best.set(entity.id, entity);
  }
  // A name that merely contains the words is weaker than one close in meaning.
  const partial = (e: Entity) => Number(e.match?.kind === "name" || e.match?.kind === "alias");
  return [...best.values()]
    .sort((a, b) => partial(a) - partial(b) || (b.match?.score ?? 0) - (a.match?.score ?? 0))
    .slice(0, 8);
}

export function rankCategories(
  results: CategoryMatch[],
  entities: Entity[],
  idea = "",
): CategoryRef[] {
  // "치과 예약 플랫폼" is software for clinics, not a clinic.
  const wantsSoftware = SOFTWARE.test(idea);
  const { core, object } = understand(idea);
  const scores = new Map<string, { ref: CategoryRef; score: number }>();
  const add = (ref: CategoryRef, score: number) => {
    const entry = scores.get(ref.key) ?? { ref, score: 0 };
    entry.score += score;
    scores.set(ref.key, entry);
  };
  const subjectPlaced = results.some((r) => !ACTIONS.has(r.query) && r.categories.length > 0);
  for (const { query, categories } of results) {
    // Two words together are more specific; an action alone is not evidence.
    const action = ACTIONS.has(query);
    const weight = query.includes(" ") ? 1.6 : action ? 0.3 : 1;
    for (const c of categories) {
      if (c.brands === 0) continue;
      // For an app, what it does can name its category: 치과 예약 → 병원 예약 앱.
      const does = action && subjectPlaced && wantsSoftware && c.key.startsWith("software-");
      const named = weight === 1 && c.match?.kind !== "question" ? 1.5 : 1; // the subject itself
      // 강아지똥 커피 competes with coffee, not with dogs.
      const focus = wantsSoftware || action || query.includes(" ") ? 1 : query === core ? 2 : object && query !== object.head ? 0.2 : 0.5;
      add(c, (c.match?.score ?? 0) * (does ? 1 : weight * named * focus));
    }
  }
  for (const e of entities) {
    // A brand listed in many categories says little about any one of them.
    for (const c of e.categories) add(c, (e.match?.score ?? 0) / e.categories.length);
  }
  const ranked = [...scores.values()]
    .filter((e) => e.score >= 0.35) // no category is better than a wrong one
    .map((e) => ({
      ...e,
      score: e.score * (!wantsSoftware ? 1 : e.ref.key.startsWith("software-") ? 3 : 0.4),
    }))
    .sort((a, b) => b.score - a.score);
  return ranked
    .filter((e) => e.score >= ranked[0].score / 4)
    .slice(0, 5)
    .map((e) => e.ref);
}

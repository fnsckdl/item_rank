import type { CategoryRef, Entity } from "./genrank";
import { BRANDS } from "./brands.ts";
import { GLOSSARY } from "./glossary.ts";
import { APPS, GOODS, isFood, isShortThing } from "./goods.ts";
import { isOneNoun, phraseOf, read, tidy } from "./grammar.ts";
import { spaceNegatives, takeNegatives } from "./negation.ts";

export const MIN_IDEA = 2;
export const MAX_IDEA = 100; // GenRank's limit for q

// Words that say nothing about the market an idea belongs to.
export const GENERIC = new Set([
  "ai", "앱", "어플", "어플리케이션", "애플리케이션", "서비스", "플랫폼", "사이트", "웹사이트", "웹",
  "프로그램", "소프트웨어", "툴", "시스템", "솔루션", "위한", "위해", "통해", "이용", "사용", "기반", "맞춤", "맞춤형",
  "사람", "사람들", "누구나", "정보", "자동", "온라인", "모바일", "스마트", "쉽게", "간편", "추천", "있는", "없는",
  "업체", "회사", "가게", "매장", "전문점", "샵", "숍", "기업", "사업", "창업",
  "대신", "대행", "커뮤니티", "모임", "곳", "것", "거", "분", "방법", "도움",
  "만든", "만들어", "만들", "넣은", "들어간", "나온", "같은", "특별한", "새로운", "만한", "만", "중", "데",
]);

// Work done for a customer. When an idea ends in one, that is its market: whoever
// repairs things competes with a pencil repairer, not whoever sells pencils.
const JOBS = new Set([
  "수리", "세탁", "청소", "배달", "설치", "제작", "이사", "돌봄", "촬영", "인쇄", "번역", "포장",
  "시공", "철거", "정비", "수선", "도배", "도색", "보관", "편집", "제본", "운송", "소독", "방역",
  "통역", "레슨", "미용", "훈련", "산책", "복원", "복구", "제거", "교체", "대필", "조립",
  "퇴치", "조율", "첨삭", "세척", "리폼", "각인", "점검", "수업", "강습", "강좌", "클래스", "과외",
]);
// How or when the job is done, not what it is done to: 노트북 출장 수리.
const MANNERS = new Set([
  "출장", "방문", "당일", "긴급", "야간", "무료", "저렴", "셀프", "전국", "비대면", "원격", "택배", "정기", "시간",
]);
// Name nothing alone, so the thing before them is meant: 주차 공간, 캠핑 용품, 유명한 …, 10만원 이하 ….
const FAINT = new Set(
  (
    "공간 장소 제품 상품 물건 용품 도구 기기 장비 장치 시설 물품 아이템 콘텐츠 자료 세트 키트 브랜드 종류 문제 상황 기능 재료 소재 부품 " +
    "상태 능력 정도 효과 경험 활동 프로젝트 문화 관련 전용 전문가 고민 습관 생활 일상 시간 프랜차이즈 체인 체인점 지점 패키지 에디션 한정판 " +
    "유명 인기 가성비 가격 비용 금리 수수료 품질 퀄리티 합리적 저렴 저가 고급 프리미엄 최고 신뢰 만족 대비 이하 이상 이내 초기 " +
    "편안 깔끔 느낌 어울리는 여자 남자 전문 특화 활용 구축 시작 창출 가치 채널 마감 임박 " +
    "영상 동영상 가이드 매니저 코디네이터 에이전시 콘셉트 컨셉 부스 소그룹 소규모 단기 초단기 개인 단체 개념 기초 입문 실무 콜라보 " +
    "집중 압축 간단 초소형 특정 분야 대상 실화 기술 모음 노하우 활용법 제품군 용도 신제품 재질 케어 취미 동네 지역 로컬 안전 재난 해외 국내 글로벌 " +
    "어디 중에 센터 사무소 전문샵 매매단지 규모 평판 실력 단가 연계 총괄 과정 대응 기관 수준 " +
    // How it works or where, not what it is.
    "AR VR 증강현실 가상현실 블록체인 빅데이터 IoT 사물인터넷 서울 부산 대구 인천 대전 울산 세종 경기 강원 충북 충남 전북 전남 경북 경남 " +
    "제주도 강릉 속초 춘천 전주 경주 여수 통영 안동 수원 성남 고양 용인 창원 청주시 포항"
  ).split(" "),
);
// 캘린더형 and 기숙사형 say what kind, not what.
const isKind = (word: string) =>
  /[형용식]$/.test(word) && ![GOODS, APPS, GLOSSARY].some((l) => l.has(word)) &&
  [GOODS, APPS, GLOSSARY].some((l) => l.has(word.slice(0, -1)));
export const isFaint = (word: string) =>
  FAINT.has(word) || isKind(word) || /^\d+(만|천|백)?(원|원대|대|회|일|박|년|개월|개|명|인|위|단계|시간|분|주|끼|평)?$/.test(word);
// Whom it is for. The thing itself is what they get: 여행객 짐 배송, 외국인 상담.
const PEOPLE = /(관광객|여행객|외국인|내국인|직장인|대학생|대학원생|유학생|수험생|취준생|청소년|청년|노인|어르신|은퇴자|중장년|자영업자|소상공인|주부|엄마|아빠|부모|부모님|환자|장애인|고객|손님|회원|입주민|근로자|노동자|초보자|신혼부부|농민)$/;
// Say who does the job, but only next to one: 수리 센터, not 데이터 센터.
const DOERS = new Set(["센터", "기사", "대행", "대행사", "전문", "전문점"]);

// "가구" alone means furniture, so household phrases go before splitting.
const PHRASES = /(1인|일인|2인|맞벌이)\s*가구/g;

export function normalizeIdea(raw: string | string[] | undefined): string {
  const text = Array.isArray(raw) ? raw[0] : raw;
  return (text ?? "").replace(/\s+/g, " ").trim().slice(0, MAX_IDEA).trim();
}

const OPENING = /^(내가|제가|나는|저는|나|저|우리가|우리는|혹시|지금|요즘|만약에?)\s+/;
const CLOSING = [
  /\s*(이게|이거|이런 ?게|이런 ?거|그런 ?게|그런 ?거|혹시|벌써|이미)?\s*(있(냐|냐고|나|나요|니|을까|을까요|어|어요|는지|습니까)|없(나|나요|을까|을까요|어|어요))[\s?!.~]*$/,
  /(을|를)?\s*(하|만들|팔|열|차리|내|창업하|시작하|개발하|운영하)(고 ?싶|려고|려는데).*$/,
  /\s*(어때|어떨까|어떤가요|괜찮을까|할까)(요)?[\s?!.~]*$/,
  // Asked as one asks a search engine: 이유식 배달 추천해 줘, 이유식 배달 업체는 어디야?
  /\s*(순위|추천|비교|소개)?\s*(좀\s*)?(추천|소개|비교|안내|부탁|알려|찾아|골라)\s*(좀\s*)?(해\s*)?(줘|주세요|줄래|드려요|합니다)(요)?[\s?!.~]*$/,
  /(은|는)?\s+(어디|뭐|무엇|누구|어느 ?(곳|게|것)|어떤 ?(곳|게|것|제품|브랜드))(가|이|를)?\s*(제일|가장|더)?\s*(야|예요|에요|죠|지|인지|인가요?|일까요?|(있|좋|괜찮|유명|맛있|낫|나)[가-힣]*)?[\s?!.~]*$/,
  /\s+(어디|뭐|무엇|누구)(가|이|를)\s.{1,15}\?+\s*$/,
  /(가|이)\s*(제일|가장|더)?\s*(좋|괜찮|맛있|유명|낫|나)(아|을까|은가|나|어|해)(요)?\s*\?+\s*$/,
  /(?<=[가-힣]{2})\s*해\s*(줘|주세요)[\s?!.~]*$/,
  /(?<=[가-힣]{2}|[A-Za-z0-9)]|(^|\s)(?![있없하되])[가-힣])(은|는)\s*\?+\s*$/,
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

const NOTHING =
  /^(내|나의|우리|새(?!\s?앱)|새로운|신규|좋은|요즘|뜨는|유망한?|소자본|1인|창업|사업|스타트업|장사|아이[템탬텝텐]|아이디어(?!\s?(앱|어플|플랫폼|서비스))|상품|제품|물건|서비스|앱|어플|플랫폼|가게|매장|업체|회사|브랜드|용?\s)+$/;

/** Whether an idea leaves out what it is, like 창업 아이템. Then every field is shown instead of one market. */
export const saysNothing = (idea: string) => NOTHING.test(idea);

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

// Words that only look like a compound of something we know: 국회의원 is no 의원.
export const WHOLE = new Set([
  "국회의원", "마찬가지", "공산주의자", "메타버스", "오픈소스", "수화기", "이사장", "이사회", "시험관", "경비원",
  "아이디어", "아이리스", "아이러니", "아이엘츠", "아이크림", "아이섀도우", "사무라이", "애프터라이프", "블록체인",
  "스파클링", "스프레드시트", "헤어스타일", "렌즈삽입술", "탄수화물", "실내복", "카드뉴스", "교환학생", "스마트스토어",
  "인스타그램", "마이크로", "자동화", "바가지", "그림자", "지도자", "소비자", "스파이", "대학원생",
]);

// What people do with a thing, said as a noun: 화장실찾기 is about a 화장실.
const DEED = new RegExp(
  "^(.*)((?:구하|찾|사|팔|내놓|알아보|꾸미|만들|그리|쓰|읽|듣|빌리|키우|기르|빼|모으|아끼|만나|사귀|나누|풀|외우|배우|가르치|세우|짜|" +
    "고치|보내|고르|맡기|돌보|잡|찍|지우|바꾸|먹|챙기|치우|버리|옮기|입)기)$",
);

// One-letter things that say what a longer word is: 피자빵 is a 빵, 꿀떡 a 떡.
export const SHORT_THING = /[빵떡잼옷]$/;

// A 세탁업 is what a 세탁 업체 does. 업 ends other words too, 수업 and 작업, which 중개+업 only looks like.
const TRADE = /^(.*(?:중개|소개|제공|가공|생산|수산|축산|부동산|공사|이사|검사|조사|촬영|경영|운영|폐기|택시|전시)|.+[^수작사기창취졸실영부휴개폐파협학생본직산공상농어임광백팝셋픽웜크트즈일드벨시쉬])업[소자]?$/;

// 매장 and 모임 are dropped as saying nothing, which they do in 매장관리 and 독서모임.
const HALF_GENERIC = new RegExp(`^(${[...GENERIC].join("|")})|(${[...GENERIC].join("|")})$`, "i");

/**
 * A listed compound in two words, when it is what its second half says: 게이밍의자 (gaming
 * chair) is a 의자 (chair). 물티슈 (wet wipes) is no 티슈 (tissue) and stays whole.
 */
function partsOf(word: string): string | null {
  const whole = GOODS.get(word)!.en;
  for (let at = 2; at <= word.length - 2; at++) {
    const [first, second] = [word.slice(0, at), word.slice(at)];
    // 스마트 is dropped as saying nothing, which it does in 스마트안경.
    if (GENERIC.has(first.toLowerCase()) || (!GLOSSARY.has(first) && !GOODS.has(first) && !PREFIXES.includes(first))) continue;
    const plain = GOODS.get(second)?.en ?? GLOSSARY.get(second)?.en;
    if (plain?.some((p) => whole.some((w) => w !== p && w.endsWith(` ${p}`)))) return `${first} ${second}`;
  }
  return null;
}

function splitWord(word: string, vocabulary: Set<string>): string {
  if (/^[가-힣]{3,}$/.test(word) && SHORT_THING.test(word) && !GOODS.has(word)) {
    return `${splitWord(word.slice(0, -1), vocabulary)} ${word.at(-1)}`;
  }
  const shop = word.match(/^(.+)(업체|회사|가게|매장|전문점|(?<=...)[샵숍])$/);
  if (shop && !GOODS.has(word) && (shop[1].length >= 2 || GOODS.has(shop[1]))) return `${splitWord(shop[1], vocabulary)} ${shop[2]}`;
  // A 정육점 sells 정육, and 과자류 are 과자.
  const kind = !GOODS.has(word) && !isFaint(word) ? word.match(/^(.{2,})([점류])$/) : null;
  if (kind && GOODS.has(kind[1])) return splitWord(kind[1], vocabulary) + (kind[2] === "점" ? " 가게" : "");
  // A 치킨집 sells 치킨. Where 술 is bought is not where a 술집 stands, so that one stays whole.
  const food = word.endsWith("집") ? GOODS.get(word.slice(0, -1)) : undefined;
  const place = GOODS.get(word)?.markets;
  if (food && isFood(food) && (!place || place.some((m) => food.markets.includes(m)))) {
    return `${splitWord(word.slice(0, -1), vocabulary)} 가게`;
  }
  if (!/^[가-힣A-Za-z]+$/.test(word) || GENERIC.has(word) || WHOLE.has(word) || vocabulary.has(word)) return word;
  const done = (part: string) => JOBS.has(part) || ACTIONS.has(part);
  const starts = (part: string) =>
    [GOODS, GLOSSARY, APPS, GENERIC].some((known) => known.has(part)) || PREFIXES.includes(part);
  const trade = !GOODS.has(word) && !APPS.has(word) ? word.match(TRADE)?.[1] : undefined;
  if (trade) {
    const parts = splitWord(trade, vocabulary);
    if (parts !== trade || starts(trade) || done(trade)) return `${parts} 업체`;
  }
  const cost = word.match(/^(.{2,})(비|료)$/)?.[1];
  if (cost && JOBS.has(cost)) return `${cost} 비용`;
  // 산책대행 is 산책 done for others; 구매대행 is a business of its own.
  const proxy = word.match(/^(.{2,})대행$/)?.[1];
  if (proxy && !ACTIONS.has(proxy)) return `${splitWord(proxy, vocabulary)} 대행`;
  // Work and what it is done to stay two words, also when listed as one: 꽃배달 is 배달 of 꽃.
  for (let at = 1; at <= word.length - 2; at++) {
    const [thing, work] = [word.slice(0, at), word.slice(at)];
    const known = at > 1 ? starts(thing) && !GENERIC.has(thing) && !(ACTIONS.has(thing) && GOODS.has(word)) : isShortThing(thing); // 체험학습
    if (known && done(work)) return `${splitWord(thing, vocabulary)} ${work}`;
  }
  const deed = word.match(DEED);
  if (deed?.[1] && (deed[1].length > 1 ? starts(deed[1]) : isShortThing(deed[1]))) {
    return `${splitWord(deed[1], vocabulary)} ${deed[2]}`;
  }
  if (word.length < 4 || (APPS.has(word) && (word.endsWith("기") || HALF_GENERIC.test(word)))) return word;
  if (BRANDS.has(word)) return word;
  if (GOODS.has(word)) return partsOf(word) ?? word;
  if (APPS.has(word) && isOneNoun(word)) return word; // 파워포인트
  if (word.endsWith("용") && (GOODS.has(word.slice(0, -1)) || GLOSSARY.has(word.slice(0, -1)))) return word;
  const ends = (part: string) => vocabulary.has(part) || GOODS.has(part) || done(part);
  const service = word.match(SERVICE_WORDS);
  if (service) return `${splitWord(service[1], vocabulary)} ${service[2]}`;
  // 노이즈캔슬링 has its own translation, and no 슬링 in it; 정기배송 is still a 배송.
  if (GLOSSARY.has(word) && !done(word.slice(2))) return word;
  const cuts = Array.from({ length: word.length - 3 }, (_, at) => [word.slice(0, at + 2), word.slice(at + 2)]);
  const cut =
    cuts.find(([head, end]) => ends(end) && (starts(head) || vocabulary.has(head))) ??
    // The longest known ending: 강아지똥커피 is a 커피.
    cuts.find(([, end]) => ends(end) && (end.length > 2 || !isOneNoun(word)));
  if (cut) return `${splitWord(cut[0], vocabulary)} ${cut[1]}`;
  // Two letters begin too many words, 스프레이 and 브라질리언, so there the rest must be known too.
  const known = cuts.findLast(
    ([head, end]) =>
      PREFIXES.includes(head) || (head.length > 2 ? starts(head) || vocabulary.has(head) : starts(head) && APPS.has(end)),
  );
  return known ? known.join(" ") : word;
}

/** Words of a listed thing typed apart: 물 티슈 is a 물티슈, as spaces need not be right. */
function joinListed(tokens: string[], vocabulary: Set<string>): string[] {
  return tokens.reduce<string[]>((out, token) => {
    const before = out.at(-1) ?? "";
    const [, end = token, particle] = token.match(/^(.+?)([을를이가은는의]|으로|로)?$/) ?? [];
    const empty = GENERIC.has(before) || GENERIC.has(end);
    const joined = [end + (particle ?? ""), end]
      .map((word) => before + word)
      .find((word) => GOODS.has(word) || APPS.has(word) || BRANDS.has(word) || vocabulary.has(word) || (!empty && GLOSSARY.has(word)));
    if (before.length === 0 || !joined || splitWord(joined, vocabulary) !== joined) return [...out, token];
    return [...out.slice(0, -1), before + token];
  }, []);
}

/** Puts back the spaces GenRank's search needs; people need not type them. */
export function respace(idea: string, vocabulary: Set<string>): string {
  const tokens = spaceNegatives(tidy(idea))
    .replace(/(으로|로)(?=만[든드들])/g, "$1 ")
    .replace(new RegExp(`(?<=[가-힣]{2}[을를])(?=${[...JOBS].join("|")})`, "g"), " ")
    .replace(/(만드는|만든|해주는|하는|위한)(?=[가-힣])/g, "$1 ")
    .split(/\s+/)
    .map((token) => {
      // 을 and 를 end few nouns, so 노트북을 loses one too; 의 and 로 need a longer word, and no 강의.
      const listed = listedIn(token); // 아바타로 is 아바타+로, no 타로
      const particle = listed ? token.slice(listed[0].length) :
        token.match(
          token.length >= 5 ? /(에서|에게|에|으로|을|를|(?<![강회정주동문건상하합논심편수한모임토협])의|로)$/ : /(?<=.{2})[을를]$/,
        )?.[0] ?? "";
      return splitWord(token.slice(0, token.length - particle.length), vocabulary) + particle;
    });
  return joinListed(tokens, vocabulary).join(" ");
}

/** A last try for a compound nobody listed: most first halves have two letters. */
export function guessSplit(idea: string): string | null {
  const guess = idea.replace(/(?<![가-힣])([가-힣]{2})([가-힣]{2,})(?![가-힣])/, "$1 $2");
  return guess === idea ? null : guess;
}

const APP = "앱|어플|어플리케이션|애플리케이션|플랫폼|사이트|프로그램|소프트웨어|툴|솔루션";
// AI has no market of its own, but what it does for people is always software.
const AI = /(^|\s)(AI|인공지능)(가|이|를|을|로|으로|에게)?(\s.*(도구|서비스))?$/i;
const SERVICE = new RegExp(`(${APP}|서비스)$`);
const SOFTWARE = new RegExp(`(${APP})(\\s*(서비스|개발|제작|만들기|운영|창업))?$`);
// A 예약 시스템 is software, a 환기 시스템 is not.
const RUNS = /(관리|예약|주문|추천|분석|운영|결제|정산|인식|탐지|예측|진단|매칭|거래|투표|학습|평가|모니터링|자동화)\s?시스템$/;

// What people take part in is a 프로그램 too.
const TAKES_PART = /(체험|체험학습|멘토링|돌봄|교육|캠프|치료|재활|견학|투어|봉사|행사|여행|관광|훈련|힐링|놀이)\s?프로그램$/;

/** Whether the thing itself is an app: 앱으로 주문하는 세탁소 is a laundry. */
export const isApp = (idea: string) => !TAKES_PART.test(idea.trim()) && [SOFTWARE, AI, RUNS].some((app) => app.test(idea.trim()));

// Listed words that are more often said as something else: 선물 사기 좋은, 집에 가면.
const EITHER = new Set(["가면", "사기", "위로", "귀가", "수도", "매일", "해주세요", "비오는날", "그릴"]);
const isListed = (word: string) =>
  word.length >= 2 && !EITHER.has(word) && !GENERIC.has(word.toLowerCase()) && word.match(DEED)?.[1] !== "" &&
  [GOODS, APPS, GLOSSARY, BRANDS, ACTIONS, JOBS].some((list) => list.has(word));

const closed = (word: string) => (word.charCodeAt(word.length - 1) - 0xac00) % 28 > 0;

/** A listed word at the start of a token, and the particle after it. */
function listedIn(token: string): [string, string] | null {
  if (isListed(token)) return [token, ""];
  const [, word, particle] = token.match(/^(.{2,}?)(을|를|이|가|은|는|와|과|이나|나|이랑|랑|으로|로|에서|에|의|들|용)$/) ?? [];
  if (!word || !isListed(word)) return null;
  // 투자 and 전문 both end in a word with 가, but only a vowel takes the particle.
  if (/^(을|이|은|과|이나|이랑|으로)$/.test(particle) && !closed(word)) return null;
  if (/^(를|가|는|와|나|랑)$/.test(particle) && closed(word)) return null;
  return [word, particle === "용" ? "" : particle];
}

// Ends in 에 or 과 by itself: 나중에, 산부인과, 심리학과.
const NO_PARTICLE = /^(나중|동시|한번|단번|한꺼번|때문|덕분|이외|평소)에$|(학|부인|신경|정신|항문)과$/;

/** A noun the analyzer does not know swallows its particle: 등드름에, 오픽이나, 배잼과. */
function swallowedIn(token: string): [string, string] | null {
  const [, word, particle] = token.match(/^([가-힣]{2,}?)(에|이나|과)$/) ?? [];
  if (!word || NO_PARTICLE.test(token) || (particle !== "에" && !closed(word))) return null;
  return isOneNoun(token) ? [word, particle] : null;
}

/** The words of an idea in the order they matter, the thing itself last. */
function readIdea(idea: string) {
  const { rest, phrases } = takeNegatives(tidy(idea).replace(/(?<=[가-힣]{2}\s?)없이(?=\s)/g, "없는"));
  // A word we know is read whole: the analyzer takes 담요 for 담다, 옷 대여 for 옷대이다 and
  // 이층침대 for a 층침대.
  const written = rest.replace(PHRASES, " ").trim().split(/\s+/);
  const last = written.findLastIndex((token) => !GENERIC.has(token) && !isFaint(token));
  const tokens = written.map((token, at) => {
    if (token.endsWith("기") && /^(좋|편|쉬|쉽|딱|적합)/.test(written[at + 1] ?? "")) return token; // 선물하기 좋은
    const alone = at === last && GOODS.has(token) && !GENERIC.has(token);
    const known = alone || WHOLE.has(token) ? [token, ""] : (listedIn(token) ?? (at < written.length - 1 ? swallowedIn(token) : null));
    if (!known) return token;
    const name = `NEG${phrases.size}`;
    phrases.set(name, known[0]);
    return name + known[1];
  });
  const said = read(tokens.join(" "), (w) => GENERIC.has(w.toLowerCase()));
  const named = (word: string) => word.replace(/NEG\d+/g, (name) => phrases.get(name) ?? name);
  const words = said.words.map(named);
  const job = said.job && named(said.job);
  // An 인터넷 서점 is a 서점 online; an 인터넷 설치 is about the line.
  const online = words.slice(words.indexOf("인터넷") + 1).some((w) => w !== "인터넷" && !w.includes(" ") && !ACTIONS.has(w) && !JOBS.has(w) && !isFaint(w) && (GOODS.has(w) || APPS.has(w)));
  return {
    // 맥주 comes last in 수제 맥주, 과일 맥주 too.
    said: words.filter((w, i) => words.lastIndexOf(w) === i && !(online && w === "인터넷") && !(DOERS.has(w) && (JOBS.has(words[i - 1]) || words[i - 1] === job))),
    job,
  };
}

const MAX_WORDS = 4;

// Moves the thing to another market, so it stays when others go: 유아 책상, 반려묘 모래.
const FOR = /^(고양이|반려묘|노령묘|강아지|반려견|애견|노령견|반려동물|펫|햄스터|토끼|앵무새|소동물|아기|신생아|영유아|유아|유아동|어린이|아이|키즈|아동|초등학생|캠핑|차박|등산|차량|자동차|골프|러닝|자전거|낚시|수영|스키|식물|반려식물|여성|남성|임산부|시니어|중고|무선|유선|휴대용|전기|무인|비건|AI|인공지능|스마트)용?$/;

/** The words of a long idea that say most: the thing itself, then those that are known. */
function shorten(words: string[], core: string | null): string[] {
  if (words.length <= MAX_WORDS) return words;
  const nearest = words.slice(0, words.indexOf(core ?? "")).findLast((w) => !isFaint(w) && !ACTIONS.has(w) && !MANNERS.has(w));
  const telling = (word: string) =>
    word === core ? 5 : word === nearest ? 4 // 의류 in 헌옷 리폼 의류 제작
    : isFaint(word) ? 0 : ACTIONS.has(word) || MANNERS.has(word) ? 1
    : FOR.test(word) ? 3.5 : GOODS.has(word) ? 3.2 : [APPS, GLOSSARY].some((l) => l.has(word)) || phraseOf(word) ? 3 : 2;
  const kept = new Set([...words].sort((a, b) => telling(b) - telling(a)).slice(0, MAX_WORDS));
  return words.filter((w) => kept.has(w));
}

export function extractKeywords(idea: string): string[] {
  return understand(idea).keywords;
}

// What a service does, not what it is about: 공유 alone leads a parking idea to
// file sharing, and 구독 leads a meal-kit idea to subscription boxes.
export const ACTIONS = new Set([
  "공유", "구독", "예약", "비교", "거래", "판매", "구매", "관리", "검색", "연결", "매칭",
  "대여", "중개", "배송", "수거", "결제", "상담", "분석", "기록", "연습", "하루", "이용권",
  "교환", "나눔", "신고", "알림", "정산",
  "작성", "진단", "해결", "견적", "양도", "준비", "할인", "신청", "등록", "확인", "조회", "측정", "계산", "저장",
  "전송", "생성", "변환", "설계", "기획", "운영", "홍보", "모집", "체험", "지원", "처리", "작업", "평가", "검사",
  "복용", "참여", "섭외", "소개", "제공", "선택", "수집", "전달", "발송", "추적", "감지", "안내", "후기", "리뷰", "정리",
  "공부", "학습", "예방", "방지", "검토",
  "유통", "제조", "생산", "납품", "수출", "재판매", "개발", "발행", "발굴", "개최", "출간", "큐레이션", "코칭", "코디", "서포트",
  "대화", "개원", "동행", "주문", "매매", "매입", "도매", "소매", "도소매", "수입", "수출입", "임대", "위탁", "알선", "대리", "가공", "운용",
  "발급", "접수", "검증", "배치", "감상", "보급", "취급", "보호", "강화", "개선", "회복", "완화", "유지", "향상", "극복",
  "요약", "양성", "역수출", "모금", "낭독", "컨설턴트", "자문", "커스텀", "리메이크", "아카이빙", "연구", "탐방", "해설", "기부", "회수", "재사용", "폐기",
]);

// A 샤브샤브 식당 competes with those who serve 샤브샤브, not with every 식당.
const EATERY = /^(식당|음식점|레스토랑|맛집)$/;
const isDish = (word: string) => GOODS.has(word) && isFood(GOODS.get(word)!);

const CLEVER = /^(AI|인공지능|스마트|맞춤|자동)형?(?:가|이|를|을|로|으로)?$/;

/**
 * AI, 스마트 and 맞춤 say nothing of an app, but they set a thing apart: an AI 키보드 is not
 * just any 키보드. Puts back the one written before the thing, in its place.
 */
function withClever(idea: string, said: string[], core: string): string[] {
  const written = tidy(idea);
  let at = 0;
  for (const token of written.split(/\s+/)) {
    const word = token.match(CLEVER)?.[1];
    const start = written.indexOf(token, at);
    at = start + token.length;
    if (!word || said.some((w) => w.includes(word)) || written.indexOf(core, at) < 0) continue;
    const next = said.findIndex((w) => written.indexOf(w, at) >= 0);
    return said.toSpliced(next < 0 ? said.indexOf(core) : next, 0, word);
  }
  return said;
}

/**
 * What the idea is at heart, and what sets it apart: 강아지똥으로 만드는 커피 is a
 * coffee (core) made with 강아지똥 (feature).
 */
export function understand(idea: string) {
  const { said: all, job } = readIdea(idea);
  const said = all.filter((k, i) => !(EATERY.test(k) && i > 0 && isDish(all[i - 1])));
  // A description is never the thing itself while there is a noun: 혼자 사는 사람을 위한 상담 is a 상담.
  const nouns = said.filter((k) => !k.includes(" ") && !phraseOf(k));
  const subjects = nouns.filter((k) => !ACTIONS.has(k));
  // 세차 출장 is a 세차 and 주차 공간 about 주차. Of two actions the first is done to: 견적 비교.
  const core =
    subjects.findLast((k) => !MANNERS.has(k) && !isFaint(k) && !PEOPLE.test(k)) ??
    nouns.find((k) => ACTIONS.has(k) && (GOODS.has(k) || APPS.has(k))) ??
    subjects.findLast((k) => GOODS.has(k) && !isFaint(k)) ?? // 택배 in 무거운 물건 택배
    subjects.findLast((k) => !MANNERS.has(k)) ?? subjects.at(-1) ?? nouns[0] ?? said.at(-1) ?? null;
  const isJob = core !== null && (JOBS.has(core) || core === job) && !isApp(idea);
  const isThing = core !== null && !isJob && !isApp(idea) && !SERVICE.test(idea) && !GENERIC.has(core.toLowerCase());
  const words = isThing ? withClever(idea, said, core) : said;
  return arrange(shorten(words, core), core, isJob, isJob || !SERVICE.test(idea));
}

/** What the words of an idea are to one another. */
function arrange(keywords: string[], core: string | null, isJob: boolean, isProduct: boolean) {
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
    isProduct,
    /** A shop looked for in the market of its wares, whose brands make them and run no such shop. */
    onlyWares: false,
  };
}

export type Understanding = ReturnType<typeof understand>;

/** The same idea without some of its words. The thing itself stays, and never stands on a mere action. */
export function without(understanding: Understanding, drop: (word: string) => boolean): Understanding {
  const { core, isJob, isProduct } = understanding;
  const keywords = understanding.keywords.filter((w) => w === core || !drop(w));
  const telling = keywords.some((w) => !drop(w) && !ACTIONS.has(w));
  return telling && keywords.length < understanding.keywords.length ? arrange(keywords, core, isJob, isProduct) : understanding;
}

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
  ["무선", "블루투스"],
  ["AI", "인공지능"],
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

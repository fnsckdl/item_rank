import { phraseOf } from "./grammar.ts";
import { without, type Understanding } from "./idea.ts";
import { describeAbroad } from "./phrases.ts";

// Which words of an idea to look for in what AI says of a brand. The market is found with all
// of them, but a brand is no closer to 유명한 떡볶이 전문점 for calling itself 유명 or 전문.

const HOLLOW = new Set(
  (
    "제품 상품 물건 물품 용품 브랜드 제조사 유형 맛 물맛 아이템 도구 기기 장비 장치 시설 공간 장소 자리 자료 종류 기능 효과 상태 능력 정도 수준 단위 규모 크기 기간 과정 절차 " +
    "성능 실력 품질 퀄리티 가격 비용 단가 요금 이용료 구독료 수강료 원비 식대 선임비 만족도 명성 평판 신뢰 만족 가치 느낌 정성 " +
    "전용 전문 전문샵 특화 관광특화 동반 대상 관련 연계 중심 위주 활용 용도 목적 특정 분야 적합 가능 필요 필수 유용 유익 이해 " +
    "제공 지원 서포트 처리 작업 진행 참여 확인 조회 준비 신청 등록 접수 선택 소개 전달 보급 취급 해결 대응 구매 구축 시작 창출 형성 보유 채택 발전 " +
    "인정 참고 착용 협의 진전 예방 방지 완화 개선 강화 향상 증진 유지 극복 해소 총괄 모음 제품군 " +
    "유명 인기 최고 대표적 본격적 전반적 합리적 사회적 양질 유망 신상 깔끔 편안 소장 소문난 대비 이하 이상 이내 초기 중시 주요 실제 불편 문제 상황 경험 " +
    "우리 하나 세상 국민 올해 현재 전월 직후 건당 센터 지점 사무소 기관 의학과 매매단지 필독 경쟁 팔로우 평당 렌탈료 대관료 선임 가입 의미 부족 치열 통째 " +
    "걱정 부담 누구 달기 " +
    // What the analyzer leaves of 살 만한, 읽을 책, 사두기 좋은 and 신기 편한.
    "만한 어디 중에 때 읽을 사두기 쟁여두기 신기 차기 든 드는 세지 사려 보이는 적은"
  ).split(" "),
);
// Everyone wants 좋은 and 맛있는.
const PRAISE = new Set("좋 맛있 괜찮 낫 만하 유명하 잘하 뛰어나 훌륭하 믿 추천되 알려지 알맞 어울리 새롭".split(" "));
// Verbs that say nothing by themselves: 살 수 있는, 믿고 맡길, 때 쓰는.
const LIGHT = new Set(
  "하 되 있 주 부럽 사 팔 쓰 쓰이 찾 보 읽 듣 먹 먹이 가 가보 가주 오 와주 맡기 받 넣 내 찍 두 고르 즐기 이용하 이용되 보이 생각나 보내 배우".split(" "),
);
const EMPTY_NOUN = /^(수|때|것|거|곳|데|줄|분|집|돈|평|사람|요즘|현재)$/;

/** Praise and filler, which every brand would claim: 가장 좋은, 믿고 맡길 수 있는, 부담 없는. */
function isHollow(word: string): boolean {
  if (HOLLOW.has(word) || /^\d+(차|등급|위)$/.test(word)) return true;
  if (/^(부담|걱정|고민|문제) (없는|적은)$/.test(word)) return true;
  const clauses = phraseOf(word);
  if (!clauses) return false;
  const only = (verbs: Set<string>) =>
    clauses.every(({ verb, nouns }) => verbs.has(verb) && nouns.every((n) => EMPTY_NOUN.test(n.text) || HOLLOW.has(n.text)));
  if (only(PRAISE)) return true;
  if (describeAbroad(word, "en", () => null)) return false;
  return /(^| )(가장|제일|꼭) /.test(word) || only(new Set([...PRAISE, ...LIGHT]));
}

/** The idea by the words that tell one brand from another. */
export const telling = (understanding: Understanding) => without(understanding, isHollow);

const PLACES = new Set(
  (
    "서울 부산 대구 인천 광주 대전 울산 세종 경기도 강원 강원도 충북 충남 충청도 전북 전남 전라도 경북 경남 경상도 제주 제주도 서귀포 울릉도 독도 " +
    "수원 성남 용인 부천 안산 안양 남양주 평택 의정부 시흥 파주 김포 군포 오산 하남 과천 가평 양평 포천 춘천 원주 강릉 태백 속초 삼척 홍천 평창 철원 양양 " +
    "청주 청주시 충주 제천 단양 천안 보령 아산 서산 당진 태안 전주 군산 익산 정읍 남원 김제 무주 고창 목포 여수 순천 나주 광양 담양 해남 완도 진도 신안 " +
    "포항 경주 김천 안동 영주 영천 문경 경산 창원 통영 김해 밀양 거제 산청 거창 합천 고군산군도 " +
    "한강 강남 홍대 성수동 이태원 명동 종로 북촌 서촌 익선동 여의도 잠실 해운대 광안리 남대문 동대문 지리산 설악산 한라산"
  ).split(" "),
);
const WON = /^(\d+)?(만|천|백)?(원|원대|원짜리)$/;

/** Korean places and prices, which no brand abroad can match: 서울 원룸 청소, 10만원 이하 이어폰. */
export const isKoreanOnly = (word: string) => PLACES.has(word) || WON.test(word);

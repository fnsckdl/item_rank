import { isMarketOf, type Understanding } from "./idea.ts";
import { negationOf } from "./negation.ts";
import type { CategoryRef } from "./genrank";
import type { Described } from "./score";

export type AbroadLanguage = "en" | "ja";

// GenRank searches each index in its own language and has no translation, so the words
// ideas are made of are listed here: Korean | English, … | Japanese, …
const GLOSSARY = `
무선|wireless,cordless,bluetooth,AirPods,Buds|ワイヤレス,無線,コードレス,Bluetooth
유선|wired|有線
블루투스|bluetooth|Bluetooth,ブルートゥース
휴대용|portable,travel-size|携帯,ポータブル
전기|electric|電気,電動
전동|electric,motorized|電動
수제|handmade,homemade,craft|手作り,ハンドメイド,クラフト
중고|used,secondhand,second-hand,pre-owned,resale|中古,リユース,古着
무인|unmanned,self-service,unattended,vending|無人,セルフ,自販機
비건|vegan,plant-based|ヴィーガン,ビーガン,植物性
저당|low-sugar,low sugar|低糖質,低糖
무설탕|sugar-free,sugar free,no sugar|無糖,砂糖不使用,シュガーフリー
디카페인|decaf,decaffeinated|デカフェ,カフェインレス
친환경|eco-friendly,sustainable|エコ,環境に優しい,サステナブル
접이식|folding,foldable|折りたたみ,折り畳み
일회용|disposable,single-use|使い捨て
유기농|organic|オーガニック,有機
냉동|frozen|冷凍
미니|mini,compact|ミニ,コンパクト
반려동물|pet,pets|ペット
강아지|dog,puppy|犬,ドッグ
강아지똥|dog poop,dog waste|犬の糞,犬のフン
고양이|cat,kitten|猫,キャット
어린이|kids,children,child|子供,子ども,キッズ
유아|toddler,baby,infant|幼児,ベビー,赤ちゃん
여성|women,female|女性,レディース
남성|men,male|男性,メンズ
시니어|senior,seniors,older adults,elderly|シニア,高齢者
영어|English|英語,英会話
일본어|Japanese|日本語
중국어|Chinese|中国語
한국어|Korean|韓国語
회화|conversation,speaking|会話
학원|academy,school,classes|塾,教室,スクール
과외|tutoring,tutor|家庭教師
쌀|rice|米粉,お米
빵|bread,bakery|パン,ベーカリー
커피|coffee|コーヒー,珈琲
버거|burger|バーガー
피자|pizza|ピザ
치킨|chicken|チキン,唐揚げ
떡볶이|tteokbokki|トッポッキ
김밥|gimbap,kimbap|キンパ
샐러드|salad|サラダ
도시락|bento,lunch box,prepared meal|弁当
밀키트|meal kit|ミールキット
맥주|beer|ビール
와인|wine|ワイン
화장품|cosmetics,makeup,skincare|化粧品,コスメ
향수|perfume,fragrance|香水
이어폰|earbuds,earphone,in-ear,AirPods,Buds|イヤホン
헤드폰|headphone,headset|ヘッドホン,ヘッドフォン
노트북|laptop,notebook computer,MacBook|ノートパソコン,ノートPC,パソコン,MacBook
컴퓨터|computer,PC|パソコン,PC
태블릿|tablet,iPad|タブレット,iPad
휴대폰|phone,smartphone,iPhone|スマホ,スマートフォン,iPhone
스마트폰|smartphone,phone,iPhone|スマホ,スマートフォン,iPhone
키보드|keyboard|キーボード
마우스|computer mouse,mouse|マウス
펜슬|pencil,stylus|ペンシル,スタイラス,タッチペン
연필|pencil|鉛筆
가방|bag,handbag,purse|バッグ,鞄,かばん
신발|shoe,sneaker,footwear|靴,スニーカー,シューズ
운동화|sneaker,running shoe|スニーカー,運動靴
옷|clothes,clothing,apparel|服,衣類,洋服
의류|clothes,clothing,apparel|服,衣類
명품|luxury,designer|ブランド品,高級ブランド,ハイブランド
이불|duvet,comforter,bedding|布団
가구|furniture|家具
가전|appliance|家電
에어컨|air conditioner,AC unit,air conditioning|エアコン
자동차|car,auto,vehicle|車,自動車
자전거|bicycle,bike|自転車
집|home,house|家,住宅
꽃|flower,florist|花,フラワー
꽃집|florist,flower shop|花屋,フラワーショップ
책|book|本,書籍
장난감|toy|おもちゃ
보험|insurance|保険
대출|loan|ローン
주식|stock,stocks|株,株式
휴지|toilet paper,tissue,bath tissue|トイレットペーパー,ティッシュ
치과|dental,dentist|歯科,歯医者
피부과|dermatology,dermatologist|皮膚科
병원|hospital,clinic,doctor|病院,クリニック
헬스장|gym,fitness center|ジム
요가|yoga|ヨガ
다이어트|weight loss,diet|ダイエット
주차|parking|駐車
주차장|parking,parking lot|駐車場
숙소|lodging,accommodation,hotel|宿,ホテル,宿泊
여행|travel,trip|旅行
수리|repair,fix|修理,リペア
세탁|laundry,dry cleaning,dry cleaner,cleaning|クリーニング,洗濯
청소|cleaning,cleaner|掃除,清掃,クリーニング
배달|delivery|配達,デリバリー,出前
설치|installation,install|設置,取り付け,工事
제작|custom-made,production|制作,製作
이사|moving,mover|引越,引っ越し
돌봄|care,sitter,sitting|お世話,シッター,介護
촬영|photography,photo shoot|撮影
인쇄|printing|印刷
번역|translation|翻訳
포장|packing,packaging|梱包,包装
시공|construction,contractor|施工
정비|maintenance,mechanic,auto repair|整備
출장|on-site,mobile,in-home,come to you|出張,訪問
당일|same-day,same day|当日,即日
공유|sharing,shared|シェア
구독|subscription|サブスク,定期便
예약|booking,appointment,reservation|予約
비교|compare,comparison|比較
거래|marketplace,buy and sell,resale|売買,フリマ,取引
판매|sell,selling|販売
관리|management,tracking|管理
매칭|matching|マッチング
대여|rental,rent|レンタル
중개|broker,brokerage|仲介
수거|pickup,pick-up,collection|集荷,回収
상담|counseling,consultation|相談,カウンセリング
분석|analysis,analytics|分析
기록|tracking,log,journal|記録
연습|practice|練習
`;

const LATIN = /^[A-Za-z0-9+.-]+$/;
const TABLE = new Map(
  GLOSSARY.trim()
    .split("\n")
    .map((line) => {
      const [ko, en, ja] = line.split("|");
      return [ko, { en: en.split(","), ja: ja.split(",") }] as const;
    }),
);

const NEGATIVES: [RegExp, Record<AbroadLanguage, string[]>][] = [
  [/젖/, { en: ["waterproof", "water-resistant", "water resistant"], ja: ["防水", "撥水", "濡れない", "水に強い"] }],
  [/찢/, { en: ["tear-resistant", "rip-resistant", "won't tear"], ja: ["破れにくい", "破れない"] }],
  [/깨지/, { en: ["shatterproof", "unbreakable", "shatter-resistant"], ja: ["割れない", "割れにくい"] }],
  [/미끄/, { en: ["non-slip", "slip-resistant", "anti-slip"], ja: ["滑り止め", "滑りにくい"] }],
  [/구겨/, { en: ["wrinkle-free", "wrinkle-resistant"], ja: ["シワになりにくい", "ノーアイロン"] }],
  [/맵|매운/, { en: ["mild", "not spicy"], ja: ["辛くない", "甘口"] }],
  [/냄새/, { en: ["odorless", "odor-free", "odor control"], ja: ["無臭", "防臭", "消臭"] }],
  [/소음|시끄/, { en: ["quiet", "silent", "noiseless"], ja: ["静音", "静か"] }],
  [/먼지/, { en: ["lint-free", "dust-free", "low-lint"], ja: ["紙粉が少ない", "ホコリが出にくい"] }],
];

/** The word in the other language, or null when the list does not have it. */
export function translate(word: string, language: AbroadLanguage): string[] | null {
  const negative = negationOf(word) && NEGATIVES.find(([re]) => re.test(word));
  if (negative) return negative[1][language];
  return TABLE.get(word)?.[language] ?? (LATIN.test(word) ? [word] : null);
}

function mentions(text: string, term: string): boolean {
  if (!/^[\x20-\x7e]+$/.test(term)) return text.includes(term);
  // Whole words with their plural, so "pen" is not found in "open".
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![A-Za-z0-9])${escaped}(?:e?s)?(?![A-Za-z0-9])`, "i").test(
    text.replace(/\bWIRED\b/g, ""), // the magazine, quoted in many earphone answers
  );
}

const SENTENCES = /(?<=[.!?])\s+|(?<=[。！？])\s*/;
// The words whose opposite rules a brand out.
const PAIRS = [["유선", "무선"], ["여성", "남성"], ["어린이", "시니어"], ["유아", "시니어"]];

/**
 * Writes the Korean word in front of each sentence that says it in another language, so
 * the scoring made for Korean answers reads foreign ones too. `unmark` takes it out.
 */
export function marker(words: string[], language: AbroadLanguage) {
  const all = [...new Set([...words, ...PAIRS.filter((p) => p.some((w) => words.includes(w))).flat()])];
  const terms = all.flatMap((word) => {
    const found = translate(word, language);
    return found ? [{ word, found }] : [];
  });
  return (text: string) =>
    text
      .split(SENTENCES)
      .map((sentence) => {
        const said = terms.filter((t) => t.found.some((term) => mentions(sentence, term)));
        return said.map((t) => `⟦${t.word}⟧`).join("") + sentence;
      })
      .join(" ");
}

export const unmark = (text: string) => text.replace(/⟦[^⟧]*⟧?/g, "").trim();

export function markAll(described: Map<string, Described>, mark: (text: string) => string) {
  return new Map(
    [...described].map(([id, d]): [string, Described] => [
      id,
      {
        ...d,
        name: mark(d.name),
        texts: d.texts.map((t) => ({ ...t, text: mark(t.text) })),
        questions: d.questions.map((q) => ({ ...q, text: mark(q.text) })),
      },
    ]),
  );
}

/** Words that could not be looked for abroad. The market itself stands in for its own word. */
export function untranslated(
  { keywords, core }: Understanding,
  category: CategoryRef,
  language: AbroadLanguage,
): string[] {
  return keywords.filter(
    (w) => !translate(w, language) && !(w === core && isMarketOf(category, w)),
  );
}

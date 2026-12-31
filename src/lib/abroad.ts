import { says } from "./analysis.ts";
import { BRANDS } from "./brands.ts";
import { lookupDictionary } from "./dictionary.ts";
import { GLOSSARY } from "./glossary.ts";
import { APPS, GOODS } from "./goods.ts";
import type { Understanding } from "./idea.ts";
import { isMarketOf } from "./market.ts";
import { MEANINGS } from "./meanings.ts";
import { countAbroad, describeAbroad, type AbroadLanguage, type Terms } from "./phrases.ts";
import type { CategoryRef, Question } from "./genrank";
import type { Described } from "./score";

export type { AbroadLanguage };

const LATIN = /^[A-Za-z0-9+.-]+$/;

/** What our own lists call a word: as a feature, as a thing, or as what an app is for. */
function listed(word: string, language: AbroadLanguage): string[] | null {
  const brand = BRANDS.get(word);
  if (brand) return brand[language];
  const said = [GLOSSARY.get(word), GOODS.get(word)].flatMap((m) => m?.[language] ?? []);
  return said.length > 0 ? [...new Set(said)] : ((APPS.get(word) ?? MEANINGS.get(word))?.[language] ?? null);
}

/** 무선청소기 is 무선 and 청소기: "cordless vacuum", "コードレス掃除機". */
function compound(word: string, language: AbroadLanguage): string[] | null {
  for (let at = 2; at <= word.length - 1; at++) {
    const first = listed(word.slice(0, at), language);
    const second = listed(word.slice(at), language);
    if (first && second) {
      const space = language === "en" ? " " : "";
      return first.flatMap((a) => second.map((b) => a + space + b));
    }
  }
  return null;
}

/** 캘린더형, 유아용, 굿즈화 and 1습관 say the word they are made of. */
function kindOf(word: string, language: AbroadLanguage): string[] | null {
  const [, plain] = word.match(/^\d*([가-힣]{2,}?)[형용식별화풍류]?$/) ?? [];
  return plain && plain !== word ? listed(plain, language) : null;
}

/**
 * GenRank names every market in three languages: 공기청정기, Air Purifiers, 空気清浄機.
 * Names of two things (액션캠 및 드론) are left out, since their order may differ.
 */
export function marketWords(categories: CategoryRef[]): Map<string, Terms> {
  const several = /[,·/&・、]|\s및\s|\sand\s/;
  return new Map(
    categories.flatMap(({ name_ko, name_en, name_ja }): [string, Terms][] => {
      if (!name_ja || [name_ko, name_en, name_ja].some((n) => several.test(n))) return [];
      return [[
        name_ko,
        { en: [name_en.replace(/([^s])s$/, "$1")], ja: [name_ja.replace(/（.*?）/g, "")] },
      ]];
    }),
  );
}

/** The word in the other language, or null when nobody has listed it. */
export function translate(
  word: string,
  language: AbroadLanguage,
  markets?: Map<string, Terms>,
): string[] | null {
  return (
    listed(word, language) ??
    markets?.get(word)?.[language] ??
    describeAbroad(word, language, (noun) => translate(noun, language, markets)) ??
    countAbroad(word, language) ??
    (LATIN.test(word)
      ? [word]
      : (lookupDictionary(word, language) ?? compound(word, language) ?? kindOf(word, language)))
  );
}

// Things of their own that contain the name of another: a sweet potato is no potato, and
// a カフェ is not meant by カフェイン.
const OTHERS = [
  "sweet potato", "ice cream", "peanut butter", "hot dog", "corn dog", "cat eye", "root beer", "ginger ale", "pepper spray",
  "bed bug", "car seat", "running cost", "apple watch", "apple pay", "apple music", "apple store", "apple tv", "apple podcasts",
  ..."アイスクリーム アイスコーヒー アイスカフェオレ アイスランド アウトドア アテント アドレス イヤリング インドア ウイスキー エビデンス オープンソース オンラインクリニック"
    .split(" "),
  // Meant for the word before the < alone: a ノートパソコン is a パソコン, but no ノート.
  ..."ノート<ノートパソコン ノート<ノートPC デスク<デスクトップ デスク<ヘルプデスク ビーチ<ベビーチェア 教師<家庭教師 ランニングコスト".split(" "),
  ..."国語<韓国語 国語<外国語 国語<中国語 評価<高評価 体験<無料体験 体験<体験談 資産<暗号資産 クラス<トップクラス ローン<ドローン ライブ<ドライブ".split(" "),
  ..."カーペット ガイダンス カウンセリング カウントダウン カフェイン カフェオレ カフェラテ キッチンタオル キッチンペーパータオル キャンセリング ケータリング ゴールド"
    .split(" "),
  ..."サイクリング サングラス シーリング ショーケース スイートポテト スイカ スーツケース スタイリッシュ スタイル ストレージ スポット ダウンタウン ダウンロード ダンボール"
    .split(" "),
  ..."データベース ティーバッグ テキスタイル トイレットティシュー トイレットペーパー トイレットロール ドライブ トラベル ドラム式 トランプ ドリップ ドリップバッグ トリップ"
    .split(" "),
  ..."トレーニング トレード ドローン ネスカフェ パートナー ハイボール ハイライト ハムスター バラエティ バランス ファンタジー ファンデーション フェアトレード フォーマット"
    .split(" "),
  ..."フライト プラットフォーム プリンター プリント ペーパータオル ベストセラー ベストバイ ペットボトル ボーナス ホットドッグ マイナス マイベスト マッチング マットレス"
    .split(" "),
  ..."メカニズム メモリ モデリング モニタリング ユースケース ユニット ライトノベル ライブラリ リソース 自動車 大人気 整形外科 株式会社 製作所 士法人 楽天市場"
    .split(" "),
];

const finders = new Map<string, (text: string) => boolean>();

/** Finds a term as a word of its own in any spelling: hair dryers, hairdryer, hair-dryer. */
function finderOf(term: string): (text: string) => boolean {
  const others = OTHERS.flatMap((other) => {
    const [only, longer] = other.includes("<") ? other.split("<") : [term.toLowerCase(), other];
    return only === term.toLowerCase() && longer.includes(only) && longer !== only ? [longer] : [];
  });
  const other = others.length > 0 ? new RegExp(others.join("|"), "gi") : null;
  const without = (text: string) => (other ? text.replace(other, " ") : text);
  if (!/^[\x20-\x7e]+$/.test(term)) {
    // One kanji or two katakana begin and end too many words: 金 in 料金, パン in パンツ.
    const alone = /^[一-龥]$/.test(term) ? "一-龥々" : /^[ァ-ヶー]{1,2}$/.test(term) || term === "リング" ? "ァ-ヶー" : null;
    const word = alone && new RegExp(`(?<![${alone}])${term}(?![${alone}])`);
    return (text) => text.includes(term) && (word ? word.test(without(text)) : without(text).includes(term));
  }
  const spelled = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\?[ -]/g, "[\\s-]?");
  const plural = /[^aeiou]y$/i.test(term)
    ? `${spelled.slice(0, -1)}(?:y|ies)` // batteries
    : /(li|ni|wi|lea|oa|el|al)fe?$/i.test(term)
      ? `${spelled.replace(/fe?$/i, "")}(?:fe?s?|ves)` // knives, shelves
      : `${spelled}(?:${/(s|x|z|ch|sh|o)$/i.test(term) ? "es|" : ""}s)?`; // office suites are no suits
  const word = new RegExp(`(?<![A-Za-z0-9])${plural}(?![A-Za-z0-9])`, "i");
  // WIRED is also a magazine, quoted in many earphone answers.
  return (text) => word.test(without(text).replace(/\bWIRED\b/g, ""));
}

function mentions(text: string, term: string): boolean {
  let find = finders.get(term);
  if (!find) finders.set(term, (find = finderOf(term)));
  return find(text);
}

const SENTENCES = /(?<=[.!?])\s+|(?<=[。！？])\s*/;
// The words whose opposite rules a brand out.
const PAIRS = [["유선", "무선"], ["여성", "남성"], ["어린이", "시니어"], ["유아", "시니어"]];

/**
 * Writes the Korean word in front of each sentence that says it in another language, so
 * the scoring made for Korean answers reads foreign ones too. `unmark` takes it out.
 */
export function marker(
  words: string[],
  language: AbroadLanguage,
  markets?: Map<string, Terms>,
) {
  const all = [...new Set([...words, ...PAIRS.filter((p) => p.some((w) => words.includes(w))).flat()])];
  const terms = all.flatMap((word) => {
    const found = translate(word, language, markets);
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
  markets?: Map<string, Terms>,
): string[] {
  return keywords.filter(
    (w) => !translate(w, language, markets) && !(w === core && isMarketOf(category, w)),
  );
}

/** A change people abroad already ask for and nobody in Korea does yet. */
export interface Direction {
  /** 콜드브루 커피: short enough to search again. */
  name: string;
  word: string;
  question: string;
  slug: string;
}

// Too common in English questions to point at the word they translate.
const VAGUE = new Set([
  "used", "care", "collection", "beans", "natural", "small-batch", "custom", "specialty", "wide", "group", "trial", "steam",
  "recovery", "energy", "グループ", "ワイド",
]);
// 커피 구독, not 구독 커피.
const AFTER = new Set(["구독", "배달", "렌탈", "경매", "공동구매", "투어", "키트", "수거"]);

/** The idea with one word changed: 영어 회화를 연습하는 앱 to 스페인어 회화를 연습하는 앱. */
function changed(idea: string, { keywords, core, object }: Understanding, word: string): string {
  if (word.includes(core!)) return word;
  if (AFTER.has(word)) return `${core} ${word}`;
  const before = keywords[keywords.indexOf(core!) - 1];
  const pair = `${before} ${core}`;
  if (!object && before && idea.includes(pair)) return idea.replace(pair, `${word} ${core}`);
  return `${word} ${object ? `${object.phrase} ` : ""}${core}`;
}

/** Directions found in the questions of one foreign index that no Korean question names. */
export function directionsAbroad(
  idea: string,
  understanding: Understanding,
  foreign: Question[],
  korean: Question[],
  language: AbroadLanguage,
  limit = 3,
): Direction[] {
  const { keywords, core } = understanding;
  if (!core) return [];
  const meaning = (word: string) => GLOSSARY.get(word)?.[language] ?? [];
  // 아기 and 신생아 both say "newborn": a question about one covers the other.
  const known = [...GLOSSARY.keys()].filter(
    (w) => keywords.some((k) => k.includes(w)) || korean.some((q) => says(q.text, w)),
  );
  const covered = new Set(known.flatMap(meaning));
  // A sleeping bag is no new direction for 침낭: its own name already says "sleeping".
  const own = keywords.flatMap((k) => translate(k, language) ?? []);
  const directions = [...GLOSSARY].filter(
    ([, m]) => m.direction && !m[language].some((term) => own.some((name) => mentions(name, term))),
  );
  const found: Direction[] = [];
  for (const { text, slug, status } of foreign) {
    if (status !== "active") continue;
    const said = directions.filter(([, m]) =>
      m[language].some((t) => !VAGUE.has(t) && mentions(text, t)),
    );
    // One familiar word is enough: "pickup and delivery" is what Korea calls 수거.
    if (said.length === 0 || said.some(([, m]) => m[language].some((t) => covered.has(t)))) continue;
    const [word, terms] = said[0];
    terms[language].forEach((t) => covered.add(t));
    found.push({ name: changed(idea, understanding, word), word, question: text, slug });
  }
  return found.slice(0, limit);
}

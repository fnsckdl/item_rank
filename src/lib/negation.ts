// Features that say what a thing does not do: 물에 안 젖는, 냄새 안 나는, 먼지 없는, 맵지 않은.
// Such a phrase stays whole as one keyword, the only kind that contains a space.

// Words that merely begin with 안, when nothing is written between: 안마하는, 안내하는.
const NOT_A_NEGATIVE = "마|내|전|심|정|경|주|과|부|티|동|양|성|산|착|락|녕";
const NEGATIVE = new RegExp(
  "(?:(?<![가-힣])([가-힣]{1,6})\\s+)?" +
    `(?<![가-힣])(?:(?:안(?:\\s|(?!${NOT_A_NEGATIVE}))|(덜)\\s)([가-힣]{1,5}(?:는|운|은|픈|한|쁜|린)|들어간|단|짠|쓴)|([가-힣]{1,5})지\\s?않(?:는|은))(?=\\s)` +
    "|(?<![가-힣])([가-힣]{2,6}?)(?:이|가)?\\s?(없는|없고|적은|적고)(?=\\s)",
  "g",
);
// Verbs that mean nothing without what they are said of: 냄새 안 나는.
const LIGHT = /^(나|날리|생기|들어가|나오|묻어나|배|끼|남|넣|쓰)$/;

interface Concept {
  /** Other ways to say the same. */
  same: RegExp;
  /** What rules a brand out. */
  opposite?: RegExp;
}
const CONCEPTS: [RegExp, Concept][] = [
  [/젖/, { same: /방수|발수|워터프루프|내수성/, opposite: /물에\s*(잘\s*)?(녹는|녹아|녹고|풀리|풀려|풀어지는)|수용성|잘\s*젖/ }],
  [/찢/, { same: /질긴|질겨|찢김\s*방지/, opposite: /(잘|쉽게)\s*찢/ }],
  [/깨지/, { same: /파손\s*방지|비산\s*방지/, opposite: /(잘|쉽게)\s*깨/ }],
  [/미끄/, { same: /논슬립|미끄럼\s*방지/, opposite: /(잘|쉽게)\s*미끄/ }],
  [/구겨|구김/, { same: /링클\s*프리|구김\s*(없|방지|적)/, opposite: /(잘|쉽게)\s*구겨/ }],
  [/맵|매운/, { same: /순한\s*맛|맵지\s*않/, opposite: /매운|매콤|매워/ }],
  [/냄새/, { same: /무취|방취|탈취|냄새\s*제거/ }],
  [/소음|시끄|소리/, { same: /무소음|저소음|정숙|조용/ }],
  [/(땀|습기).*차/, { same: /통풍|통기성|흡습|속건|땀\s*배출/ }],
  [/때.*타/, { same: /방오|오염\s*(방지|에\s*강)/ }],
  [/(햇빛|햇볕|피부).*타/, { same: /(자외선|UV)\s*차단/ }],
  [/불.*타/, { same: /난연|방염|불연/ }],
  [/빛.*들어/, { same: /암막|차광|빛\s*차단/ }],
  [/벌레/, { same: /방충|해충\s*방지/ }],
  [/세균/, { same: /항균/ }],
  [/곰팡이/, { same: /항균|방곰팡이|곰팡이\s*(방지|억제)/ }],
  [/서리/, { same: /안티\s*포그|김\s*서림\s*(방지|없)/ }],
  [/녹스/, { same: /스테인리스|스텐|내식성|부식\s*방지/ }],
  [/(눌러|눌어|들러)붙/, { same: /논스틱|코팅/ }],
  [/흘러내리|벗겨지/, { same: /논슬립|밀착|고정력/ }],
  [/(?<!흘러)(새는|새지|쏟|흘리)/, { same: /밀폐|누수\s*방지|누출\s*방지/ }],
  [/엉키|꼬이/, { same: /(엉킴|꼬임)\s*방지/ }],
  [/번지|지워지|묻/, { same: /워터프루프|롱래스팅|지속력|픽싱/ }],
  [/넘어지|쓰러지/, { same: /(넘어짐|전도)\s*방지/ }],
  [/흔들리/, { same: /흔들림\s*(없|방지|보정)/ }],
  [/막히/, { same: /막힘\s*(없|방지)/ }],
  [/식지|식는|춥|추운/, { same: /보온|방한/ }],
  [/덥|더운/, { same: /통기성|냉감|시원/ }],
  [/무거|무겁/, { same: /경량|가벼[운워]/ }],
  [/따가|아프|아픈|자극/, { same: /저자극|순한|무통/ }],
  [/건조하|당기|땅기/, { same: /보습|촉촉/ }],
  [/비치/, { same: /비침\s*(없|방지)/ }],
  [/살.*찌/, { same: /저칼로리|다이어트/ }],
  [/취하/, { same: /무알코올|무알콜|논알코올|논알콜/ }],
  [/ 단$|달지/, { same: /저당|무가당|무설탕|덜\s*단|안\s*단/ }],
  [/ 짠$|짜지/, { same: /저염|저나트륨|덜\s*짠|안\s*짠/ }],
];

export interface Negation {
  said: RegExp;
  opposite: RegExp | null;
}

/** Last syllable without its ㄴ, 픈 → 프; or with ㅂ added, 매 → 맵. */
const shift = (syllable: string, by: number) => String.fromCharCode(syllable.charCodeAt(0) + by);

function baseOf(modifier: string): string {
  const stem = modifier.slice(0, -1);
  const last = modifier.at(-1)!;
  if (modifier === "단") return "달";
  if (last === "는" || last === "은") return stem;
  if (last === "운") return stem.slice(0, -1) + shift(stem.at(-1)!, 17);
  return stem + shift(last, -4);
}

const known = new Map<string, Negation | null>();

/** How texts say a phrase kept by `takeNegatives`; null for ordinary words. */
export function negationOf(phrase: string): Negation | null {
  if (!phrase.includes(" ")) return null;
  const cached = known.get(phrase);
  if (cached !== undefined) return cached;

  const missing = phrase.match(/^(\S+) (?:없는|적은)$/);
  const direct = phrase.match(/^(?:(\S+) )?(?:안|덜) (\S+)$/);
  const formal = phrase.match(/^(?:(\S+) )?(\S+)지 않[는은]$/);
  let result: Negation | null = null;
  if (missing || direct || formal) {
    const subject = (missing ?? direct ?? formal)![1]?.replace(/(?<=.)(에|이|가|은|는|도)$/, "");
    const base = direct ? baseOf(direct[2]) : (formal?.[2] ?? "");
    const spoken = (direct && direct[2].slice(0, -1)) || base;
    const short = spoken.length > 1 ? spoken.slice(0, -1) : spoken;
    const denied = base ? `안\\s?(?:${short}${short.length === 1 ? `|${base}` : ""}${direct ? `|${direct[2]}` : ""})|${base}지\\s?(?:도\\s?|는\\s?)?않` : "";
    const concept = CONCEPTS.find(([re]) => re.test(phrase))?.[1];
    const parts =
      missing || LIGHT.test(base)
        ? // The denial must be about the subject: 먼지가 안 나는, 먼지 날림이 없는.
          [
            `${subject}[가-힣]?\\s?(?:[가-힣]+\\s?)?(?:${denied ? `${denied}|` : ""}안\\s?[나난날생]|없|적[은고어]|제로|프리|방지)`,
            `(?:무|저)${subject}`,
          ]
        : [denied, `${short}[가-힣]{0,2}\\s?방지`];
    result = {
      said: new RegExp([...parts, ...(concept ? [concept.same.source] : [])].join("|")),
      opposite: concept?.opposite ?? null,
    };
  }
  known.set(phrase, result);
  return result;
}

/** Whether a text claims the reverse of a negative feature: 물에 잘 녹는 for 물에 안 젖는. */
export function reverses(text: string, phrase: string): boolean {
  const negation = negationOf(phrase);
  return Boolean(negation?.opposite?.test(text) && !negation.said.test(text));
}

/** Puts spaces around a negative written in one go: 물에안젖는휴지. */
export function spaceNegatives(idea: string): string {
  return idea
    .replace(new RegExp(`(^|\\s|[에이가])안(?!${NOT_A_NEGATIVE})([가-힣]{1,4}?)는(?=[가-힣])`, "g"), "$1 안 $2는 ")
    .replace(/(지\s?않[는은])(?=[가-힣])/g, "$1 ")
    .replace(/(?<=[가-힣]{2})없는/g, " 없는")
    .replace(/없는(?=[가-힣])/g, "없는 ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Takes the negative features out of an idea, leaving a NEG0-like token in their place. */
export function takeNegatives(idea: string): { rest: string; phrases: Map<string, string> } {
  const phrases = new Map<string, string>();
  const rest = idea.replace(NEGATIVE, (whole, before, less, modifier, formal, lacking, how) => {
    const token = `NEG${phrases.size}`;
    if (lacking) {
      phrases.set(token, `${lacking} ${how.startsWith("적") ? "적은" : "없는"}`);
      return token;
    }
    const base = modifier ? baseOf(modifier) : formal;
    const core = modifier ? `${less ?? "안"} ${modifier}` : `${formal}지 않는`;
    // 물에, 냄새 and 털 belong to the phrase; 대나무 in 대나무 안 젖는 휴지 is its own feature.
    const joins = before && (before.length === 1 || /(에|이|가)$/.test(before) || LIGHT.test(base));
    phrases.set(token, joins ? `${before} ${core}` : core);
    return joins || !before ? token : `${before} ${token}`;
  });
  return { rest, phrases };
}

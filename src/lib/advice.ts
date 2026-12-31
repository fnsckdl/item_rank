import type { AbroadLanguage, Direction } from "./abroad";
import { interestLevel, openness } from "./analysis.ts";
import type { Verdict } from "./score";
import { phraseAsked, type Variant } from "./variants.ts";
import type { Named } from "./weekly";

/** One direction to go in, with the facts it was picked for. */
export interface Advice {
  /** Go on as it is, change to what people in Korea ask for, or to what only people abroad ask for. */
  kind: "asIs" | "variant" | "abroad";
  title: string;
  /** What to search for it. */
  name: string;
  question: { text: string; slug: string; language: "ko" | AbroadLanguage } | null;
  /** The brand most answers name, and in how many of 100 answers. */
  lead: (Named & { share: number }) | null;
  /** The same for a direction that is more taken. */
  against: { title: string; share: number } | null;
  wanted: boolean;
  /** Who does it abroad already. */
  abroad: { language: AbroadLanguage; brand: Named }[];
  /** The nearest there is in Korea. */
  near: (Named & { fit: number }) | null;
}

export interface There {
  language: AbroadLanguage;
  verdict: Verdict | null;
  brands: Named[];
  directions: Direction[];
}

/** By so many points another direction has to be more taken to be worth telling. */
const APART = 15;

// Everyone wants it cheap and good, and a chain is no other thing: words that turn an idea nowhere.
const NOWHERE =
  /^(비용|가격|대비|만족|유명|시설|주문|체인|프랜차이즈|이용료|회원권|이용권|월)|(좋은|합리적인|괜찮은|저렴한|뛰어난|높은|싼|예쁜)$/;

/** Whether it says what is different, not only another word for the same thing: 장례업체 for 장례식장. */
function turns({ name, changed }: Variant): boolean {
  const telling = changed.filter((w) => !NOWHERE.test(w));
  return telling.some((w) => !name.replace(/ (앱|플랫폼|사이트|업체)$/, "").endsWith(w));
}

/** What was found abroad, as far as every word could be looked for there. */
export const thereOf = (
  language: AbroadLanguage,
  found: { verdict: Verdict; silent: string | null; unknown: string[]; close: Named[]; directions: Direction[] },
): There => ({
  language,
  verdict: found.unknown.length > 0 || found.silent ? null : found.verdict,
  brands: found.close,
  directions: found.directions,
});

const percent = (share: number) => Math.round(share * 100);
/** Room counts more than interest, which GenRank does not know of every question. */
const worth = (v: Variant) => (1 - v.lead.share) * 3 + (v.interest ?? 35) / 100;

const NOTHING = { question: null, lead: null, against: null, wanted: false, abroad: [], near: null };

/** The direction to look at first, then another. Empty when nothing speaks for any. */
export function advise({
  idea,
  verdict,
  silent,
  near,
  asIs,
  variants,
  abroad,
}: {
  idea: string;
  verdict: Verdict;
  silent: boolean;
  near: (Named & { fit: number }) | null;
  asIs: Variant | null;
  variants: Variant[];
  abroad: There[];
}): Advice[] {
  const titled = variants.flatMap((v) => {
    // A name put together from single words does not read well enough to be recommended.
    const title = phraseAsked(v.question);
    return title ? [{ ...v, title }] : [];
  });
  const most = [...(asIs ? [{ ...asIs, title: idea }] : []), ...titled].sort((a, b) => b.lead.share - a.lead.share)[0];
  const lead = ({ lead: l }: Variant) => ({ name: l.name, slug: l.slug, share: percent(l.share) });

  const there = abroad.flatMap(({ language, verdict, brands: [brand] }) =>
    verdict === "exists" && brand ? [{ language, brand: { name: brand.name, slug: brand.slug } }] : [],
  );
  const same: Advice = { ...NOTHING, kind: "asIs", title: idea, name: idea };
  const onlyAbroad = verdict !== "exists" && !silent && there.length > 0;
  const nearest = verdict === "similar" && near ? { name: near.name, slug: near.slug, fit: near.fit } : null;
  const stay: Advice[] =
    verdict === "exists" && asIs && openness(asIs.lead.share) === "open"
      ? [{ ...same, lead: lead(asIs), question: { text: asIs.question, slug: asIs.slug, language: "ko" } }]
      : [];

  const change = titled
    .filter((v) => v.openness !== "held" && turns(v))
    .sort((a, b) => worth(b) - worth(a))
    .map((v): Advice => ({
      ...NOTHING,
      kind: "variant",
      title: v.title,
      name: v.name,
      question: { text: v.question, slug: v.slug, language: "ko" },
      lead: lead(v),
      against:
        percent(most.lead.share) - percent(v.lead.share) >= APART
          ? { title: most.title, share: percent(most.lead.share) }
          : null,
      wanted: v.interest !== null && interestLevel(v.interest) === "high",
      abroad: onlyAbroad ? there : [],
    }));

  const unasked = abroad.flatMap(({ language, directions }) =>
    directions.map((d): Advice => ({
      ...NOTHING,
      kind: "abroad",
      title: d.name,
      name: d.name,
      question: { text: d.question, slug: d.slug, language },
    })),
  );
  // One of each kind says more than two of the same. That it is only abroad was said before, so
  // where to start with it at home comes first.
  const bring: Advice[] = onlyAbroad ? [{ ...same, abroad: there, near: nearest }] : [];
  const [first, ...rest] = [
    ...stay,
    ...change.slice(0, 1),
    ...(change.length > 0 ? [] : bring),
    ...unasked.slice(0, 1),
    ...change.slice(1),
  ];
  return first ? [first, ...rest.slice(0, 1)] : [];
}

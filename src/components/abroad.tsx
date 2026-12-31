import type { AbroadLanguage } from "@/lib/abroad";
import { advise, thereOf } from "@/lib/advice";
import { conclude, type Finding } from "@/lib/conclusion";
import type { CategoryRef } from "@/lib/genrank";
import type { Understanding } from "@/lib/idea";
import { unbroken } from "@/lib/lines";
import { PLACES } from "@/lib/places";
import { errorMessage, secondsToRetry, weighAbroad } from "@/lib/search";
import { Changed } from "./changed";
import { Actions, ASKED, ROW } from "./changes";
import { GenRankLink } from "./genrank-link";
import { NextSteps } from "./next-steps";
import { Recommend } from "./recommend";
import { Retry } from "./retry";
import { noteOf, Notes, Place, PlacePending } from "./place";

export interface Asked {
  idea: string;
  understanding: Understanding;
  category: CategoryRef;
}

const LANGUAGES = ["en", "ja"] as const;

const look = ({ idea, understanding, category }: Asked, language: AbroadLanguage) =>
  weighAbroad(idea, understanding, category, language);

/** The same as `look`, for the parts of the page that do without a place that failed. */
const lookBoth = (asked: Asked) =>
  Promise.all(
    LANGUAGES.map(async (language) => ({
      language,
      found: await look(asked, language).catch(() => null),
    })),
  );

export async function Abroad({ language, ...asked }: Asked & { language: AbroadLanguage }) {
  let found;
  try {
    found = await look(asked, language);
  } catch (error) {
    console.error(`GenRank search abroad failed (${language}):`, error);
  }
  if (!found) return <PlacePending place={language} state="확인하지 못했습니다" />;
  return <Place place={language} market={asked.category} finding={found} />;
}

/** The notes once both places abroad have answered, and why, where one could not be looked at. */
export async function NotesWithAbroad({
  korea,
  asked,
  retries,
}: {
  korea: string | null;
  asked: Asked;
  /** Whether to look again by itself; not where the page already does. */
  retries: boolean;
}) {
  const abroad = LANGUAGES.map(async (language) => ({
    place: language,
    ...(await look(asked, language).then(
      (found) => ({ note: found ? noteOf(found) : `GenRank에 ${asked.category.name_ko} 자료가 없습니다.`, again: 0 }),
      (error) => ({ note: errorMessage(error), again: secondsToRetry(error) ?? 0 }),
    )),
  }));
  const notes = await Promise.all(abroad);
  const seconds = Math.max(...notes.map((n) => n.again));
  return (
    <>
      <Notes notes={[{ place: "ko", note: korea }, ...notes]} />
      {retries && seconds > 0 && <Retry seconds={seconds} />}
    </>
  );
}

type Korea = Omit<Parameters<typeof conclude>[0], "abroad">;

export function Conclusion({ abroad = [], ...korea }: Korea & { abroad?: Finding[] }) {
  const { title, text } = conclude({ ...korea, abroad });
  return (
    <>
      <h2 className="text-[1.75rem] leading-[1.25] font-black tracking-tight text-balance lg:text-[2.75rem]">
        {unbroken(title)}
      </h2>
      <p className="mt-2.5 text-[1.0625rem] text-pretty lg:mt-3 lg:text-xl">{unbroken(text)}</p>
    </>
  );
}

/** The conclusion once both places abroad have answered. */
export async function ConclusionWithAbroad({ asked, ...korea }: Korea & { asked: Asked }) {
  const abroad = (await lookBoth(asked)).flatMap(({ language, found }) =>
    found && found.unknown.length === 0 && !found.silent
      ? [{ place: PLACES[language], verdict: found.verdict }]
      : [],
  );
  return <Conclusion {...korea} abroad={abroad} />;
}

/** The direction to go in, picked once both places abroad have answered; without them, from Korea alone. */
export async function Recommendation({
  asked,
  week,
  ...korea
}: { asked: Asked | null; week: string } & Omit<Parameters<typeof advise>[0], "abroad">) {
  const abroad = (asked ? await lookBoth(asked) : []).flatMap(({ language, found }) =>
    found ? [thereOf(language, found)] : [],
  );
  return <Recommend idea={korea.idea} advice={advise({ ...korea, abroad })} week={week} />;
}

/** The steps once both places abroad have answered: a brand there may be the one to learn from. */
export async function NextStepsWithAbroad({
  asked,
  item,
  seen,
}: { asked: Asked } & React.ComponentProps<typeof NextSteps>) {
  const abroad = (await lookBoth(asked)).flatMap(({ language, found }) =>
    found && found.unknown.length === 0 && !found.silent
      ? [{ place: language, verdict: found.verdict, brands: found.close }]
      : [],
  );
  return <NextSteps item={item} seen={[...seen, ...abroad]} />;
}

/** What people abroad ask AI for in this market and no Korean question does. */
export async function AbroadDirections({ asked, original }: { asked: Asked; original: string }) {
  const seen = new Set<string>();
  const directions = (await lookBoth(asked))
    .flatMap(({ language, found }) => (found?.directions ?? []).map((d) => ({ ...d, language })))
    .filter((d) => !seen.has(d.word) && seen.add(d.word));
  if (directions.length === 0) return null;
  return (
    <div className="mt-12">
      <h3 className="text-xl leading-snug font-extrabold text-balance lg:text-[1.75rem]">
        해외에서는 묻는데, 한국 질문에는 아직 없는 방향
      </h3>
      <ul className="mt-1 divide-y divide-line">
        {directions.map((d) => (
          <li key={d.word} className={ROW}>
            <h4 className="min-w-0 text-lg font-bold break-words lg:col-span-3 lg:text-xl">
              <span className="font-medium text-muted">{PLACES[d.language]} </span>
              <Changed name={d.name} words={[d.word]} />
            </h4>
            <Actions from={original} item={{ name: d.name, place: PLACES[d.language] }} />
            <p lang={d.language} className={`${ASKED} lg:col-span-3`}>
              <GenRankLink to="question" slug={d.slug} language={d.language}>
                {d.question}
              </GenRankLink>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

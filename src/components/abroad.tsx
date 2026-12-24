import type { AbroadLanguage } from "@/lib/abroad";
import { conclude, type Finding } from "@/lib/conclusion";
import type { CategoryRef } from "@/lib/genrank";
import type { Understanding } from "@/lib/idea";
import { errorMessage, weighAbroad } from "@/lib/search";
import { Changed } from "./changed";
import { Actions } from "./changes";
import { GenRankLink } from "./genrank-link";
import { Place, PlacePending, PLACES } from "./place";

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
  const { category } = asked;
  let found;
  try {
    found = await look(asked, language);
  } catch (error) {
    console.error(`GenRank search abroad failed (${language}):`, error);
    return (
      <PlacePending place={language} state="확인하지 못했습니다">
        <p>{errorMessage(error)}</p>
      </PlacePending>
    );
  }
  if (!found) {
    return (
      <PlacePending place={language} state="확인하지 못했습니다">
        <p>
          GenRank에 {PLACES[language].name}의 {category.name_ko} 자료가 없습니다.
        </p>
      </PlacePending>
    );
  }
  return <Place place={language} market={category} finding={found} />;
}

type Korea = Omit<Parameters<typeof conclude>[0], "abroad">;

export function Conclusion({ abroad = [], ...korea }: Korea & { abroad?: Finding[] }) {
  const { title, text } = conclude({ ...korea, abroad });
  return (
    <>
      <h2 className="text-2xl leading-snug font-bold text-balance sm:text-3xl">{title}</h2>
      <p className="mt-2 text-lg">{text}</p>
    </>
  );
}

/** The conclusion once both places abroad have answered. */
export async function ConclusionWithAbroad({ asked, ...korea }: Korea & { asked: Asked }) {
  const abroad = (await lookBoth(asked)).flatMap(({ language, found }) =>
    found && found.unknown.length === 0
      ? [{ place: PLACES[language].name, verdict: found.verdict }]
      : [],
  );
  return <Conclusion {...korea} abroad={abroad} />;
}

/** What people abroad ask AI for in this market and no Korean question does. */
export async function AbroadDirections({ asked, original }: { asked: Asked; original: string }) {
  const seen = new Set<string>();
  const directions = (await lookBoth(asked))
    .flatMap(({ language, found }) => (found?.directions ?? []).map((d) => ({ ...d, language })))
    .filter((d) => !seen.has(d.word) && seen.add(d.word));
  if (directions.length === 0) return null;
  return (
    <div className="mt-10">
      <h3 className="text-xl font-bold">해외에서는 묻는데, 한국 질문에는 아직 없는 방향</h3>
      <ul className="mt-2 divide-y divide-line">
        {directions.map((d) => (
          <li
            key={d.word}
            className="grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-2 py-4 md:grid-cols-[2.25rem_1fr_auto]"
          >
            <span className="pt-1 text-sm text-muted">{PLACES[d.language].name}</span>
            <div className="min-w-0">
              <h4 className="text-lg font-semibold">
                <Changed name={d.name} words={[d.word]} />
              </h4>
              <p lang={d.language} className="text-muted">
                <GenRankLink to="question" slug={d.slug} language={d.language}>
                  {d.question}
                </GenRankLink>
              </p>
            </div>
            <Actions
              from={original}
              candidate={{ name: d.name, place: PLACES[d.language].name }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

import type { ReactNode } from "react";
import { measuredIn } from "@/lib/links";
import { particle } from "@/lib/particle";
import type { ScoredBrand, Verdict } from "@/lib/score";
import { GenRankLink } from "./genrank-link";
import { Mark } from "./mark";

export const PLACES = {
  ko: { name: "한국", tongue: "한국어" },
  en: { name: "북미", tongue: "영어" },
  ja: { name: "일본", tongue: "일본어" },
} as const;
export type PlaceKey = keyof typeof PLACES;

const FILL: Record<Verdict, number> = { exists: 1, similar: 0.5, none: 0 };
const FIRST = 3;

export interface PlaceFinding {
  verdict: Verdict;
  close: ScoredBrand[];
  rivals: ScoredBrand[];
  /** Words nobody has translated, so they could not be looked for. */
  unknown: string[];
  /** Words no question of the market asks about. */
  missing: string[];
  week: string;
}

export function verdictText(place: PlaceKey, { verdict, unknown, missing }: PlaceFinding): string {
  if (unknown.length > 0) return "확인하지 못했습니다";
  if (verdict === "exists") return "이미 있습니다";
  if (verdict === "similar") return "똑같은 건 없고, 비슷한 건 있습니다";
  // Korean ideas are also matched by meaning against every brand; abroad only by these answers.
  return place === "ko" || missing.length === 0 ? "똑같은 건 없습니다" : "똑같은 건 찾지 못했습니다";
}

export const fillOf = ({ verdict, unknown }: PlaceFinding) => (unknown.length > 0 ? null : FILL[verdict]);

const quoted = (words: string[]) => words.map((w) => `‘${w}’`).join(", ");

function noteOf(place: PlaceKey, { unknown, missing }: PlaceFinding): string | null {
  if (unknown.length > 0) {
    return `${quoted(unknown)}의 ${PLACES[place].tongue} 단어를 몰라 빼고 찾았습니다.`;
  }
  if (missing.length === 0) return null;
  const words = `${quoted(missing)}${particle(missing.at(-1)!, "을", "를")}`;
  return `${words} 묻는 질문이 없어, 답변에 언급된 것만 확인했습니다.`;
}

function Row({ mark, title, state, children }: { mark: ReactNode; title: string; state: string; children: ReactNode }) {
  return (
    <section className="group/place grid gap-x-10 gap-y-4 border-t border-line-strong py-6 md:grid-cols-[17rem_1fr]">
      <div className="flex items-start gap-4">
        {mark}
        <h2>
          <span className="block text-2xl leading-9 font-bold">{title}</span>
          <span className="block">{state}</span>
        </h2>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** "Speak: Exceptionally strong ..." under the name Speak says it twice. */
function quoteOf({ name, quote }: ScoredBrand): string {
  const text = quote?.text ?? "";
  const rest = text.startsWith(name) ? text.slice(name.length).match(/^(?:\s*\([^)]*\))?\s*[:—–]\s*(.+)$/)?.[1] : null;
  return rest ?? text;
}

function Fit({ brand }: { brand: ScoredBrand }) {
  return <span className="shrink-0 tabular-nums">일치도 {brand.fit}%</span>;
}

/** Whether the idea exists in one place, the closest brands first and the evidence on request. */
export function Place({
  place,
  market,
  finding,
}: {
  place: PlaceKey;
  market: { key: string; name_ko: string };
  finding: PlaceFinding;
}) {
  const { close, rivals, week } = finding;
  const rated = close.length > 0;
  const brands = rated ? close : rivals;
  const others = rated ? rivals : [];
  const note = noteOf(place, finding);
  const more = brands.length > FIRST || others.length > 0 || brands.some((b) => b.quote);
  const link = (b: ScoredBrand) => (
    <GenRankLink to="brand" slug={b.slug} language={place}>
      {b.name}
    </GenRankLink>
  );
  const inline = (list: ScoredBrand[]) =>
    list.map((b, i) => (
      <span key={b.id} lang={place}>
        {i > 0 && ", "}
        {link(b)}
      </span>
    ));

  return (
    <Row
      mark={<Mark fill={fillOf(finding)} />}
      title={PLACES[place].name}
      state={verdictText(place, finding)}
    >
      {rated ? (
        <ul className="group-has-[details[open]]/place:hidden">
          {brands.slice(0, FIRST).map((b) => (
            <li key={b.id} className="flex items-baseline justify-between gap-4 py-1.5">
              <span lang={place} className="min-w-0 text-lg font-semibold break-words">
                {link(b)}
              </span>
              <Fit brand={b} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-1.5 text-lg group-has-[details[open]]/place:hidden">
          {brands.length > 0 ? (
            <>
              <span className="text-muted">대신 유사한 {market.name_ko} 브랜드: </span>
              {inline(brands.slice(0, FIRST))}
            </>
          ) : (
            `소개할 만한 ${market.name_ko} 브랜드도 찾지 못했습니다.`
          )}
        </p>
      )}
      {more && (
        <details className="group/all">
          <summary className="cursor-pointer py-2 text-accent">
            <span className="group-open/all:hidden">
              {brands.length > FIRST ? `${brands.length}곳 모두, ` : ""}AI가 뭐라고 했는지 보기
            </span>
            <span className="hidden group-open/all:inline">접기</span>
          </summary>
          {!rated && <p className="text-muted">대신 유사한 {market.name_ko} 브랜드입니다.</p>}
          <ul className="divide-y divide-line">
            {brands.map((b) => (
              <li key={b.id} className="py-3">
                <div className="flex items-baseline justify-between gap-4">
                  <span lang={place} className="min-w-0 text-lg font-semibold break-words">
                    {link(b)}
                  </span>
                  {rated && <Fit brand={b} />}
                </div>
                {b.quote && (
                  <p className="mt-1">
                    <span lang={place}>{quoteOf(b)}</span>{" "}
                    <span className="text-sm text-muted">{b.quote.model}</span>
                  </p>
                )}
              </li>
            ))}
          </ul>
          {others.length > 0 && (
            <p className="border-t border-line py-3">
              <span className="text-muted">같은 시장의 다른 브랜드: </span>
              {inline(others)}
            </p>
          )}
        </details>
      )}
      <p className="mt-2 text-sm text-muted">
        {note && <>{note} </>}
        <GenRankLink to="market" slug={market.key} language={place}>
          GenRank {PLACES[place].name} {market.name_ko} 순위
        </GenRankLink>
        , {measuredIn(week, place)}
      </p>
    </Row>
  );
}

/** A place still being looked at, or one with nothing to look at. */
export function PlacePending({ place, state, children }: { place: PlaceKey; state: string; children?: ReactNode }) {
  return (
    <Row mark={<Mark fill={null} />} title={PLACES[place].name} state={state}>
      {children ?? (
        <div aria-hidden className="space-y-3 pt-2 motion-safe:animate-pulse">
          <div className="h-5 w-3/5 rounded-sm bg-line" />
          <div className="h-5 w-2/5 rounded-sm bg-line" />
          <div className="h-5 w-1/2 rounded-sm bg-line" />
        </div>
      )}
    </Row>
  );
}

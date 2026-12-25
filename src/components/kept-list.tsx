"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { mondayAfter, weekName } from "@/lib/links";
import type { Change, Named, Weekly } from "@/lib/weekly";
import { GenRankLink } from "./genrank-link";
import { ask, drop, KEY, keyOf, useAnswers, useKept, type Answer, type Kept } from "./kept-store";
import { Star } from "./keep-button";
import { Mark } from "./mark";

const IN_KOREA: Record<Weekly["verdict"], string> = {
  exists: "한국에 이미 있습니다",
  similar: "한국에서 비슷한 것만 찾았습니다",
  none: "한국에서 똑같은 건 찾지 못했습니다",
};

const LINE = "pb-2 text-muted md:py-2.5";

/** Its sides are a shadow, not padding, which alone could wrap to a line of its own after a link. */
const Marked = ({ children }: { children: ReactNode }) => (
  <mark className="bg-mark text-foreground shadow-[2px_0_0_var(--mark),-2px_0_0_var(--mark)]">
    {children}
  </mark>
);

const Brands = ({ list }: { list: Named[] }) =>
  list.map((b, i) => (
    <span key={b.name}>
      {i > 0 && ", "}
      <GenRankLink to="brand" slug={b.slug}>
        {b.name}
      </GenRankLink>
    </span>
  ));

function ChangeText({ change, market }: { change: Change; market: Weekly["market"] }) {
  switch (change.kind) {
    case "verdict":
      return (
        <>
          {change.to === "similar" ? (
            <Marked>비슷한 게 새로 나왔습니다</Marked>
          ) : (
            <>
              지난주까지는 {change.from === "none" ? "찾지 못했는데" : "비슷한 것만 있었는데"}, 이번 주에{" "}
              <Marked>똑같은 게 나왔습니다</Marked>
            </>
          )}
          {change.brands.length > 0 && (
            <>
              : <Brands list={change.brands} />
            </>
          )}
        </>
      );
    case "joined":
      return (
        <>
          AI 답변에 새로 나온 브랜드:{" "}
          <Marked>
            <Brands list={change.brands} />
          </Marked>
        </>
      );
    case "climbed":
      return (
        <>
          <GenRankLink to="market" slug={market.key}>
            {market.name} 순위
          </GenRankLink>{" "}
          10위 안으로 올라온 브랜드:{" "}
          {change.brands.map((b, i) => (
            <span key={b.name}>
              {i > 0 && ", "}
              <Marked>
                <Brands list={[b]} /> {b.from}위 → {b.to}위
              </Marked>
            </span>
          ))}
        </>
      );
    case "leader":
      return (
        <>
          1위가 바뀌었습니다: <Brands list={[change.from]} /> →{" "}
          <Marked>
            <Brands list={[change.to]} />
          </Marked>
        </>
      );
    case "share":
      return (
        <>
          1위 비중이 {change.from}%에서{" "}
          <Marked>
            {change.to}%로 {change.to > change.from ? "늘었습니다" : "줄었습니다"}
          </Marked>
        </>
      );
  }
}

/** A change in a few words, for the line under the name. */
function brief(change: Change): string {
  switch (change.kind) {
    case "verdict":
      return change.to === "similar" ? "비슷한 것 새로 나옴" : "똑같은 것 새로 나옴";
    case "joined":
      return `새 브랜드 ${change.brands.length}곳`;
    case "climbed":
      return `순위 상승 ${change.brands.length}곳`;
    case "leader":
      return "1위 교체";
    case "share":
      return `1위 비중 ${change.from}% → ${change.to}%`;
  }
}

/** One line, so the names stay close together; the rest opens on request. */
function News({ answer, week, place }: { answer: Answer | undefined; week?: string; place?: string }) {
  if (!answer || answer.state === "asking") return <p className={LINE}>이번 주 답변을 확인하는 중입니다</p>;
  if (answer.state === "failed") return <p className={LINE}>아직 확인하지 못했습니다</p>;
  const { weekly } = answer;
  if (!weekly) return <p className={LINE}>어떤 시장의 아이템인지 찾지 못했습니다</p>;
  const { changes, lead, market, verdict } = weekly;
  return (
    <details>
      <summary className={`${LINE} cursor-pointer hover:text-accent`}>
        <span className="mr-0.5">{weekly.week === week ? "이번 주" : weekName(weekly.week)}</span>{" "}
        {changes.length > 0 ? <Marked>{changes.map(brief).join(", ")}</Marked> : "달라진 점 없음"}
      </summary>
      <div className="space-y-1 pb-3">
        {changes.map((change) => (
          <p key={change.kind}>
            <ChangeText change={change} market={market} />
          </p>
        ))}
        <p className="text-muted">
          {IN_KOREA[verdict]}.
          {lead && (
            <>
              {" "}
              1위 <Brands list={[lead]} />, 4주 동안 AI 답변의 {lead.share}%
            </>
          )}
        </p>
        {place && <p className="text-muted">{place} 질문에서 찾은 방향입니다.</p>}
      </div>
    </details>
  );
}

/**
 * Only the browser knows the favorites. This runs before the first paint: when there are some,
 * what stands below them stays hidden until they are drawn, instead of jumping down.
 */
const WAIT = `try{if(localStorage.getItem("${KEY}")?.length>2)document.currentScript.parentElement.dataset.wait=""}catch{}`;

/** The favorites, to open at once, each with what the latest week changed for it. */
export function KeptList() {
  const kept = useKept();
  const answers = useAnswers();
  const wanted = kept.map(keyOf).join("\n\n");
  useEffect(() => ask(kept), [wanted]); // eslint-disable-line react-hooks/exhaustive-deps -- `kept` is new on every render
  useEffect(() => document.querySelector("main[data-wait]")?.removeAttribute("data-wait"), []);
  if (kept.length === 0) {
    return (
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: WAIT }}
      />
    );
  }
  const answerOf = (item: Kept) => answers[keyOf(item)];
  const told = kept.flatMap((item) => {
    const answer = answerOf(item);
    return answer?.state === "told" && answer.weekly ? [answer.weekly.week] : [];
  });
  const week = told.sort().at(-1);
  const failed = kept.map(answerOf).find((a) => a?.state === "failed");
  return (
    <section aria-labelledby="kept" className="mt-7 mb-12 sm:mt-10">
      <h2 id="kept" className="flex items-center gap-2 text-xl font-bold">
        <Star on className="size-5 text-accent" />
        즐겨찾기
      </h2>
      <ul className="mt-2 divide-y divide-line border-y border-line-strong" aria-live="polite">
        {kept.map((item) => {
          const answer = answerOf(item);
          const weekly = answer?.state === "told" ? answer.weekly : null;
          return (
            <li
              key={keyOf(item)}
              className="grid grid-cols-[auto_1fr_auto] gap-x-3 py-1 md:grid-cols-[auto_17rem_1fr_auto] md:gap-x-4"
            >
              <Mark fill={weekly?.taken ?? null} open={weekly?.open} className="my-2 size-7" />
              <h3 className="min-w-0 text-lg font-semibold break-words">
                <Link
                  href={{ pathname: "/item", query: { q: item.name, ...(item.market && { c: item.market }) } }}
                  prefetch={false}
                  className="block py-2 underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {item.name}
                </Link>
              </h3>
              <div className="col-span-2 col-start-2 min-w-0 md:col-span-1 md:col-start-auto">
                <News answer={answer} week={week} place={item.place} />
              </div>
              <button
                type="button"
                aria-label={`${item.name} 즐겨찾기에서 빼기`}
                onClick={() => drop(item.name)}
                className="col-start-3 row-start-1 min-h-11 cursor-pointer self-start pl-3 text-muted hover:text-foreground md:col-start-4"
              >
                빼기
              </button>
            </li>
          );
        })}
      </ul>
      {failed?.state === "failed" && <p className="mt-2">{failed.message}</p>}
      <p className="mt-2 text-sm text-pretty text-muted">
        {week && (
          <>
            {weekName(week)}의 AI 답변을 그 전 3주와 비교했습니다. 다음 비교는 {mondayAfter(week)}입니다. 새
            브랜드에는 답변 하나에만 나온 곳도 있습니다.{" "}
          </>
        )}
        즐겨찾기는 이 브라우저에만, 최근 20개까지 저장됩니다.
      </p>
    </section>
  );
}

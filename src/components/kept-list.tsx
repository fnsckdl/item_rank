"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { mondayAfter, weekName } from "@/lib/links";
import type { Change, Named, Weekly } from "@/lib/weekly";
import { GenRankLink } from "./genrank-link";
import { ask, drop, keyOf, useAnswers, useKept, type Answer, type Kept } from "./kept-store";
import { Mark } from "./mark";

const IN_KOREA: Record<Weekly["verdict"], string> = {
  exists: "한국에 이미 있습니다",
  similar: "한국에서 비슷한 것만 찾았습니다",
  none: "한국에서 똑같은 건 찾지 못했습니다",
};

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

function News({ answer, week }: { answer: Answer | undefined; week?: string }) {
  if (!answer || answer.state === "asking") {
    return <p className="text-muted">이번 주 답변을 확인하는 중입니다</p>;
  }
  if (answer.state === "failed") return <p className="text-muted">아직 확인하지 못했습니다</p>;
  const { weekly } = answer;
  if (!weekly) return <p className="text-muted">어떤 시장의 아이템인지 찾지 못했습니다</p>;
  const { changes, lead, market, verdict } = weekly;
  return (
    <>
      {changes.map((change) => (
        <p key={change.kind}>
          <ChangeText change={change} market={market} />
        </p>
      ))}
      <p className="text-muted">
        {changes.length === 0 && "새로 달라진 점은 없습니다. "}
        {IN_KOREA[verdict]}.
        {lead && (
          <>
            {" "}
            1위 <Brands list={[lead]} />, AI 답변의 {lead.share}%
          </>
        )}
      </p>
      {weekly.week !== week && (
        <p className="text-sm text-muted">아직 {weekName(weekly.week)}의 기록입니다</p>
      )}
    </>
  );
}

/** The ideas the visitor keeps, each with what the latest week changed for it. */
export function KeptList() {
  const kept = useKept();
  const answers = useAnswers();
  const wanted = kept.map(keyOf).join("\n\n");
  useEffect(() => ask(kept), [wanted]); // eslint-disable-line react-hooks/exhaustive-deps -- `kept` is new on every render
  if (kept.length === 0) return null;
  const answerOf = (item: Kept) => answers[keyOf(item)];
  const told = kept.flatMap((item) => {
    const answer = answerOf(item);
    return answer?.state === "told" && answer.weekly ? [answer.weekly.week] : [];
  });
  const week = told.sort().at(-1);
  const failed = kept.map(answerOf).find((a) => a?.state === "failed");
  return (
    <section aria-labelledby="kept" className="mt-12 border-t border-line-strong pt-6">
      <h2 id="kept" className="scroll-mt-6 text-xl font-bold">
        담아둔 아이템, 이번 주에 달라진 점
      </h2>
      {week && (
        <p className="mt-1 text-muted">
          {weekName(week)}의 AI 답변을 그 전 3주와 비교했습니다. 다음 비교는 {mondayAfter(week)}입니다.
        </p>
      )}
      {failed?.state === "failed" && <p className="mt-1">{failed.message}</p>}
      <ul className="mt-2 divide-y divide-line" aria-live="polite">
        {kept.map((item) => {
          const answer = answerOf(item);
          const weekly = answer?.state === "told" ? answer.weekly : null;
          return (
            <li key={keyOf(item)} className="grid grid-cols-[auto_1fr_auto] gap-x-4 py-4">
              <Mark fill={weekly?.taken ?? null} open={weekly?.open} className="size-8" />
              <h3 className="min-w-0 text-lg leading-8 font-semibold break-words">
                <Link
                  href={{ pathname: "/item", query: { q: item.name, ...(item.market && { c: item.market }) } }}
                  prefetch={false}
                  className="underline-offset-4 hover:text-accent hover:underline"
                >
                  {item.name}
                </Link>
              </h3>
              <button
                type="button"
                aria-label={`${item.name} 빼기`}
                onClick={() => drop(item.name)}
                className="-my-1.5 min-h-11 cursor-pointer self-start px-2 text-muted hover:text-foreground"
              >
                빼기
              </button>
              <div className="col-span-2 col-start-2 space-y-1">
                <News answer={answer} week={week} />
                {item.place && (
                  <p className="text-sm text-muted">{item.place} 질문에서 찾은 방향</p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-sm text-muted">
        새로 나온 브랜드에는 답변 하나에만 나온 곳도 있습니다. 비율은 4주 동안의 AI 답변 기준입니다.
        담은 아이템은 이 브라우저에만 저장됩니다.
      </p>
    </section>
  );
}

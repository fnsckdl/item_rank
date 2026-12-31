"use client";

import Link from "next/link";
import { useState } from "react";
import type { FieldDirection, FieldId, FieldPick } from "@/lib/field";
import { unbroken } from "@/lib/lines";
import { measuredIn } from "@/lib/links";
import { brandPath, marketPath, questionPath } from "@/lib/pages";
import { particle } from "@/lib/particle";
import { PLACES } from "@/lib/places";
import { TenChairs } from "./chair";
import { Brands, Marked } from "./change-text";
import { GenRankLink } from "./genrank-link";
import { StarButton } from "./keep-button";

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

function DirectionCard({ direction, index }: { direction: FieldDirection; index: number }) {
  const { title, name, market, question, lead, against, wanted, abroad } = direction;
  const itemHref = { pathname: "/item", query: { q: name, c: market.key } };

  return (
    <li className="flex flex-col rounded-[1.5rem] bg-soft p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-bold text-muted">
          {index + 1} ·{" "}
          <Link href={marketPath(market.key)} prefetch={false} className={LINK}>
            {market.name}
          </Link>{" "}
          <span className="font-normal">
            (
            <GenRankLink to="market" slug={market.key}>
              GenRank
            </GenRankLink>
            )
          </span>
        </span>
        {wanted && (
          <span className="font-bold">
            <Marked>관심 높음</Marked>
          </span>
        )}
      </div>

      <h3 className="mt-2 text-xl leading-snug font-black tracking-tight text-balance lg:text-[1.375rem]">
        <Link href={questionPath(question.slug)} prefetch={false} className="hover:underline decoration-line-strong underline-offset-4">
          {unbroken(title)}
        </Link>
      </h3>

      <TenChairs share={lead.share / 100} className="mt-3 h-6 w-full max-w-[16rem]" />

      <p className="mt-2 text-[0.9375rem]">
        <strong>1위 비중 {lead.share}%</strong>{" "}
        <span className="text-muted">
          · <Brands list={[lead]} />{" "}
          {lead.slug && (
            <>
              (
              <Link href={brandPath(lead.slug)} prefetch={false} className={LINK}>
                브랜드 분석
              </Link>
              )
            </>
          )}
        </span>
      </p>

      <div className="mt-2.5 space-y-1.5 text-[0.9375rem] text-muted">
        {against && (
          <p className="text-pretty">
            같은 분야의 ‘{against.title}’{particle(against.title, "은", "는")} 1위가 {against.share}%입니다.
          </p>
        )}
        {abroad.length > 0 && (
          <p className="text-pretty">
            해외 같은 시장:{" "}
            {abroad.map((a, i) => (
              <span key={a.language}>
                {i > 0 && ", "}
                {PLACES[a.language]} {a.total}곳(1위{" "}
                <span lang={a.language}>
                  <Brands list={[a.brand]} language={a.language} />
                </span>
                )
              </span>
            ))}
          </p>
        )}
        <p className="text-pretty">
          실제 질문:{" "}
          <GenRankLink to="question" slug={question.slug}>
            {question.text}
          </GenRankLink>
        </p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <Link
          href={itemHref}
          prefetch={false}
          rel="nofollow"
          className="flex min-h-11 items-center rounded-xl bg-button px-4 text-[0.9375rem] font-bold text-on-button hover:bg-button-hover"
        >
          이 방향으로 확인
        </Link>
        <StarButton
          item={{ name, market: market.key }}
          className="bg-background px-3.5 text-[0.9375rem] font-bold hover:bg-soft-hover"
        >
          즐겨찾기
        </StarButton>
      </div>
    </li>
  );
}

/** Interactive interest-field chooser: pick a field, immediately see 3 open directions with evidence. */
export function FieldPicker({ picks, initialField }: { picks: FieldPick[]; initialField?: FieldId }) {
  const defaultId = picks.find((p) => p.id === initialField)?.id ?? picks[0]?.id;
  const [selected, setSelected] = useState<FieldId | undefined>(defaultId);
  const active = picks.find((p) => p.id === selected) ?? picks[0];
  if (!active) return null;

  return (
    <section aria-labelledby="field-ideas">
      <h2 id="field-ideas" className="text-2xl leading-snug font-black tracking-tight text-balance lg:text-4xl">
        아직 아이템이 없나요? 관심 분야를 골라 보세요
      </h2>
      <p className="mt-1.5 text-pretty text-muted lg:text-lg">
        분야를 고르면 AI 답변에서 1위 브랜드 비중이 낮고 실제로 많이 묻는 방향 3개를 바로 추천해 드립니다.
      </p>

      <div role="tablist" aria-label="관심 분야" className="mt-4 flex flex-wrap gap-2 lg:mt-5">
        {picks.map((pick) => {
          const isSelected = pick.id === active.id;
          return (
            <button
              key={pick.id}
              type="button"
              role="tab"
              id={`field-tab-${pick.id}`}
              aria-selected={isSelected}
              aria-controls={`field-panel-${pick.id}`}
              onClick={() => setSelected(pick.id)}
              className={`min-h-11 cursor-pointer rounded-xl px-4 text-[0.9375rem] font-bold transition-colors lg:text-base ${
                isSelected ? "bg-button text-on-button" : "bg-soft hover:bg-soft-hover"
              }`}
            >
              {pick.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`field-panel-${active.id}`}
        aria-labelledby={`field-tab-${active.id}`}
        className="mt-4 lg:mt-5"
      >
        <p className="text-[0.9375rem] text-muted lg:text-base">
          <strong className="text-foreground">{active.name}</strong> ({active.hint})에서 먼저 확인해 볼 방향{" "}
          {active.directions.length}개입니다.
        </p>

        <ol className="mt-3 grid gap-4 lg:mt-4 lg:grid-cols-3 lg:gap-5">
          {active.directions.map((direction, index) => (
            <DirectionCard key={direction.question.slug} direction={direction} index={index} />
          ))}
        </ol>

        {active.abroadOnly && (
          <div className="mt-4 rounded-2xl border border-line px-5 py-4 text-[0.9375rem] lg:flex lg:items-center lg:justify-between lg:gap-6">
            <p className="text-pretty">
              <span className="text-muted">이 분야에서 해외에만 자료가 있는 시장 </span>
              <strong>
                <Link href={`/market/${active.abroadOnly.key}`} prefetch={false} className={LINK}>
                  {active.abroadOnly.name}
                </Link>
              </strong>
              {" — "}
              {active.abroadOnly.places.map((p, i) => (
                <span key={p.language}>
                  {i > 0 && ", "}
                  <strong className="text-free-text">
                    {PLACES[p.language]} {p.total}곳
                  </strong>{" "}
                  (<span lang={p.language}><Brands list={p.brands.slice(0, 2)} language={p.language} /></span>)
                </span>
              ))}
            </p>
            <Link
              href={`/market/${active.abroadOnly.key}`}
              prefetch={false}
              className="mt-2 inline-flex min-h-11 shrink-0 items-center rounded-xl bg-soft px-4 font-bold hover:bg-soft-hover lg:mt-0"
            >
              시장 비교 보기
            </Link>
          </div>
        )}

        <p className="mt-3 text-sm text-pretty text-muted">
          {measuredIn(active.week)}. 의자 10개 가운데 1위 브랜드가 앉은 자리가 적고 관심이 높은 방향을 규칙으로
          골랐습니다. 잘 팔린다는 뜻은 아니니 살 사람부터 만나 보세요.
        </p>
      </div>
    </section>
  );
}

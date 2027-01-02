"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMan, shortMan, type RealityCheck } from "@/lib/ftc";
import { unbroken } from "@/lib/lines";
import { measuredIn } from "@/lib/links";
import { brandPath, marketPath } from "@/lib/pages";
import { Marked } from "./change-text";
import { GenRankLink } from "./genrank-link";

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

/** Interactive AI-vs-FTC reality check: collides GenRank AI rankings with FTC official 2025 franchise ledgers. */
export function RealityCheckPanel({
  checks,
  initialKey,
  showAllLink = false,
}: {
  checks: RealityCheck[];
  initialKey?: string;
  showAllLink?: boolean;
}) {
  const defaultKey = checks.find((c) => c.key === initialKey)?.key ?? checks[0]?.key;
  const [selected, setSelected] = useState<string | undefined>(defaultKey);
  const active = checks.find((c) => c.key === selected) ?? checks[0];
  if (!active) return null;

  return (
    <section aria-labelledby="reality-check">
      <h2 id="reality-check" className="text-2xl leading-snug font-black tracking-tight text-balance lg:text-4xl">
        AI 추천 순위, 공정위 공식 장부로 까 봤습니다
      </h2>
      <p className="mt-1.5 text-pretty text-muted lg:text-lg">
        AI가 상위권으로 추천한 창업 브랜드라도 실제 매출과 폐점률은 다릅니다. GenRank AI 추천 순위와 공정거래위원회{" "}
        {active.yr}년 정보공개서를 맞대어 확인했습니다.
      </p>

      <div role="tablist" aria-label="프랜차이즈 업종" className="mt-4 flex flex-wrap gap-2 lg:mt-5">
        {checks.map((c) => {
          const isSelected = c.key === active.key;
          return (
            <button
              key={c.key}
              type="button"
              role="tab"
              id={`reality-tab-${c.key}`}
              aria-selected={isSelected}
              aria-controls={`reality-panel-${c.key}`}
              onClick={() => setSelected(c.key)}
              className={`min-h-11 cursor-pointer rounded-xl px-4 text-[0.9375rem] font-bold transition-colors lg:text-base ${
                isSelected ? "bg-button text-on-button" : "bg-soft hover:bg-soft-hover"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`reality-panel-${active.key}`}
        aria-labelledby={`reality-tab-${active.key}`}
        className="mt-4 rounded-[1.75rem] bg-soft px-5 py-6 sm:px-8 lg:mt-5 lg:px-10 lg:py-8"
      >
        <p className="text-sm text-muted">
          {active.name} ·{" "}
          <Link href={marketPath(active.key)} prefetch={false} className={LINK}>
            3개국 시장 비교
          </Link>{" "}
          ·{" "}
          <GenRankLink to="market" slug={active.key}>
            GenRank 순위
          </GenRankLink>
        </p>

        <h3 className="mt-1.5 text-xl leading-snug font-black tracking-tight text-balance lg:text-3xl">
          <Marked>{unbroken(active.headline)}</Marked>
        </h3>
        <p className="mt-2 text-pretty lg:text-lg">{active.summary}</p>

        <ol className="mt-5 divide-y divide-line">
          {active.rows.map(({ aiRank, aiName, aiSlug, ftc }) => {
            const warning =
              (ftc.closeRate !== null && ftc.closeRate >= 10 && ftc.closed >= 3) ||
              (ftc.opened === 0 && ftc.closed >= 3);
            const steady = ftc.closeRate !== null && ftc.closeRate <= 2 && ftc.stores >= 50;
            return (
              <li
                key={aiSlug}
                className="grid gap-y-1.5 py-3.5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6"
              >
                <div className="min-w-0">
                  <p className="font-bold lg:text-lg">
                    <span className="mr-2 text-sm font-extrabold text-muted">AI {aiRank}위</span>
                    <Link href={brandPath(aiSlug)} prefetch={false} className={LINK}>
                      {aiName}
                    </Link>{" "}
                    <span className="text-sm font-normal text-muted">
                      (
                      <GenRankLink to="brand" slug={aiSlug}>
                        GenRank
                      </GenRankLink>
                      )
                    </span>
                  </p>
                  {ftc.brand !== aiName && (
                    <p className="text-sm text-muted">공정위 등록명: {ftc.brand}</p>
                  )}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[0.9375rem]">
                  <span>
                    연매출 <strong title={formatMan(ftc.avgSalesMan)}>{shortMan(ftc.avgSalesMan)}</strong>
                    {ftc.avgSalesMan ? "원" : ""}
                  </span>
                  <span className="text-muted">
                    가맹점 {ftc.stores.toLocaleString("ko-KR")}곳 · 신규 {ftc.opened} / 폐점 {ftc.closed}
                  </span>
                </div>

                <p
                  className={`text-[0.9375rem] font-extrabold whitespace-nowrap sm:text-right ${
                    warning ? "text-free-text" : steady ? "text-foreground" : "text-muted"
                  }`}
                >
                  {ftc.closeRate !== null ? `폐점률 ${ftc.closeRate}%` : "폐점률 -"}
                  {warning && " · 주의"}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            href={{ pathname: "/item", query: { q: active.name, c: active.key } }}
            prefetch={false}
            className="inline-flex min-h-11 items-center rounded-xl bg-button px-4 text-[0.9375rem] font-bold text-on-button hover:bg-button-hover"
          >
            {active.name} 빈자리 자세히 보기
          </Link>
          {showAllLink && (
            <Link
              href="/reality"
              className="inline-flex min-h-11 items-center rounded-xl bg-background px-4 text-[0.9375rem] font-bold hover:bg-soft-hover"
            >
              5개 업종 전체 장부 보기
            </Link>
          )}
        </div>

        <p className="mt-4 text-sm text-pretty text-muted">
          출처: GenRank.com ({measuredIn(active.week)}) × 공정거래위원회 가맹사업거래 {active.yr}년 정보공개서
          (공공데이터포털). 폐점률은 계약 종료·해지 ÷ (가맹점 수 + 계약 종료·해지)로 계산했으며, 직영·미등록 브랜드는
          제외했습니다.
        </p>
      </div>
    </section>
  );
}

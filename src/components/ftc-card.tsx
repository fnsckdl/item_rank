import Link from "next/link";
import { formatMan, shortMan, type FtcBrand } from "@/lib/ftc";
import { brandPath } from "@/lib/pages";
import { GenRankLink } from "./genrank-link";

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

/** Official FTC franchise ledger card for a single brand page (/brand/[slug]). */
export function FtcBrandBox({ ftc }: { ftc: FtcBrand }) {
  const warning =
    (ftc.closeRate !== null && ftc.closeRate >= 10 && ftc.closed >= 3) || (ftc.opened === 0 && ftc.closed >= 3);
  return (
    <section aria-labelledby="ftc-ledger" className="rounded-[1.75rem] bg-soft px-5 py-5 sm:px-7 lg:px-8 lg:py-6">
      <p className="text-sm font-bold text-muted">
        공정거래위원회 가맹사업거래 {ftc.yr}년 정보공개서 · {ftc.subsector || ftc.sector}
      </p>
      <h3 id="ftc-ledger" className="mt-1 text-xl font-black tracking-tight lg:text-2xl">
        실제 장부: 연매출 {formatMan(ftc.avgSalesMan)}
        {ftc.closeRate !== null && (
          <>
            ,{" "}
            <span className={warning ? "text-free-text" : ""}>
              폐점률 {ftc.closeRate}%{warning ? " (주의)" : ""}
            </span>
          </>
        )}
      </h3>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl bg-background px-3.5 py-3">
          <dt className="text-xs text-muted">가맹점 수</dt>
          <dd className="mt-0.5 text-lg font-extrabold">{ftc.stores.toLocaleString("ko-KR")}곳</dd>
        </div>
        <div className="rounded-xl bg-background px-3.5 py-3">
          <dt className="text-xs text-muted">신규 개점 / 폐점</dt>
          <dd className="mt-0.5 text-lg font-extrabold">
            {ftc.opened} / <span className={warning ? "text-free-text" : ""}>{ftc.closed}곳</span>
          </dd>
        </div>
        <div className="rounded-xl bg-background px-3.5 py-3">
          <dt className="text-xs text-muted">점포당 평균 연매출</dt>
          <dd className="mt-0.5 text-lg font-extrabold">{shortMan(ftc.avgSalesMan)}{ftc.avgSalesMan ? "원" : ""}</dd>
        </div>
        <div className="rounded-xl bg-background px-3.5 py-3">
          <dt className="text-xs text-muted">3.3㎡당 연매출</dt>
          <dd className="mt-0.5 text-lg font-extrabold">
            {shortMan(ftc.salesPerPyungMan)}
            {ftc.salesPerPyungMan ? "원" : ""}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-pretty text-muted">
        공정위 등록명: {ftc.brand} ({ftc.corp}). 출처: 공정거래위원회 가맹사업거래(공공데이터포털). 폐점률은 계약
        종료·해지 ÷ (가맹점 수 + 계약 종료·해지) 기준입니다.
      </p>
    </section>
  );
}

/** Official FTC ledger table for franchise rivals found during an /item search. */
export function FtcRivalsBox({
  matches,
}: {
  matches: { name: string; slug?: string; ftc: FtcBrand }[];
}) {
  if (matches.length === 0) return null;
  const yr = matches[0].ftc.yr;
  return (
    <section aria-labelledby="ftc-rivals" className="mt-12 rounded-[1.75rem] bg-soft px-5 py-6 sm:px-8 lg:mt-16 lg:px-10 lg:py-8">
      <h2 id="ftc-rivals" className="text-xl leading-snug font-black tracking-tight text-balance lg:text-3xl">
        공정위 {yr}년 공식 장부로 본 경쟁 브랜드 현실
      </h2>
      <p className="mt-1.5 text-pretty text-muted">
        AI가 추천한 브랜드 가운데 공정거래위원회 가맹사업 정보공개서에 등록된 곳의 실제 가맹점 수·평균 연매출·폐점률입니다.
      </p>
      <ul className="mt-4 divide-y divide-line">
        {matches.slice(0, 6).map(({ name, slug, ftc }) => {
          const warning =
            (ftc.closeRate !== null && ftc.closeRate >= 10 && ftc.closed >= 3) ||
            (ftc.opened === 0 && ftc.closed >= 3);
          return (
            <li
              key={ftc.brand}
              className="grid gap-y-1.5 py-3.5 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6"
            >
              <div>
                <p className="font-bold lg:text-lg">
                  {slug ? (
                    <Link href={brandPath(slug)} prefetch={false} className={LINK}>
                      {name}
                    </Link>
                  ) : (
                    name
                  )}{" "}
                  {slug && (
                    <span className="text-sm font-normal text-muted">
                      (
                      <GenRankLink to="brand" slug={slug}>
                        GenRank
                      </GenRankLink>
                      )
                    </span>
                  )}
                </p>
                {ftc.brand !== name && <p className="text-sm text-muted">공정위 등록명: {ftc.brand}</p>}
              </div>
              <p className="text-[0.9375rem]">
                연매출 <strong>{shortMan(ftc.avgSalesMan)}</strong>
                {ftc.avgSalesMan ? "원" : ""} ·{" "}
                <span className="text-muted">
                  가맹점 {ftc.stores.toLocaleString("ko-KR")}곳 (신규 {ftc.opened} / 폐점 {ftc.closed})
                </span>
              </p>
              <p className={`text-[0.9375rem] font-extrabold whitespace-nowrap sm:text-right ${warning ? "text-free-text" : "text-muted"}`}>
                {ftc.closeRate !== null ? `폐점률 ${ftc.closeRate}%` : "폐점률 -"}
                {warning && " · 주의"}
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-sm text-pretty text-muted">
        출처: 공정거래위원회 가맹사업거래 {yr}년 정보공개서(공공데이터포털).{" "}
        <Link href="/reality" className={LINK}>
          업종별 AI 추천 vs 공정위 장부 전체 보기
        </Link>
      </p>
    </section>
  );
}

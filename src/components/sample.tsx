import Link from "next/link";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { searchIdea, weighAbroad, weighMarket } from "@/lib/search";
import { SAMPLE } from "@/lib/site";
import type { Variant } from "@/lib/variants";
import { Changed } from "./changed";
import { Mark } from "./mark";
import { PLACES, fillOf, verdictText, type PlaceFinding, type PlaceKey } from "./place";

async function answer() {
  const { idea, understanding, entities, categories } = await searchIdea(SAMPLE);
  const category = categories[0];
  if (!category) return null;
  const [korea, en, ja] = await Promise.all([
    weighMarket(idea, understanding, entities, category),
    weighAbroad(idea, understanding, category, "en"),
    weighAbroad(idea, understanding, category, "ja"),
  ]);
  if (!korea.market) return null;
  const rows: [PlaceKey, PlaceFinding | null][] = [
    ["ko", { ...korea, unknown: [], week: korea.market.week }],
    ["en", en],
    ["ja", ja],
  ];
  return {
    rows: rows.flatMap(([place, finding]) => (finding ? [{ place, finding }] : [])),
    asIs: korea.asIs,
    changes: korea.variants.slice(0, korea.asIs ? 2 : 3),
    direction: en?.directions[0] ?? ja?.directions[0],
  };
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section
      aria-labelledby="sample"
      className="min-h-[36rem] rounded-sm border border-line-strong bg-surface p-5 sm:p-8"
    >
      <h2 id="sample">
        <span className="block text-sm text-muted">이렇게 답합니다</span>
        <span className="text-xl font-bold">{SAMPLE}</span>
      </h2>
      {children}
    </section>
  );
}

function PlaceRow({ place, finding }: { place: PlaceKey; finding?: PlaceFinding }) {
  const names = (brands: PlaceFinding["close"]) => brands.slice(0, 3).map((b) => b.name).join(", ");
  return (
    <li className="flex items-start gap-4 py-3">
      <Mark fill={finding ? fillOf(finding) : null} className="mt-0.5 size-7" />
      <div className="min-w-0">
        <p className="text-balance">
          <strong>{PLACES[place].name}</strong>{" "}
          {finding ? verdictText(finding) : "찾는 중입니다"}
        </p>
        <p className="min-h-6 truncate text-muted">
          {finding && finding.close.length === 0 && "비슷한 곳: "}
          <span lang={place}>
            {finding && names(finding.close.length > 0 ? finding.close : finding.rivals)}
          </span>
        </p>
      </div>
    </li>
  );
}

function ChangeRow({ variant, children }: { variant: Variant; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-1.5">
      <Mark fill={variant.lead.share} open={variant.openness === "open"} className="size-7" />
      <span className="min-w-0 flex-1">{children}</span>
      <span className="shrink-0 text-muted tabular-nums">
        1위가 {Math.round(variant.lead.share * 100)}% 차지
      </span>
    </li>
  );
}

/** As tall as the answer, so nothing below jumps when it comes in. */
export function SamplePending() {
  return (
    <Card>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        <PlaceRow place="ko" />
        <PlaceRow place="en" />
        <PlaceRow place="ja" />
      </ul>
    </Card>
  );
}

/** What the site answers, shown on a real idea: quicker to grasp than an explanation. */
export async function Sample() {
  await connection();
  const found = await answer().catch((error) => {
    console.error("The sample failed:", error);
    return null;
  });
  if (!found) return null;
  const { rows, asIs, changes, direction } = found;
  return (
    <Card>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <PlaceRow key={row.place} {...row} />
        ))}
      </ul>
      {changes.length > 0 && (
        <>
          <h3 className="mt-5 font-semibold">조금 바꾸면</h3>
          <ul className="mt-1">
            {asIs && <ChangeRow variant={asIs}>지금 그대로</ChangeRow>}
            {changes.map((v) => (
              <ChangeRow key={v.slug} variant={v}>
                <Changed name={v.name} words={v.changed} />
              </ChangeRow>
            ))}
            {direction && (
              <li className="flex items-center gap-4 py-1.5">
                <span className="w-7 shrink-0 text-center text-sm text-muted">해외</span>
                <span className="min-w-0 flex-1">
                  <Changed name={direction.name} words={[direction.word]} />
                </span>
                <span className="shrink-0 text-muted">한국 질문에 없음</span>
              </li>
            )}
          </ul>
        </>
      )}
      <Link
        href={{ pathname: "/item", query: { q: SAMPLE } }}
        prefetch={false}
        className="mt-4 inline-block py-2 font-semibold text-accent underline underline-offset-4"
      >
        결과 전체 보기
      </Link>
    </Card>
  );
}

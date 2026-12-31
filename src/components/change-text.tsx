import type { ReactNode } from "react";
import type { PlaceKey } from "@/lib/places";
import type { Change, Named, Weekly } from "@/lib/weekly";
import { GenRankLink } from "./genrank-link";

/** Its sides are a shadow, not padding, which alone could wrap to a line of its own after a link. */
export const Marked = ({ children }: { children: ReactNode }) => (
  <mark className="rounded-sm bg-mark box-decoration-clone py-px text-foreground shadow-[3px_0_0_var(--mark),-3px_0_0_var(--mark)]">
    {children}
  </mark>
);

export const Brands = ({ list, language }: { list: Named[]; language?: PlaceKey }) =>
  list.map((b, i) => (
    <span key={b.name}>
      {i > 0 && ", "}
      <GenRankLink to="brand" slug={b.slug} language={language}>
        {b.name}
      </GenRankLink>
    </span>
  ));

/** What the latest week changed, in a sentence. */
export function ChangeText({ change, market }: { change: Change; market: Weekly["market"] }) {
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

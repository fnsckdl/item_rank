import Link from "next/link";
import { interestLevel } from "@/lib/analysis";
import { measuredIn } from "@/lib/links";
import type { Variant } from "@/lib/variants";
import { KeepButton } from "./candidates";
import { GenRankLink } from "./genrank-link";

const TAKEN = {
  open: "뚜렷한 강자 없음",
  contested: "경쟁 중",
  held: "강자 뚜렷",
};
const INTEREST = { high: "관심 높음", medium: "관심 보통", low: "관심 낮음" };

export function Variants({
  variants,
  exists,
  week,
}: {
  variants: Variant[];
  exists: boolean;
  week: string;
}) {
  const open = variants.filter((v) => v.openness === "open");
  return (
    <section aria-labelledby="variants">
      <h2 id="variants" className="text-2xl font-bold">
        {exists ? "이렇게 바꾸면 어떨까요" : "이런 방향도 있습니다"}
      </h2>
      <p className="mt-2">
        {open.length > 0 ? (
          <>
            <strong className="text-accent">
              {open
                .slice(0, 2)
                .map((v) => v.name)
                .join(", ")}
            </strong>{" "}
            쪽은 AI 추천을 독차지한 브랜드가 없습니다.
          </>
        ) : (
          "살펴본 방향에는 모두 앞선 브랜드가 있습니다. 그중 덜 굳어진 곳부터 보여드립니다."
        )}
      </p>
      <ul className="mt-3 divide-y divide-line">
        {variants.map((v) => {
          const share = Math.round(v.lead.share * 100);
          return (
            <li key={v.slug} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold break-words">{v.name}</h3>
                <p className={v.openness === "open" ? "font-semibold text-accent" : "text-muted"}>
                  {TAKEN[v.openness]}
                  {v.interest !== null && `, ${INTEREST[interestLevel(v.interest)]}`}
                </p>
              </div>
              <p className="mt-1">
                AI 답변의 {share}%가 <strong>
                  <GenRankLink to="brand" slug={v.lead.slug}>{v.lead.name}</GenRankLink>
                </strong>{" "}
                추천
              </p>
              <span aria-hidden className="mt-2 block h-2 overflow-hidden rounded-full bg-line">
                <span className="block h-full bg-accent" style={{ width: `${share}%` }} />
              </span>
              <p className="mt-2 text-sm text-muted">사람들이 묻는 말:{" "}
                <GenRankLink to="question" slug={v.slug}>{v.question}</GenRankLink></p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href={{ pathname: "/", query: { q: v.name } }}
                  prefetch={false}
                  aria-label={`바꿔보기: ${v.name}`}
                  className="flex min-h-11 items-center rounded-lg border border-line-strong px-3 py-2 hover:border-accent"
                >
                  이걸로 바꿔보기
                </Link>
                <KeepButton candidate={{ name: v.name, leader: v.lead.name, leaderSlug: v.lead.slug, share, week }} />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-sm text-muted">
        같은 질문을 AI에게 4주 동안 물어 1위 브랜드가 나온 비율입니다. {measuredIn(week)}. 강자가 없다는
        것이 잘 팔린다는 뜻은 아닙니다.
      </p>
    </section>
  );
}

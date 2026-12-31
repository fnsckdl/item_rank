import Link from "next/link";
import { interestLevel } from "@/lib/analysis";
import { measuredIn } from "@/lib/links";
import { brandPath, questionPath } from "@/lib/pages";
import type { Variant } from "@/lib/variants";
import { TenChairs } from "./chair";
import { Changed } from "./changed";
import { GenRankLink } from "./genrank-link";
import { StarButton } from "./keep-button";
import type { Kept } from "./kept-store";
import { MoreList } from "./more-list";

const INTEREST = { high: "관심 높음", medium: "관심 보통", low: "관심 낮음" };
const FIRST = 3;

/** On phones what to do stands beside the name; with more room everything fits in one line. */
export const ROW =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-4 lg:grid-cols-[minmax(0,1fr)_20rem_14rem_11rem] lg:gap-x-8 lg:gap-y-0.5";
/** The question a direction comes from. */
export const ASKED = "col-span-2 text-[0.9375rem] text-muted lg:col-span-1 lg:col-start-1 lg:row-start-2";

export function Actions({ from, item }: { from: string; item: Kept }) {
  return (
    <div className="flex items-center gap-1.5 lg:col-start-4 lg:row-span-2 lg:row-start-1 lg:justify-end">
      <Link
        href={{ pathname: "/item", query: { q: item.name, from } }}
        prefetch={false}
        rel="nofollow"
        aria-label={`${item.name}, 이걸로 확인`}
        className="flex min-h-11 items-center rounded-xl bg-soft px-3.5 text-[0.9375rem] font-bold whitespace-nowrap hover:bg-soft-hover lg:text-base"
      >
        이걸로 확인
      </Link>
      <StarButton item={item} className="bg-soft hover:bg-soft-hover" />
    </div>
  );
}

/** Without `from`, the idea as it is: nothing to try, and kept from above. */
function Row({ variant, from }: { variant: Variant; from?: string }) {
  const { name, changed, lead, interest, question, slug } = variant;
  return (
    <li className={ROW}>
      <h3 className={`min-w-0 text-lg font-bold break-words lg:text-xl ${from === undefined ? "col-span-2 lg:col-span-1" : ""}`}>
        {from === undefined && <span className="font-medium text-muted">지금 그대로 </span>}
        <Changed name={name} words={changed} />
      </h3>
      {from !== undefined && <Actions from={from} item={{ name }} />}
      <TenChairs
        share={lead.share}
        className="col-span-2 h-[1.875rem] w-full max-w-[20.625rem] lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[2.125rem] lg:max-w-none"
      />
      <p className="col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1">
        1위{" "}
        <GenRankLink to="brand" slug={lead.slug}>
          {lead.name}
        </GenRankLink>{" "}
        <Link
          href={brandPath(lead.slug)}
          prefetch={false}
          className="text-sm text-muted underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
        >
          분석
        </Link>
        <span className="lg:hidden">, </span>
        <span className="whitespace-nowrap lg:block">
          AI 답변의 {Math.round(lead.share * 100)}%
          {interest !== null && (
            <span className="text-muted">, {INTEREST[interestLevel(interest)]}</span>
          )}
        </span>
      </p>
      <p className={ASKED}>
        <GenRankLink to="question" slug={slug}>
          {question}
        </GenRankLink>{" "}
        <Link
          href={questionPath(slug)}
          prefetch={false}
          className="underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
        >
          (질문 빈자리)
        </Link>
      </p>
    </li>
  );
}

/** The market of the idea as it is, then one word away from it, the least taken first. */
export function Changes({
  original,
  asIs,
  variants,
  week,
  exists,
}: {
  original: string;
  asIs: Variant | null;
  variants: Variant[];
  week: string | null;
  /** The idea is already there, so something about it has to change. */
  exists: boolean;
}) {
  if (!asIs && variants.length === 0) return null;
  return (
    <section aria-labelledby="directions" className="mt-14 lg:mt-20">
      <h2 id="directions" className="text-2xl leading-snug font-black tracking-tight text-balance lg:text-4xl">
        {exists ? "겹친다면, 바꿔 볼 방향" : "다른 방향도 본다면"}
      </h2>
      <p className="mt-1.5 text-pretty text-muted">
        ‘{original}’ 대신, 같은 시장에서 사람들이 찾는 다른 아이템입니다. 의자 10개 가운데 1위 브랜드가 앉은 자리입니다. 빈 의자가 많은 방향부터 보여드립니다.
      </p>
      <div className="mt-1">
        <MoreList
          first={FIRST + (asIs ? 1 : 0)}
          items={[
            ...(asIs ? [<Row key="as-is" variant={asIs} />] : []),
            ...variants.map((v) => <Row key={v.slug} variant={v} from={original} />),
          ]}
        />
      </div>
      <p className="mt-3 text-sm text-pretty text-muted">
        사람들이 AI에게 묻는 질문에서 뽑았고, 비율은 4주 동안의 답변 기준입니다. {measuredIn(week)}.
        빈 의자가 많다고 잘 팔린다는 뜻은 아닙니다.
      </p>
    </section>
  );
}

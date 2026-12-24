import Link from "next/link";
import { interestLevel } from "@/lib/analysis";
import { measuredIn } from "@/lib/links";
import type { Variant } from "@/lib/variants";
import { KeepButton, type Candidate } from "./candidates";
import { Changed } from "./changed";
import { GenRankLink } from "./genrank-link";
import { Mark } from "./mark";
import { MoreList } from "./more-list";

const INTEREST = { high: "관심 높음", medium: "관심 보통", low: "관심 낮음" };
const FIRST = 3;

export function Actions({ from, candidate }: { from?: string; candidate: Candidate }) {
  return (
    <div className="col-start-2 flex flex-wrap items-center gap-2 md:col-start-auto md:justify-end">
      {from !== undefined && (
        <Link
          href={{ pathname: "/item", query: { q: candidate.name, from } }}
          prefetch={false}
          rel="nofollow"
          aria-label={`${candidate.name}, 이걸로 확인`}
          className="flex min-h-11 items-center rounded-sm border border-line-strong px-3 font-semibold hover:border-accent hover:text-accent"
        >
          이걸로 확인
        </Link>
      )}
      <KeepButton candidate={candidate} />
    </div>
  );
}

function Row({ variant, week, from }: { variant: Variant; week: string; from?: string }) {
  const { name, changed, lead, openness, interest, question, slug } = variant;
  const share = Math.round(lead.share * 100);
  return (
    <li className="grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-2 py-4 md:grid-cols-[2.25rem_1fr_17rem_11.5rem]">
      <Mark fill={lead.share} open={openness === "open"} className="mt-0.5 size-8" />
      <div className="min-w-0">
        <h3 className="text-lg font-semibold break-words">
          {from === undefined && <span className="font-normal text-muted">지금 그대로: </span>}
          <Changed name={name} words={changed} />
        </h3>
        <p className="text-muted">
          <GenRankLink to="question" slug={slug}>
            {question}
          </GenRankLink>
        </p>
      </div>
      <p className="col-start-2 md:col-start-auto">
        1위{" "}
        <GenRankLink to="brand" slug={lead.slug}>
          {lead.name}
        </GenRankLink>
        <span className="md:hidden">, </span>
        <span className="whitespace-nowrap md:block">
          AI 답변의 {share}%
          {interest !== null && (
            <span className="text-muted">, {INTEREST[interestLevel(interest)]}</span>
          )}
        </span>
      </p>
      <Actions
        from={from}
        candidate={{ name, leader: lead.name, leaderSlug: lead.slug, share, week }}
      />
    </li>
  );
}

/** The market of the idea as it is, then one word away from it, the least taken first. */
export function Changes({
  original,
  asIs,
  variants,
  week,
}: {
  original: string;
  asIs: Variant | null;
  variants: Variant[];
  week: string;
}) {
  if (!asIs && variants.length === 0) return null;
  return (
    <div className="mt-6">
      <p className="text-muted">
        원이 많이 찰수록 AI 답변이 한 브랜드로 쏠린 시장입니다. 덜 쏠린 방향부터 보여드립니다.
      </p>
      <div className="mt-2 border-t border-line-strong">
        <MoreList
          first={FIRST + (asIs ? 1 : 0)}
          items={[
            ...(asIs ? [<Row key="as-is" variant={asIs} week={week} />] : []),
            ...variants.map((v) => <Row key={v.slug} variant={v} week={week} from={original} />),
          ]}
        />
      </div>
      <p className="mt-2 text-sm text-muted">
        사람들이 AI에게 묻는 질문에서 뽑았고, 비율은 4주 동안의 답변 기준입니다. {measuredIn(week)}.
        쏠리지 않았다고 잘 팔린다는 뜻은 아닙니다.
      </p>
    </div>
  );
}

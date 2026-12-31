import Link from "next/link";
import type { Advice } from "@/lib/advice";
import { unbroken } from "@/lib/lines";
import { brandPath, questionPath } from "@/lib/pages";
import { particle } from "@/lib/particle";
import { PLACES } from "@/lib/places";
import { TenChairs } from "./chair";
import { Brands, Marked } from "./change-text";
import { GenRankLink } from "./genrank-link";
import { StarButton } from "./keep-button";

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

const pageOf = (advice: Advice, from: string) => ({
  pathname: "/item",
  query: { q: advice.name, ...(advice.name !== from && { from }) },
});

function Share({ title, share, note }: { title: string; share: number; note: React.ReactNode }) {
  return (
    <div className="grid gap-y-1.5 sm:grid-cols-[minmax(0,1fr)_16rem] sm:items-center sm:gap-x-8">
      <p>
        <strong>{title}</strong> <span className="text-muted">{note}</span>
      </p>
      <TenChairs share={share / 100} className="h-[1.625rem] w-full max-w-[17.875rem]" />
    </div>
  );
}

/** Why this one: each line is a fact from the answers, with where it comes from. */
function Reasons({ idea, advice }: { idea: string; advice: Advice }) {
  const { kind, title, question, lead, against, wanted, abroad, near } = advice;
  return (
    <div className="mt-4 space-y-3 lg:mt-5 lg:text-lg">
      {question && (
        <p>
          {kind === "abroad"
            ? `${PLACES[question.language]}에서는 AI에게 묻는데, 한국 질문에는 아직 없습니다: `
            : `한국에서 AI에게 묻는 질문입니다${wanted ? ". 같은 분야 질문 가운데 관심도 높습니다" : ""}: `}
          <span lang={question.language}>
            <GenRankLink to="question" slug={question.slug} language={question.language}>
              {question.text}
            </GenRankLink>
          </span>
          {question.language === "ko" && (
            <>
              {" "}
              <Link href={questionPath(question.slug)} prefetch={false} className={`text-[0.9375rem] text-muted ${LINK}`}>
                (질문 분석)
              </Link>
            </>
          )}
        </p>
      )}
      {lead && (
        <Share
          title={against ? title : "아직 자리가 남아 있습니다"}
          share={lead.share}
          note={
            <>
              1위 <Brands list={[lead]} />
              {lead.slug && (
                <>
                  {" "}
                  (
                  <Link href={brandPath(lead.slug)} prefetch={false} className={LINK}>
                    분석
                  </Link>
                  )
                </>
              )}
              , AI 답변의 {lead.share}%
            </>
          }
        />
      )}
      {against && <Share title={against.title} share={against.share} note={`1위가 AI 답변의 ${against.share}%`} />}
      {abroad.length > 0 && (
        <p>
          {abroad.map(({ language, brand }, i) => (
            <span key={language}>
              {i > 0 && ", "}
              {PLACES[language]}{" "}
              <strong lang={language}>
                <Brands list={[brand]} language={language} />
              </strong>
            </span>
          ))}
          
          {kind === "asIs" ? ": 해외에는 이미 하는 곳이 있습니다." : `: 처음 적은 ‘${idea}’${particle(idea, "은", "는")} 해외에 이미 있습니다. 한국에서는 이 방향부터 시작해 볼 수 있습니다.`}
        </p>
      )}
      {near && (
        <p>
          한국에서는 비슷한 것만 나왔습니다. 가장 가까운 <Brands list={[near]} />도 일치도 {near.fit}%입니다.
        </p>
      )}
    </div>
  );
}

/** One direction, said plainly, with the facts behind it; then the next one to look at. */
export function Recommend({ idea, advice: [first, second], week }: { idea: string; advice: Advice[]; week: string }) {
  if (!first) return null;
  const same = first.kind === "asIs";
  return (
    <section aria-label="추천 방향" className="mt-8 rounded-[1.75rem] bg-soft px-5 py-6 sm:px-8 lg:mt-12 lg:px-12 lg:py-10">
      <p className="font-bold lg:text-xl">
        {same ? "추천 방향: 바꾸지 말고 그대로" : `‘${idea}’, 이 방향을 추천합니다`}
      </p>
      <h3 className="mt-1 text-[1.75rem] leading-[1.3] font-black tracking-tight text-balance lg:mt-2 lg:text-[2.5rem]">
        <Marked>{unbroken(first.title)}</Marked>
      </h3>
      <Reasons idea={idea} advice={first} />
      {!same && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            href={pageOf(first, idea)}
            prefetch={false}
            rel="nofollow"
            className="flex min-h-11 items-center rounded-xl bg-button px-4 font-bold text-on-button hover:bg-button-hover"
          >
            이 방향으로 확인
          </Link>
          <StarButton item={{ name: first.name }} className="bg-background px-3.5 font-bold hover:bg-soft-hover">
            즐겨찾기
          </StarButton>
        </div>
      )}
      {second && (
        <p className="mt-5">
          <span className="text-muted">다음으로 볼 방향 </span>
          <Link href={pageOf(second, idea)} prefetch={false} rel="nofollow" className={`py-2 font-bold ${LINK}`}>
            {second.title}
          </Link>
          {second.lead && <span className="text-muted">, 1위가 AI 답변의 {second.lead.share}%</span>}
          {second.kind === "abroad" && second.question && (
            <span className="text-muted">, {PLACES[second.question.language]}에서만 묻는 방향</span>
          )}
        </p>
      )}
      <p className="mt-4 text-sm text-pretty text-muted">
        {week}.{" "}
        {first.lead && "의자 10개 가운데 1위 브랜드가 앉은 자리가 적은 방향을 골랐습니다. "}잘 팔린다는 뜻은 아니니 살 사람부터 만나 보세요.
      </p>
    </section>
  );
}

/** The same in one line, for the shorter findings. */
export function RecommendLine({ idea, advice: [first] }: { idea: string; advice: Advice[] }) {
  if (!first) return null;
  return (
    <p>
      <span className="text-muted">추천 방향 </span>
      <Link href={pageOf(first, idea)} prefetch={false} rel="nofollow" className={`py-2 font-bold ${LINK}`}>
        <Marked>{first.title}</Marked>
      </Link>
      {first.lead && <span className="text-muted">, 1위가 AI 답변의 {first.lead.share}%</span>}
    </p>
  );
}

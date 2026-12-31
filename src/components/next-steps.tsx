import type { ReactNode } from "react";
import { PLACES } from "@/lib/places";
import { firstLook, messageOf, questionsFor, type Seen } from "@/lib/steps";
import type { Kept } from "./kept-store";
import { StarButton } from "./keep-button";
import { SendQuestions } from "./send-questions";

const BUTTON =
  "inline-flex min-h-11 items-center rounded-xl bg-soft px-4 py-2 font-bold hover:bg-soft-hover";

function Step({ title, children, actions }: { title: ReactNode; children: ReactNode; actions: ReactNode }) {
  return (
    <li className="py-5 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-x-12 lg:py-7">
      <h4 className="text-lg leading-snug font-bold text-balance lg:text-xl">{title}</h4>
      <div className="mt-1.5 lg:mt-0">
        {children}
        <div className="mt-3 flex flex-wrap items-center gap-2">{actions}</div>
      </div>
    </li>
  );
}

/** What to do with the result, each step with the button that does it. */
export function NextSteps({ item, seen, title = "이제 할 일" }: { item: Kept; seen: Seen[]; title?: string }) {
  const look = firstLook(seen);
  const korean = seen.find((s) => s.place === "ko" && s.verdict !== "none")?.brands ?? [];
  const questions = questionsFor(item.name, korean);
  const calendar = `/api/calendar?${new URLSearchParams({ q: item.name, ...(item.market && { c: item.market }) })}`;
  return (
    <div className="mt-8 lg:mt-12">
      <h3 className="text-xl leading-snug font-extrabold lg:text-[1.75rem]">{title}</h3>
      <ol className="mt-1 divide-y divide-line">
        {look && (
          <Step
            title={
              <>
                {PLACES[look.place]}의 <span lang={look.place}>{look.brand.name}</span> 살펴보기
              </>
            }
            actions={
              <a href={look.url} target="_blank" rel="noopener noreferrer nofollow" className={BUTTON}>
                {look.place === "ko" ? "네이버" : "구글"}에서 찾기
                <span className="sr-only"> (새 창)</span>
              </a>
            }
          >
            <p className="text-pretty">값과 후기를 보고, 손님이 아쉬워하는 점을 하나 찾으세요. 그 점이 내 아이템의 다른 점이 됩니다.</p>
          </Step>
        )}
        <Step title="살 사람 다섯 명에게 묻기" actions={<SendQuestions text={messageOf(questions)} className={BUTTON} />}>
          <ul className="space-y-1">
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </Step>
        <Step
          title="매주 월요일에 다시 보기"
          actions={
            <>
              <StarButton item={item} className="bg-soft px-4 font-bold hover:bg-soft-hover">
                즐겨찾기
              </StarButton>
              <a href={`${calendar}&to=google`} target="_blank" rel="noopener nofollow" className={BUTTON}>
                구글 캘린더에 넣기
                <span className="sr-only"> (새 창)</span>
              </a>
              <a href={calendar} rel="nofollow" className={BUTTON}>
                다른 캘린더
              </a>
            </>
          }
        >
          <p className="text-pretty">즐겨찾기에 넣으면 새로 나온 브랜드와 바뀐 1위를 첫 화면에서 알려드립니다.</p>
        </Step>
      </ol>
    </div>
  );
}

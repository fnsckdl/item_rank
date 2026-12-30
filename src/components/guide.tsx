"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Chair, type Seating } from "./chair";

const SEEN = "idea-gap:guide";

const CHAIRS: [Seating, string, string][] = [
  ["taken", "이미 있음", "똑같은 것을 하는 브랜드를 찾았습니다."],
  ["similar", "비슷한 것만 있음", "일부만 겹치는 브랜드를 찾았습니다."],
  ["free", "빈자리", "똑같은 것을 찾지 못했습니다."],
  ["unknown", "확인하지 못함", "자료가 부족하거나 번역하지 못했습니다."],
];

const Points = ({ list }: { list: [string, string][] }) => (
  <dl className="space-y-3.5">
    {list.map(([rule, why]) => (
      <div key={rule}>
        <dt className="font-bold">{rule}</dt>
        <dd className="text-muted">{why}</dd>
      </div>
    ))}
  </dl>
);

const STEPS: [string, ReactNode][] = [
  [
    "무엇을 팔지 적으세요",
    <Points
      key="write"
      list={[
        ["물건이나 하는 일로 끝내세요.", "예: 무선 키보드, 노트북 수리 업체, 영어 회화를 연습하는 앱"],
        ["특징은 한두 개만 붙이세요.", "많을수록 맞는 브랜드가 줄어듭니다."],
        ["아직 정하지 못했다면 ‘창업 아이템’이라고 적으세요.", "분야마다 지금 어떤 브랜드가 있는지 보여줍니다."],
      ]}
    />,
  ],
  [
    "의자를 보면 결과를 압니다",
    <ul key="chairs" className="space-y-3">
      {CHAIRS.map(([seating, name, meaning]) => (
        <li key={seating} className="grid grid-cols-[3rem_1fr] items-center gap-x-4">
          <Chair seating={seating} className="w-12" />
          <p>
            <strong className="block">{name}</strong>
            <span className="text-muted">{meaning}</span>
          </p>
        </li>
      ))}
    </ul>,
  ],
  [
    "이것만 주의하세요",
    <Points
      key="care"
      list={[
        ["못 찾았다고 세상에 없는 것은 아닙니다.", "GenRank.com에 등록된 브랜드만 확인합니다. 작은 가게나 새 제품은 빠질 수 있습니다."],
        ["‘찾은 시장’이 맞는지 먼저 보세요.", "새로 생긴 말이나 유행어는 엉뚱한 시장으로 갈 수 있습니다. 다르면 바꿔 주세요."],
        ["오타가 있으면 번역하지 못합니다.", "북미와 일본은 단어를 번역해서 찾습니다."],
        ["연달아 찾으면 잠시 멈출 수 있습니다.", "화면을 그대로 두면 1분 안에 저절로 다시 찾습니다."],
      ]}
    />,
  ],
];

const BUTTON = "min-h-12 cursor-pointer rounded-xl px-5 font-bold";

/** How to use the app: opens by itself on the first visit to the first screen, later from the footer. */
export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const home = usePathname() === "/";

  useEffect(() => {
    if (!home) return; // who follows a link to an idea came for its answer
    try {
      if (localStorage.getItem(SEEN)) return;
    } catch {
      return; // it could not be remembered, and would open every time
    }
    if (!dialog.current?.open) dialog.current?.showModal();
  }, [home]);

  const close = () => dialog.current?.close();
  const [title, body] = STEPS[step];
  const last = step === STEPS.length - 1;
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStep(0);
          dialog.current?.showModal();
        }}
        className="cursor-pointer py-3 underline underline-offset-4 hover:text-foreground"
      >
        사용법
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="guide"
        onClose={() => {
          try {
            localStorage.setItem(SEEN, "1");
          } catch {}
        }}
        onClick={(event) => event.target === event.currentTarget && close()}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl border border-line-strong bg-background text-base text-foreground backdrop:bg-black/50"
      >
        <div className="p-6 sm:p-8">
          <div aria-live="polite" className="min-h-[21rem]">
            <p className="text-sm text-muted">
              사용법 {step + 1}/{STEPS.length}
            </p>
            <h2 id="guide" className="mt-1 mb-5 text-2xl font-black tracking-tight">
              {title}
            </h2>
            {body}
          </div>
          <div className="mt-6 flex justify-between gap-3">
            <button
              type="button"
              onClick={() => (step > 0 ? setStep(step - 1) : close())}
              className={`${BUTTON} bg-soft hover:bg-soft-hover`}
            >
              {step > 0 ? "이전" : "건너뛰기"}
            </button>
            <button
              type="button"
              autoFocus
              onClick={() => (last ? close() : setStep(step + 1))}
              className={`${BUTTON} bg-button text-on-button hover:bg-button-hover`}
            >
              {last ? "시작하기" : "다음"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

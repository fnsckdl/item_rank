"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

const TRIES = 3;
// Outside the component, which a refresh may put up anew. An answer that came counts from the start.
const tried = new Map<string, number>();

/** Looks again by itself once the minute's calls are back. What was found so far is kept, so each try gets further. */
export function Retry({ seconds }: { seconds: number }) {
  const router = useRouter();
  const [left, setLeft] = useState(seconds);
  const [looking, look] = useTransition();
  const [given, giveUp] = useState(false);

  useEffect(() => {
    const until = Date.now() + seconds * 1000;
    const timer = setInterval(() => {
      const rest = Math.ceil((until - Date.now()) / 1000);
      setLeft(Math.max(0, rest));
      if (rest > 0) return;
      clearInterval(timer);
      const page = location.href;
      const times = tried.get(page) ?? 0;
      if (times >= TRIES) return giveUp(true);
      tried.set(page, times + 1);
      look(() => router.refresh());
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds, router]);

  return (
    <p className="mt-3 text-muted" role="status">
      {given ? (
        "아직 찾지 못했습니다. 조금 뒤에 다시 찾아 주세요."
      ) : looking || left === 0 ? (
        "다시 찾는 중입니다"
      ) : (
        <>
          <span aria-hidden>{left}초 뒤에 </span>저절로 다시 찾습니다. 이 화면을 그대로 두세요.
        </>
      )}
    </p>
  );
}

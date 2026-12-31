"use client";

import { useState } from "react";

/** Phones open their share menu, KakaoTalk included; elsewhere the text is copied. */
export function SendQuestions({ text, className }: { text: string; className: string }) {
  const [state, setState] = useState<"ready" | "copied" | "failed">("ready");
  async function send() {
    if (matchMedia("(pointer: coarse)").matches && navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch (error) {
        if ((error as Error).name === "AbortError") return; // closed without sending
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return (
    <>
      <button type="button" onClick={send} className={`cursor-pointer ${className}`}>
        질문 보내기
      </button>
      <span role="status" className="text-[0.9375rem] text-muted">
        {state === "copied" && "복사했습니다. 메신저에 붙여 넣으세요."}
        {state === "failed" && "복사하지 못했습니다. 질문을 직접 골라 복사해 주세요."}
      </span>
    </>
  );
}

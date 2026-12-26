"use client";

import { useEffect } from "react";
import { Message, Notice } from "@/components/feedback";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="flex-1 pb-14">
      <Message>
        <Notice>화면을 불러오지 못했습니다.</Notice>
        <button
          type="button"
          onClick={retry}
          className="min-h-11 cursor-pointer rounded-xl bg-button px-5 font-bold text-on-button hover:bg-button-hover"
        >
          다시 불러오기
        </button>
      </Message>
    </main>
  );
}

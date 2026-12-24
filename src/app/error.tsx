"use client";

import { useEffect } from "react";
import { Notice } from "@/components/feedback";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-5 pt-8 pb-16 sm:px-8">
      <Notice>화면을 불러오지 못했습니다.</Notice>
      <button
        type="button"
        onClick={retry}
        className="h-11 cursor-pointer rounded-sm bg-accent px-5 font-semibold text-on-accent hover:bg-accent-hover"
      >
        다시 불러오기
      </button>
    </main>
  );
}

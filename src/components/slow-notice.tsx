"use client";

import { useEffect, useState } from "react";

/** Shown only when a streaming server lookup takes longer than usual. */
export function SlowNotice({
  afterMs = 4000,
  text = "응답이 평소보다 늦어지고 있습니다. GenRank 데이터를 모으는 중이니 잠시만 기다려 주세요.",
}: {
  afterMs?: number;
  text?: string;
}) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setSlow(true), afterMs);
    return () => clearTimeout(id);
  }, [afterMs]);
  if (!slow) return null;
  return (
    <p role="status" className="mt-3 rounded-xl bg-soft px-4 py-3 text-sm text-pretty text-muted">
      {text}
    </p>
  );
}

"use client";

import Link from "next/link";
import { drop, keep, useKept, type Kept } from "./kept-store";

export function KeepButton({ item, label = "담기" }: { item: Kept; label?: string }) {
  const kept = useKept().some((k) => k.name === item.name);
  return (
    <button
      type="button"
      aria-pressed={kept}
      aria-label={`${item.name} ${kept ? "빼기" : "담기"}`}
      onClick={() => (kept ? drop(item.name) : keep(item))}
      className="min-h-11 min-w-16 shrink-0 cursor-pointer rounded-sm border border-line-strong px-3 hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:text-accent"
    >
      {kept ? "담음" : label}
    </button>
  );
}

/** Keeps the idea itself, and says what for. */
export function KeepIdea({ item }: { item: Kept }) {
  const kept = useKept().some((k) => k.name === item.name);
  return (
    <div className="mt-5 flex items-center gap-4">
      <KeepButton item={item} label="이 아이템 담기" />
      <p className="text-muted">
        {kept ? (
          <Link href="/#kept" className="py-2 text-accent underline underline-offset-4">
            이번 주에 달라진 점 보기
          </Link>
        ) : (
          "담아 두면 매주 월요일, 새로 나온 브랜드와 1위 변화를 첫 화면에서 보여드립니다."
        )}
      </p>
    </div>
  );
}

/** Leads from any page to the list on the first one. */
export function KeptLink() {
  const kept = useKept().length;
  if (kept === 0) return null;
  return (
    <Link href="/#kept" className="py-2 underline-offset-4 hover:text-accent hover:underline">
      담아둔 아이템 {kept}
    </Link>
  );
}

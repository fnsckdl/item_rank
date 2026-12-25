"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { drop, keep, useKept, type Kept } from "./kept-store";

export function Star({ on, className = "size-6" }: { on: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill={on ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 2.7L14.6 9.3L21.7 9.7L16.3 14.3L18 21.2L12 17.4L6 21.2L7.7 14.3L2.3 9.7L9.4 9.3Z" />
    </svg>
  );
}

/** Puts an idea among the favorites under the search box, or takes it out again. */
export function StarButton({
  item,
  boxed = false,
  children,
}: {
  item: Kept;
  boxed?: boolean;
  children?: ReactNode;
}) {
  const kept = useKept().some((k) => k.name === item.name);
  return (
    <button
      type="button"
      aria-pressed={kept}
      aria-label={`${item.name} 즐겨찾기`}
      title={children ? undefined : "즐겨찾기"}
      onClick={() => (kept ? drop(item.name) : keep(item))}
      className={`flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 hover:text-accent aria-pressed:text-accent ${
        boxed ? "rounded-sm border border-line-strong hover:border-accent aria-pressed:border-accent" : ""
      } ${boxed && children ? "px-3" : ""}`}
    >
      <Star on={kept} />
      {children}
    </button>
  );
}

/** The star again after the conclusion, with what it is for. */
export function KeepIdea({ item }: { item: Kept }) {
  const kept = useKept().some((k) => k.name === item.name);
  return (
    <div className="mt-5 flex items-center gap-4">
      <StarButton item={item} boxed>
        즐겨찾기
      </StarButton>
      <p className="text-muted">
        {kept ? (
          <Link href="/" className="py-2 text-accent underline underline-offset-4">
            첫 화면 검색창 아래에 넣었습니다
          </Link>
        ) : (
          "첫 화면 검색창 아래에 모아 두고, 매주 월요일 달라진 점을 보여드립니다."
        )}
      </p>
    </div>
  );
}

/** Leads from any other page to the favorites on the first one. */
export function KeptLink() {
  const kept = useKept().length;
  const home = usePathname() === "/";
  if (kept === 0 || home) return null;
  return (
    <Link href="/" className="py-2 underline-offset-4 hover:text-accent hover:underline">
      내 즐겨찾기 {kept}
    </Link>
  );
}

"use client";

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
  className = "",
  children,
}: {
  item: Kept;
  className?: string;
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
      className={`flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl ${className}`}
    >
      <Star on={kept} />
      {children}
    </button>
  );
}

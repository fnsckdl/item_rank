"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MiniChair } from "./chair";
import { useKept } from "./kept-store";

/** The way back to the first screen and its favorites. That screen itself needs neither. */
export function TopBar({ name }: { name: string }) {
  const kept = useKept().length;
  if (usePathname() === "/") return null;
  return (
    <header className="bg-sky">
      <div className="page-width flex min-h-12 items-center justify-between gap-4 text-[0.9375rem] font-bold lg:min-h-16 lg:pt-1 lg:text-base">
        <Link href="/" className="flex min-h-11 items-center gap-2">
          <MiniChair className="h-6 bg-free lg:h-9" />
          <span className="lg:sr-only">{name}</span>
          <span className="sr-only"> 첫 화면</span>
        </Link>
        {kept > 0 && (
          <Link href="/" className="shrink-0 py-2.5 underline-offset-4 hover:underline">
            내 즐겨찾기 {kept}
          </Link>
        )}
      </div>
    </header>
  );
}

import type { ReactNode } from "react";
import { SlowNotice } from "./slow-notice";

/** The end of the sky under the search box, and below it what there is to say instead of an answer. */
export function Message({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="h-6 bg-sky lg:h-9" />
      <div className="page-width space-y-6 pt-7">{children}</div>
    </>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl bg-soft px-5 py-4 font-medium">{children}</p>;
}

export function Skeleton({ label, rows }: { label: string; rows: number }) {
  return (
    <div role="status">
      <p className="mb-3 text-muted">{label}</p>
      <div aria-hidden className="space-y-2 motion-safe:animate-pulse">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="h-12 rounded-xl bg-soft" />
        ))}
      </div>
      <SlowNotice />
    </div>
  );
}

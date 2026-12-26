import type { ReactNode } from "react";

/** A list that opens with its first few items, so one block does not fill the whole page. */
export function MoreList({ items, first, unit = "개" }: { items: ReactNode[]; first: number; unit?: string }) {
  const rest = items.slice(first);
  return (
    <>
      <ul className="divide-y divide-line">{items.slice(0, first)}</ul>
      {rest.length > 0 && (
        <details className="group">
          <summary className="flex min-h-12 items-center justify-center rounded-xl bg-soft font-bold group-open:hidden hover:bg-soft-hover lg:inline-flex lg:px-6">
            {rest.length}
            {unit} 더 보기
          </summary>
          <ul className="divide-y divide-line border-t border-line">{rest}</ul>
        </details>
      )}
    </>
  );
}

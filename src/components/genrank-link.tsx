import type { ReactNode } from "react";
import { genrankPage } from "@/lib/links";

/** Leads to the GenRank page behind a brand, market or question; plain text without one. */
export function GenRankLink({
  to,
  slug,
  language,
  children,
}: {
  to: Parameters<typeof genrankPage>[0];
  slug: string | undefined;
  language?: Parameters<typeof genrankPage>[2];
  children: ReactNode;
}) {
  if (!slug) return children;
  return (
    <a
      href={genrankPage(to, slug, language)}
      target="_blank"
      rel="noopener"
      className="py-2 underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
    >
      {children}
      <span className="sr-only"> (GenRank 페이지, 새 창)</span>
    </a>
  );
}

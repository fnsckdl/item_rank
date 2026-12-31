import Link from "next/link";
import type { Category } from "@/lib/genrank";
import { getCategories } from "@/lib/genrank";
import { isMarket } from "@/lib/market";
import { errorMessage } from "@/lib/search";
import { Notice } from "./feedback";
import { GenRankLink } from "./genrank-link";

export const KINDS = [
  ["services", "서비스와 가게"],
  ["products", "물건"],
  ["software", "앱과 소프트웨어"],
];

const namesIn = ({ leaders }: Category) => leaders.slice(0, 3).map((l) => l.name).join(", ");

/** For who has no idea yet: what is being done in every field, and by whom. One stored call. */
export async function Browse({ pages = false }: { /** Leads to the page of a market, not straight to its gaps. */ pages?: boolean }) {
  let index: Category[];
  try {
    index = (await getCategories("ko")).categories;
  } catch (error) {
    console.error("Browsing failed:", error);
    return <Notice>{errorMessage(error)}</Notice>;
  }
  const under = (key: string) => index.filter((c) => c.parent_key === key && c.brands > 0 && isMarket(c));
  return (
    <section aria-labelledby="browse">
      <h2 id="browse" className="text-2xl font-black tracking-tight lg:text-4xl">
        지금 어떤 사업을 하고 있을까
      </h2>
      <p className="mt-2 text-pretty text-muted lg:text-lg">
        한국에서 AI가 분야마다 가장 많이 추천하는 브랜드입니다. 분야를 열고 하나를 고르면 {pages ? "북미, 일본과 견줘 봅니다" : "빈자리를 찾아봅니다"}.
      </p>
      <div className="mt-5 divide-y divide-line">
        {KINDS.map(([kind, name], at) => (
          <details key={kind} open={at === 0}>
            <summary className="py-3.5 text-xl font-extrabold">{name}</summary>
            <div className="grid gap-x-10 pb-6 lg:grid-cols-2">
              {under(kind).map((field) => {
                const markets = under(field.key);
                return (
                  <details key={field.key} className="py-2">
                    <summary className="flex flex-wrap items-center py-1">
                      <strong className="text-lg">{field.name_ko}</strong>
                      <span className="order-last w-full text-[0.9375rem] text-muted">{namesIn(field)}</span>
                    </summary>
                    <ul className="mt-1 mb-3 space-y-2 border-l-2 border-line pl-4">
                      {(markets.length > 0 ? markets : [field]).map((c) => (
                        <li key={c.key}>
                          <Link
                            href={pages ? `/market/${c.key}` : { pathname: "/item", query: { q: c.name_ko, c: c.key } }}
                            prefetch={false}
                            rel={pages ? undefined : "nofollow"}
                            className="inline-block py-1.5 font-bold underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
                          >
                            {c.name_ko}
                          </Link>
                          <p className="text-[0.9375rem] text-muted">
                            {c.leaders.slice(0, 3).map((l, i) => (
                              <span key={l.id}>
                                {i > 0 && ", "}
                                <GenRankLink to="brand" slug={l.slug}>
                                  {l.name}
                                </GenRankLink>
                              </span>
                            ))}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </details>
                );
              })}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

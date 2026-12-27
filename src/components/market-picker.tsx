import Link from "next/link";
import type { Category } from "@/lib/genrank";

/** What people start a business with, the likeliest kinds first. */
const KINDS = [
  ["products", "물건"],
  ["services", "서비스와 가게"],
  ["places", "장소"],
  ["software", "앱과 소프트웨어"],
];

/** When no market could be told from the words, the visitor knows it best. */
export function MarketPicker({ index, query }: { index: Category[]; query: Record<string, string> }) {
  const under = (key: string) => index.filter((c) => c.parent_key === key && c.brands > 0);
  return (
    <section aria-labelledby="pick">
      <h2 id="pick" className="text-xl font-extrabold lg:text-2xl">
        어느 시장에 가까운가요
      </h2>
      <div className="mt-2 divide-y divide-line">
        {KINDS.map(([kind, name]) => (
          <details key={kind}>
            <summary className="py-3.5 text-lg font-bold">{name}</summary>
            <dl className="space-y-3 pb-5">
              {under(kind).map((group) => (
                <div key={group.key}>
                  <dt className="text-sm text-muted">{group.name_ko}</dt>
                  <dd className="flex flex-wrap gap-x-5">
                    {(under(group.key).length > 0 ? under(group.key) : [group]).map((c) => (
                      <Link
                        key={c.key}
                        href={{ pathname: "/item", query: { ...query, c: c.key } }}
                        prefetch={false}
                        rel="nofollow"
                        className="py-2.5 font-medium underline decoration-line-strong underline-offset-4 hover:decoration-foreground"
                      >
                        {c.name_ko}
                      </Link>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </section>
  );
}

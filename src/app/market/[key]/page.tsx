import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Chair } from "@/components/chair";
import { Brands } from "@/components/change-text";
import { Message, Notice, Skeleton } from "@/components/feedback";
import { GenRankLink } from "@/components/genrank-link";
import { IdeaForm } from "@/components/idea-form";
import { marketPage } from "@/lib/markets";
import { brandPath } from "@/lib/pages";
import { PLACES } from "@/lib/places";
import { errorMessage } from "@/lib/search";
import { SITE_NAME } from "@/lib/site";

type Props = PageProps<"/market/[key]">;

const LINK = "underline decoration-line-strong underline-offset-4 hover:decoration-foreground";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  const page = await marketPage(key).catch(() => null);
  if (!page) return {};
  const { market, places } = page;
  const title = `${market.name_ko} 창업, 한국과 해외 브랜드 비교`;
  const leaders = places
    .filter((p) => p.leaders.length > 0)
    .map((p) => `${PLACES[p.place]} ${p.leaders[0].name}`)
    .join(", ");
  const description = `${market.name_ko} 시장에서 AI가 가장 많이 추천하는 브랜드: ${leaders}. 한국, 북미, 일본을 견줘 빈자리를 찾아보세요.`;
  const url = `/market/${market.key}`;
  const image = { url: `/og?${new URLSearchParams({ q: market.name_ko })}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "ko_KR", siteName: SITE_NAME, url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function Market({ params }: Props) {
  const { key } = await params;
  let page;
  try {
    page = await marketPage(key);
  } catch (error) {
    console.error("A market could not be read:", error);
    return <Notice>{errorMessage(error)}</Notice>;
  }
  if (!page) notFound();
  const { market, places, everywhere, parent, near } = page;
  const inKorea = places[0].brands > 0;
  return (
    <>
      <div>
        {parent && (
          <p className="text-muted">
            <Link href={`/market/${parent.key}`} prefetch={false} className={`py-2 ${LINK}`}>
              {parent.name_ko}
            </Link>
          </p>
        )}
        <h2 className="text-[1.75rem] leading-[1.25] font-black tracking-tight text-balance lg:text-[2.75rem]">
          {inKorea
            ? `${market.name_ko}, 나라마다 앞서는 브랜드`
            : `${market.name_ko}, 해외에는 있고 한국 자료는 비어 있습니다`}
        </h2>
        <p className="mt-2 text-pretty text-muted lg:text-lg">
          AI가 {market.name_ko} 질문에 가장 많이 추천한 브랜드입니다.
          {!inKorea && " GenRank가 한국에서는 아직 묻지 않은 시장이라, 가게가 하나도 없다는 뜻은 아닙니다."}
        </p>
      </div>
      <ul className="grid gap-x-10 divide-y divide-line sm:grid-cols-3 sm:divide-y-0">
        {places.map(({ place, brands, leaders }) => (
          <li key={place} className="grid grid-cols-[4.5rem_1fr] gap-x-4 py-4 sm:block">
            <Chair seating={brands > 0 ? "taken" : "unknown"} className="w-18 lg:w-28" />
            <div className="sm:mt-3">
              <h3 className="text-xl font-extrabold lg:text-2xl">{PLACES[place]}</h3>
              {brands > 0 ? (
                <>
                  <p className="text-muted">
                    <GenRankLink to="market" slug={market.key} language={place}>
                      GenRank 순위
                    </GenRankLink>
                    에 나온 브랜드 {brands}곳
                  </p>
                  <ol lang={place} className="mt-1.5 list-inside list-decimal space-y-1 text-lg font-bold">
                    {leaders.map((l) => (
                      <li key={l.id}>
                        <Brands list={[l]} language={place} />
                        {place === "ko" && (
                          <span className="ml-2 text-sm font-normal text-muted">
                            <Link href={brandPath(l.slug)} prefetch={false} className={LINK}>
                              분석
                            </Link>
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                </>
              ) : (
                <p className="text-muted">아직 자료가 없습니다</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {places.every((p) => p.leaders.length > 0) && (
        <p className="text-lg text-pretty lg:text-xl">
          {everywhere.length > 0 ? (
            <>
              세 곳 모두에서 3위 안에 든 브랜드: <Brands list={everywhere} />
            </>
          ) : (
            "세 곳 모두에서 3위 안에 든 브랜드는 없습니다. 나라마다 앞서는 브랜드가 다른 시장입니다."
          )}
        </p>
      )}
      {inKorea && (
        <p>
          <Link
            href={{ pathname: "/item", query: { q: market.name_ko, c: market.key } }}
            prefetch={false}
            rel="nofollow"
            className="inline-flex min-h-12 items-center rounded-xl bg-button px-5 font-bold text-on-button hover:bg-button-hover"
          >
            이 시장에서 빈자리 찾기
          </Link>
        </p>
      )}
      {near.length > 0 && (
        <section aria-labelledby="near" className="pt-6">
          <h2 id="near" className="text-xl font-extrabold lg:text-[1.75rem]">
            {parent ? `${parent.name_ko}의 다른 시장` : "다른 시장"}
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-5">
            {near.map((c) => (
              <li key={c.key}>
                <Link href={`/market/${c.key}`} prefetch={false} className={`inline-block py-2 ${LINK}`}>
                  {c.name_ko}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p>
        <Link href="/market" className={`py-2 font-bold ${LINK}`}>
          분야별 시장 모두 보기
        </Link>
      </p>
    </>
  );
}

export default function MarketPage(props: Props) {
  return (
    <main className="flex-1 pb-14">
      <div className="bg-sky">
        <div className="page-width pt-1 lg:pt-2">
          <IdeaForm compact />
        </div>
      </div>
      <Message>
        <Suspense fallback={<Skeleton label="시장을 불러오는 중입니다" rows={4} />}>
          <Market {...props} />
        </Suspense>
      </Message>
    </main>
  );
}

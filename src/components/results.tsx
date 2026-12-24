import Link from "next/link";
import { Suspense } from "react";
import { getRankings, type CategoryRef, type Entity } from "@/lib/genrank";
import { errorMessage, searchIdea } from "@/lib/search";

export function Notice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-lg border border-line bg-surface px-4 py-3">{children}</p>;
}

export function Skeleton({ label, rows }: { label: string; rows: number }) {
  return (
    <div role="status">
      <p className="mb-3 text-muted">{label}</p>
      <div aria-hidden className="space-y-2 motion-safe:animate-pulse">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="h-12 rounded-lg bg-line" />
        ))}
      </div>
    </div>
  );
}

function siteUrl(website: string | null): URL | null {
  if (!website) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(website) ? website : `https://${website}`);
    return /^https?:$/.test(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

function SimilarItem({ entity }: { entity: Entity }) {
  const site = siteUrl(entity.website);
  return (
    <li className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <h3 className="text-lg font-semibold break-words">{entity.name}</h3>
        {entity.categories.length > 0 && (
          <p className="text-muted">
            {entity.categories.slice(0, 3).map((c) => c.name_ko).join(", ")}
          </p>
        )}
        {site && (
          <a
            href={site.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent break-all underline underline-offset-4"
          >
            {site.hostname.replace(/^www\./, "")}
          </a>
        )}
      </div>
      <p className="shrink-0 text-sm text-muted tabular-nums">
        {entity.match?.kind === "semantic"
          ? `유사도 ${Math.round(entity.match.score * 100)}`
          : entity.match?.kind === "exact"
            ? "이름 일치"
            : "이름이 비슷함"}
      </p>
    </li>
  );
}

function Movement({ rank, previous }: { rank: number; previous: number | null }) {
  if (previous === null) return <span className="text-muted">이전 순위 없음</span>;
  if (previous === rank) return <span className="text-muted">변동 없음</span>;
  const up = previous > rank;
  return (
    <span className={up ? "text-accent" : "text-muted"}>
      {Math.abs(previous - rank)}계단 {up ? "상승" : "하락"}
    </span>
  );
}

async function Rankings({ category, similarIds }: { category: CategoryRef; similarIds: string[] }) {
  let data;
  try {
    data = await getRankings("ko", category.key, 10);
  } catch (error) {
    console.error("GenRank rankings failed:", error);
    return <Notice>{errorMessage(error)}</Notice>;
  }
  if (data.rankings.length === 0) return <Notice>이 분야는 아직 집계된 순위가 없습니다.</Notice>;

  return (
    <>
      <p className="text-muted">
        {category.name_ko} 분야 브랜드 {data.total.toLocaleString("ko-KR")}개 중 상위{" "}
        {data.rankings.length}개, {data.week_start} 주간 기준
      </p>
      <ol className="mt-2 divide-y divide-line">
        {data.rankings.map((r) => (
          <li key={r.id} className="flex items-baseline gap-4 py-3">
            <span className="w-7 shrink-0 text-right text-lg font-bold tabular-nums">{r.rank}</span>
            <span className="min-w-0 flex-1 break-words">
              {r.name}
              {similarIds.includes(r.id) && (
                <span className="ml-2 text-sm font-semibold text-accent">내 아이템과 유사</span>
              )}
            </span>
            <span className="shrink-0 text-sm tabular-nums">
              <Movement rank={r.rank} previous={r.previous_rank} />
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export async function Results({ idea, categoryKey }: { idea: string; categoryKey?: string }) {
  let result;
  try {
    result = await searchIdea(idea);
  } catch (error) {
    return <Notice>{errorMessage(error)}</Notice>;
  }
  const { entities, categories, incomplete } = result;
  const selected = categories.find((c) => c.key === categoryKey) ?? categories[0];

  return (
    <div className="space-y-12">
      {incomplete && <Notice>일부 데이터를 불러오지 못해 결과가 빠졌을 수 있습니다.</Notice>}

      <section aria-labelledby="similar">
        <h2 id="similar" className="text-2xl font-bold">
          {entities.length > 0
            ? `비슷한 서비스 ${entities.length}개를 찾았습니다`
            : "바로 겹치는 서비스는 찾지 못했습니다"}
        </h2>
        {entities.length > 0 ? (
          <ul className="mt-2 divide-y divide-line">
            {entities.map((e) => (
              <SimilarItem key={e.id} entity={e} />
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted">
            GenRank에 없는 서비스일 수도 있습니다. &lsquo;무엇을 하는 앱&rsquo;처럼 풀어 쓰면 더 잘
            찾습니다.
          </p>
        )}
      </section>

      {selected && (
        <section aria-labelledby="rivals">
          <h2 id="rivals" className="text-2xl font-bold">
            이 분야에서 AI가 추천하는 브랜드
          </h2>
          <nav aria-label="관련 분야" className="mt-4 mb-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <Link
                key={c.key}
                href={{ pathname: "/", query: { q: idea, c: c.key } }}
                scroll={false}
                prefetch={false}
                aria-current={c.key === selected.key ? "true" : undefined}
                className="rounded-lg border border-line-strong px-3 py-2 hover:border-accent aria-[current]:border-accent aria-[current]:bg-accent aria-[current]:text-on-accent"
              >
                {c.name_ko}
              </Link>
            ))}
          </nav>
          <Suspense
            key={selected.key}
            fallback={<Skeleton label="순위를 불러오는 중입니다" rows={5} />}
          >
            <Rankings category={selected} similarIds={entities.map((e) => e.id)} />
          </Suspense>
        </section>
      )}
    </div>
  );
}

import type { AbroadLanguage } from "@/lib/abroad";
import type { CategoryRef } from "@/lib/genrank";
import type { Understanding } from "@/lib/idea";
import { measuredIn } from "@/lib/links";
import type { ScoredBrand } from "@/lib/score";
import { errorMessage, weighAbroad } from "@/lib/search";
import { Notice } from "./feedback";
import { GenRankLink } from "./genrank-link";

const PLACES = {
  en: { name: "북미", original: "영어" },
  ja: { name: "일본", original: "일본어" },
};

function verdictOf(place: string, verdict: "exists" | "similar" | "none", unknown: boolean) {
  if (unknown) return `${place}: 같은 게 있는지는 확인하지 못했습니다`;
  if (verdict === "exists") return `${place}에는 이미 있습니다`;
  if (verdict === "similar") return `${place}에는 똑같은 건 없지만, 유사한 건 있습니다`;
  return `${place}에는 똑같은 건 없습니다`;
}

function Brand({ brand, language, rated }: { brand: ScoredBrand; language: AbroadLanguage; rated: boolean }) {
  return (
    <li className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <h4 lang={language} className="min-w-0 text-lg font-semibold break-words">
          <GenRankLink to="brand" slug={brand.slug} language={language}>
            {brand.name}
          </GenRankLink>
        </h4>
        {rated && (
          <span className="shrink-0 font-semibold text-accent tabular-nums">일치도 {brand.fit}%</span>
        )}
      </div>
      {brand.quote && (
        <p lang={language} className="text-muted">
          {brand.quote.text}
        </p>
      )}
    </li>
  );
}

export async function Abroad({
  idea,
  understanding,
  category,
  language,
}: {
  idea: string;
  understanding: Understanding;
  category: CategoryRef;
  language: AbroadLanguage;
}) {
  const { name, original } = PLACES[language];
  let found;
  try {
    found = await weighAbroad(idea, understanding, category, language);
  } catch (error) {
    console.error(`GenRank search abroad failed (${language}):`, error);
    return (
      <Notice>
        {name}: {errorMessage(error)}
      </Notice>
    );
  }
  if (!found) {
    return (
      <Notice>
        {name}: GenRank에 {category.name_ko} 분야의 {name} 데이터가 없습니다.
      </Notice>
    );
  }
  const { verdict, close, rivals, unknown, week } = found;
  const rated = close.length > 0;
  const brands = (rated ? close : rivals).slice(0, 5);
  return (
    <div>
      <h3 className="text-xl font-bold">{verdictOf(name, verdict, unknown.length > 0)}</h3>
      {unknown.length > 0 && (
        <p className="mt-1">
          &lsquo;{unknown.join(", ")}&rsquo;의 {original} 단어를 몰라 빼고 찾았습니다.
        </p>
      )}
      {!rated && brands.length > 0 && (
        <p className="mt-1">대신 유사한 {category.name_ko} 브랜드를 소개합니다.</p>
      )}
      <ul className="mt-2 divide-y divide-line">
        {brands.map((b) => (
          <Brand key={b.id} brand={b} language={language} rated={rated} />
        ))}
      </ul>
      <p className="mt-2 text-sm text-muted">
        설명은 {original} AI 답변 원문입니다. 근거:{" "}
        <GenRankLink to="market" slug={category.key} language={language}>
          GenRank {name} {category.name_ko} 순위
        </GenRankLink>
        , {measuredIn(week, language)}
      </p>
    </div>
  );
}

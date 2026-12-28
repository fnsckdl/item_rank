import type { Shop } from "@/lib/shops";
import { PLACES } from "./place";

/** Links to look for the thing on sale, for what GenRank does not list. */
export function Shops({ shops }: { shops: Shop[] }) {
  if (shops.length === 0) return null;
  return (
    <div className="mt-6">
      <h3 className="font-bold lg:text-xl">쇼핑몰에서 직접 확인하기</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {shops.map(({ place, name, words, url }) => (
          <li key={place}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex min-h-12 flex-wrap items-center gap-x-2 rounded-xl bg-soft px-4 py-2 hover:bg-soft-hover"
            >
              <span className="text-muted">{PLACES[place]}</span>
              <strong lang={place}>{name}</strong>
              <span lang={place}>{words}</span>
              <span className="sr-only">(새 창)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

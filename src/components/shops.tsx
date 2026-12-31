import type { Shop } from "@/lib/shops";
import { PLACES } from "@/lib/places";

/** Right below "not found": where to look with one's own eyes for what GenRank does not list. */
export function Shops({ shops }: { shops: Shop[] }) {
  if (shops.length === 0) return null;
  return (
    <div className="mt-7">
      <h3 className="font-bold lg:text-xl">찾지 못했어도 팔리고 있을 수 있습니다. 직접 확인해 보세요</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {shops.map(({ place, name, words, url }) => (
          <li key={name}>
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

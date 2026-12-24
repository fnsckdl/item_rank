"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { measuredIn } from "@/lib/links";
import { GenRankLink } from "./genrank-link";

/** An idea the visitor keeps, with what the market looked like that week. */
export interface Candidate {
  name: string;
  leader: string;
  /** Missing from ideas kept before links were added. */
  leaderSlug?: string;
  /** Percent of AI answers naming the leader. */
  share: number;
  week: string;
}

const KEY = "idea-gap:candidates";
const LIMIT = 20;
const EMPTY = "[]";
const listeners = new Set<() => void>();
let unsaved: string | null = null; // stands in when the browser blocks storage

function snapshot(): string {
  try {
    return unsaved ?? localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return unsaved ?? EMPTY;
  }
}

function parse(raw: string): Candidate[] {
  try {
    const list: unknown = JSON.parse(raw);
    return Array.isArray(list)
      ? list.filter((c): c is Candidate => typeof c?.name === "string" && typeof c?.share === "number")
      : [];
  } catch {
    return [];
  }
}

function save(list: Candidate[]) {
  const raw = JSON.stringify(list.slice(0, LIMIT));
  try {
    localStorage.setItem(KEY, raw);
    unsaved = null;
  } catch {
    unsaved = raw;
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

function useCandidates(): Candidate[] {
  return parse(useSyncExternalStore(subscribe, snapshot, () => EMPTY));
}

export function KeepButton({ candidate }: { candidate: Candidate }) {
  const list = useCandidates();
  const kept = list.some((c) => c.name === candidate.name);
  return (
    <button
      type="button"
      aria-pressed={kept}
      aria-label={`${candidate.name} ${kept ? "후보에서 빼기" : "후보에 담기"}`}
      onClick={() =>
        save(kept ? list.filter((c) => c.name !== candidate.name) : [candidate, ...list])
      }
      className="min-h-11 rounded-lg border border-line-strong px-3 py-2 hover:border-accent aria-pressed:border-accent aria-pressed:text-accent"
    >
      {kept ? "담음" : "후보에 담기"}
    </button>
  );
}

export function Candidates() {
  const list = useCandidates();
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="candidates" className="mt-14 border-t border-line pt-8">
      <h2 id="candidates" className="text-2xl font-bold">
        담아둔 후보
      </h2>
      <p className="mt-2 text-muted">
        이 브라우저에만 저장됩니다. 1위 비율이 낮을수록 AI 추천을 독차지한 브랜드가 없습니다.
      </p>
      <ul className="mt-2 divide-y divide-line">
        {[...list]
          .sort((a, b) => a.share - b.share)
          .map((c) => (
            <li key={c.name} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <Link
                  href={{ pathname: "/", query: { q: c.name } }}
                  prefetch={false}
                  className="text-lg font-semibold break-words text-accent underline-offset-4 hover:underline"
                >
                  {c.name}
                </Link>
                <p className="text-sm text-muted">
                  1위 <GenRankLink to="brand" slug={c.leaderSlug}>{c.leader}</GenRankLink> {c.share}% (
                  {measuredIn(c.week)})
                </p>
              </div>
              <button
                type="button"
                aria-label={`${c.name} 후보에서 빼기`}
                onClick={() => save(list.filter((x) => x.name !== c.name))}
                className="min-h-11 shrink-0 px-3 text-muted hover:text-foreground"
              >
                빼기
              </button>
            </li>
          ))}
      </ul>
    </section>
  );
}

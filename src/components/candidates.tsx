"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { measuredIn } from "@/lib/links";
import { GenRankLink } from "./genrank-link";
import { Mark } from "./mark";

/** An idea the visitor keeps, with what the market looked like that week. */
export interface Candidate {
  name: string;
  leader?: string;
  leaderSlug?: string;
  /** Percent of AI answers naming the leader. */
  share?: number;
  week?: string;
  /** Where people ask for it, when no Korean question does. */
  place?: string;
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
      ? list.filter((c): c is Candidate => typeof c?.name === "string")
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

/** Read again on every click, so two quick ones both count. */
const without = (name: string) => parse(snapshot()).filter((c) => c.name !== name);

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
  const kept = useCandidates().some((c) => c.name === candidate.name);
  return (
    <button
      type="button"
      aria-pressed={kept}
      aria-label={`${candidate.name} ${kept ? "후보에서 빼기" : "후보에 담기"}`}
      onClick={() => save([...(kept ? [] : [candidate]), ...without(candidate.name)])}
      className="min-h-11 min-w-16 cursor-pointer rounded-sm border border-line-strong px-3 hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:text-accent"
    >
      {kept ? "담음" : "담기"}
    </button>
  );
}

/** Leads from any page to the list on the first one. */
export function KeptLink() {
  const kept = useCandidates().length;
  if (kept === 0) return null;
  return (
    <Link href="/#candidates" className="py-2 underline-offset-4 hover:text-accent hover:underline">
      담아둔 후보 {kept}
    </Link>
  );
}

/** What the mark shows for a kept idea: how far one brand owned its market. */
const shareOf = ({ share }: Candidate) => (typeof share === "number" ? share / 100 : null);

export function Candidates() {
  const list = useCandidates();
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="candidates" className="mt-12 border-t border-line-strong pt-6">
      <h2 id="candidates" className="scroll-mt-6 text-xl font-bold">
        담아둔 후보
      </h2>
      <ul className="mt-1 divide-y divide-line">
        {[...list]
          .sort((a, b) => (shareOf(a) ?? 1) - (shareOf(b) ?? 1))
          .map((c) => (
            <li key={c.name} className="flex items-center gap-4 py-3">
              <Mark fill={shareOf(c)} open={(shareOf(c) ?? 1) < 0.35} className="size-8" />
              <div className="min-w-0 flex-1">
                <Link
                  href={{ pathname: "/item", query: { q: c.name } }}
                  prefetch={false}
                  className="text-lg font-semibold break-words underline-offset-4 hover:text-accent hover:underline"
                >
                  {c.name}
                </Link>
                <p className="text-sm text-muted">
                  {c.leader && c.week ? (
                    <>
                      1위 <GenRankLink to="brand" slug={c.leaderSlug}>{c.leader}</GenRankLink>, AI 답변의{" "}
                      {c.share}%, {measuredIn(c.week)}
                    </>
                  ) : (
                    c.place && `${c.place} 질문에서 찾은 방향`
                  )}
                </p>
              </div>
              <button
                type="button"
                aria-label={`${c.name} 후보에서 빼기`}
                onClick={() => save(without(c.name))}
                className="min-h-11 shrink-0 cursor-pointer px-2 text-muted hover:text-foreground"
              >
                빼기
              </button>
            </li>
          ))}
      </ul>
      <p className="mt-2 text-sm text-muted">이 브라우저에만 저장됩니다.</p>
    </section>
  );
}

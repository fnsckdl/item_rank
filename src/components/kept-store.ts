import { useSyncExternalStore } from "react";
import type { Weekly } from "@/lib/weekly";

/** A favorite: an idea the visitor keeps, to open again and to see what changes for it. */
export interface Kept {
  name: string;
  /** The market the visitor picked, when it is not the one found first. */
  market?: string;
  /** Where people ask for it, when no Korean question does. */
  place?: string;
}

export const KEY = "idea-gap:candidates";
const LIMIT = 20;
const EMPTY = "[]";

function broadcast() {
  const listeners = new Set<() => void>();
  return {
    tell: () => listeners.forEach((notify) => notify()),
    listen(notify: () => void) {
      listeners.add(notify);
      return () => void listeners.delete(notify);
    },
  };
}

const list = broadcast();
let unsaved: string | null = null; // stands in when the browser blocks storage

function snapshot(): string {
  try {
    return unsaved ?? localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return unsaved ?? EMPTY;
  }
}

function parse(raw: string): Kept[] {
  try {
    const kept: unknown = JSON.parse(raw);
    return Array.isArray(kept) ? kept.filter((k): k is Kept => typeof k?.name === "string") : [];
  } catch {
    return [];
  }
}

function save(kept: Kept[]) {
  const raw = JSON.stringify(
    kept.slice(0, LIMIT).map(({ name, market, place }) => ({ name, market, place })),
  );
  try {
    localStorage.setItem(KEY, raw);
    unsaved = null;
  } catch {
    unsaved = raw;
  }
  list.tell();
}

/** Read again on every click, so two quick ones both count. */
const without = (name: string) => parse(snapshot()).filter((k) => k.name !== name);

export const keep = (item: Kept) => save([item, ...without(item.name)]);
export const drop = (name: string) => save(without(name));

function subscribe(notify: () => void) {
  const stop = list.listen(notify);
  window.addEventListener("storage", notify);
  return () => {
    stop();
    window.removeEventListener("storage", notify);
  };
}

export function useKept(): Kept[] {
  return parse(useSyncExternalStore(subscribe, snapshot, () => EMPTY));
}

export type Answer =
  | { state: "asking" }
  | { state: "told"; weekly: Weekly | null }
  | { state: "failed"; message: string };

const answered = broadcast();
const NONE: Readonly<Record<string, Answer | undefined>> = {};
let answers = NONE;
const queue: Kept[] = [];
let working = false;

export const keyOf = ({ name, market = "" }: Kept) => `${name}\n${market}`;

function answer(item: Kept, what?: Answer) {
  answers = { ...answers, [keyOf(item)]: what };
  answered.tell();
}

const FAILED = "이번 주 답변을 확인하지 못했습니다. 잠시 뒤에 다시 열어 주세요.";
const TRIES = 3;

async function compare({ name, market }: Kept, tries = TRIES): Promise<Answer> {
  const query = new URLSearchParams({ q: name, ...(market && { c: market }) });
  const res = await fetch(`/api/weekly?${query}`);
  const body = await res.json();
  if (res.ok) return { state: "told", weekly: body };
  if (!body.retryAfter || tries <= 1) return { state: "failed", message: body.error ?? FAILED };
  await new Promise((resolve) => setTimeout(resolve, (body.retryAfter + 1) * 1000));
  return compare({ name, market }, tries - 1);
}

/** One after the other: ideas of one market then find each other's answers already stored. */
async function work() {
  if (working) return;
  working = true;
  for (let item = queue.shift(); item; item = queue.shift()) {
    answer(item, await compare(item).catch((): Answer => ({ state: "failed", message: FAILED })));
  }
  working = false;
}

/**
 * Asks what changed for the ideas not answered yet. Returns what drops those still waiting:
 * a visitor who moves on to a search needs the minute's calls for that.
 */
export function ask(items: Kept[]) {
  const open = (state?: string) => !state || state === "failed";
  const fresh = items.filter((item) => open(answers[keyOf(item)]?.state));
  for (const item of fresh) answer(item, { state: "asking" });
  queue.push(...fresh);
  void work();
  return () => queue.splice(0).forEach((item) => answer(item));
}

export function useAnswers() {
  return useSyncExternalStore(answered.listen, () => answers, () => NONE);
}

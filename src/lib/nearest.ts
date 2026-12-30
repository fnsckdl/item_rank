import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SIZE, embed } from "./embed.ts";
import { APPS, GOODS, type Good } from "./goods.ts";

// For words nobody listed: the listed words of nearest meaning, and the markets those stand in.
// scripts/build-vectors.mjs writes the vectors of all listed words into one small file.

export const VECTORS = join(process.cwd(), "assets", "words.vec");

const LISTS = [GOODS, APPS];

/** Changes with the lists, so vectors of other words are never taken for these. */
export const listsId = () =>
  createHash("sha256").update(LISTS.map((l) => [...l.keys()].join("\n")).join("\n\n")).digest();

interface Listed {
  goods: Good[];
  mean: Float32Array;
  /** One row of SIZE for each word, of any length. */
  rows: Int8Array;
  lengths: Float32Array;
}

export interface Near {
  key: string;
  /** How much of the nearest words' say this market has, 0 to 1. */
  share: number;
}

/** The file: the id of the lists, then for each list the mean and the rows less that mean. */
export function pack(vectors: Float32Array[][]): Buffer {
  return Buffer.concat([
    listsId(),
    ...vectors.flatMap((list) => {
      const mean = new Float32Array(SIZE);
      for (const v of list) for (let i = 0; i < SIZE; i++) mean[i] += v[i] / list.length;
      const rows = new Int8Array(list.length * SIZE);
      list.forEach((v, r) => {
        const apart = v.map((x, i) => x - mean[i]);
        const most = apart.reduce((m, x) => Math.max(m, Math.abs(x)), 0);
        apart.forEach((x, i) => (rows[r * SIZE + i] = Math.round((x / most) * 127)));
      });
      return [Buffer.from(mean.buffer), Buffer.from(rows.buffer)];
    }),
  ]);
}

export function unpack(file: Buffer): Listed[] {
  const id = listsId();
  if (!file.subarray(0, id.length).equals(id)) throw new Error("words.vec is of other lists: run npm run vectors");
  let at = id.length;
  const take = (bytes: number) => Uint8Array.from(file.subarray(at, (at += bytes))).buffer;
  return LISTS.map((list) => {
    const mean = new Float32Array(take(SIZE * 4));
    const rows = new Int8Array(take(list.size * SIZE));
    const lengths = new Float32Array(list.size).map((_, r) => Math.hypot(...rows.subarray(r * SIZE, (r + 1) * SIZE)));
    return { goods: [...list.values()], mean, rows, lengths };
  });
}

const NEAREST = 8;

/** The nearest listed words vote for their markets, the nearer the louder. */
export function vote({ goods, mean, rows, lengths }: Listed, vector: Float32Array): { closest: number; markets: Near[] } {
  const apart = vector.map((x, i) => x - mean[i]);
  const length = Math.hypot(...apart);
  const near = goods
    .map((good, r) => {
      let dot = 0;
      for (let i = 0; i < SIZE; i++) dot += rows[r * SIZE + i] * apart[i];
      return { good, like: Math.max(0, dot / (lengths[r] * length)) };
    })
    .sort((a, b) => b.like - a.like)
    .slice(0, NEAREST);
  const said = new Map<string, number>();
  let all = 0;
  for (const { good, like } of near) {
    const loud = like ** 6;
    all += loud;
    for (const m of good.markets) said.set(m, (said.get(m) ?? 0) + loud / Math.sqrt(good.markets.length));
  }
  return {
    closest: near[0].like,
    markets: [...said].map(([key, loud]) => ({ key, share: loud / (all || 1) })).sort((a, b) => b.share - a.share),
  };
}

let listed: Promise<Listed[]> | null = null;

/** Null when the model or the vectors are missing: the search then goes on without them. */
export async function nearestMarkets(word: string, app: boolean): Promise<ReturnType<typeof vote> | null> {
  try {
    listed ??= readFile(VECTORS).then(unpack);
    const [lists, [vector]] = await Promise.all([listed, embed([word])]);
    return vote(lists[app ? 1 : 0], vector);
  } catch (error) {
    listed = null;
    console.error("Comparing by meaning failed:", error);
    return null;
  }
}

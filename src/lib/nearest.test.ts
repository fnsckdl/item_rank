import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { SIZE } from "./embed.ts";
import { APPS, GOODS } from "./goods.ts";
import { VECTORS, unpack, vote } from "./nearest.ts";

// The file is made by hand, so a changed word list has to be caught here. If this fails: npm run vectors
test("the vectors belong to the lists of today", async () => {
  const [goods, apps] = unpack(await readFile(VECTORS));
  assert.equal(goods.lengths.length, GOODS.size);
  assert.equal(apps.lengths.length, APPS.size);
  assert.ok(goods.lengths.every((l) => l > 0) && apps.lengths.every((l) => l > 0));
});

test("vectors of other lists are refused", async () => {
  const file = await readFile(VECTORS);
  file[0] ^= 1;
  assert.throws(() => unpack(file), /npm run vectors/);
});

test("a word is nearest to itself, and its market wins", async () => {
  const [goods] = unpack(await readFile(VECTORS));
  const at = [...GOODS.keys()].indexOf("선글라스");
  const itself = Float32Array.from(goods.rows.subarray(at * SIZE, (at + 1) * SIZE)).map((x, i) => x / 1000 + goods.mean[i]);
  const { closest, markets } = vote(goods, itself);
  assert.ok(closest > 0.99);
  assert.equal(markets[0].key, GOODS.get("선글라스")!.markets[0]);
});

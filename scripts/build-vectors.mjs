// Writes assets/words.vec, the vectors of every listed word. Run it after changing src/lib/words/.
import { fork } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { embed } from "../src/lib/embed.ts";
import { APPS, GOODS } from "../src/lib/goods.ts";
import { VECTORS, pack } from "../src/lib/nearest.ts";

if (process.send) {
  process.once("message", async (words) => {
    const done = [];
    // One at a time, as a search does: what else is in a batch changes a vector a little.
    for (const word of words) done.push((await embed([word]))[0]);
    process.send(done, () => process.disconnect());
  });
} else {
  const lists = [GOODS, APPS].map((list) => [...list.keys()]);
  const words = [...new Set(lists.flat())];
  const helpers = Math.min(4, Math.max(1, availableParallelism() - 2));
  const of = new Map();
  await Promise.all(
    Array.from({ length: helpers }, (_, h) => {
      const mine = words.filter((_, i) => i % helpers === h);
      return new Promise((resolve, reject) => {
        const helper = fork(import.meta.filename, { serialization: "advanced" });
        helper.once("message", (done) => {
          done.forEach((vector, i) => of.set(mine[i], vector));
          resolve();
        });
        helper.once("error", reject);
        helper.once("exit", (code) => code && reject(new Error(`A helper stopped with ${code}`)));
        helper.send(mine);
      });
    }),
  );
  const file = pack(lists.map((list) => list.map((w) => of.get(w))));
  await writeFile(VECTORS, file);
  console.log(`${lists.map((l) => l.length).join(" + ")} words, ${(file.length / 1e6).toFixed(1)} MB`);
}

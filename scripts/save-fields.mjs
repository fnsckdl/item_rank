// Writes src/lib/fields.json, the bundled snapshot of 3 recommended directions per interest field:
//   npm run fields
// It takes about 83 quota units across all 8 fields. Run it before a deployment when a new week is out.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";

const LIB = new URL("../src/lib/", import.meta.url);
const memory = new Map();
globalThis.__remember = (load, key) => () => {
  const name = JSON.stringify(key);
  if (!memory.has(name)) memory.set(name, load());
  return memory.get(name);
};
const source = (text) => ({ url: `data:text/javascript,${encodeURIComponent(text)}`, shortCircuit: true });
registerHooks({
  resolve(name, context, next) {
    if (name === "server-only") return source("");
    if (name === "next/cache") return source("export const unstable_cache = (load, key) => globalThis.__remember(load, key);");
    if (/^\.\.?\//.test(name) && !/\.\w+$/.test(name) && context.parentURL?.startsWith(LIB.href)) {
      return next(`${name}.ts`, context);
    }
    return next(name, context);
  },
});

// The key allows 30 units a minute; each slug in /questions/results counts as 1 unit.
const PER_MINUTE = 24;
const call = globalThis.fetch;
const sent = [];
let line = Promise.resolve();

function costOf(url) {
  const u = new URL(String(url));
  const slugs = u.searchParams.get("slugs");
  return slugs ? slugs.split(",").filter(Boolean).length : 1;
}

globalThis.fetch = (url, options) => {
  const cost = costOf(url);
  line = line.then(async () => {
    while (true) {
      const cutoff = Date.now() - 62_000;
      while (sent.length > 0 && sent[0] < cutoff) sent.shift();
      if (sent.length + cost <= PER_MINUTE || sent.length === 0) break;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
    const now = Date.now();
    for (let i = 0; i < cost; i++) sent.push(now);
  });
  return line.then(() => call(url, { ...options, signal: AbortSignal.timeout(30_000) }));
};

const { lookField } = await import(new URL("fields.ts", LIB).href);
const { INTEREST_FIELDS } = await import(new URL("field.ts", LIB).href);

const OUT = new URL("fields.json", LIB);
const only = new Set(process.argv.slice(2));
const existing = existsSync(OUT)
  ? new Map((JSON.parse(readFileSync(OUT, "utf8")).fields ?? []).map((f) => [f.id, f]))
  : new Map();

const fields = [];
for (const field of INTEREST_FIELDS) {
  if (only.size > 0 && !only.has(field.id)) {
    const kept = existing.get(field.id);
    if (kept) fields.push(kept);
    continue;
  }
  const pick = await lookField(field);
  if (!pick) {
    console.warn(`Skipped ${field.id}: no open directions found`);
    const kept = existing.get(field.id);
    if (kept) fields.push(kept);
    continue;
  }
  fields.push(pick);
  console.log(
    field.name,
    "->",
    pick.directions.map((d) => `${d.title} (${d.lead.share}%)`).join(" | "),
  );
}
writeFileSync(OUT, `${JSON.stringify({ fields }, null, 1)}\n`);
console.log(`Saved ${fields.length} fields to src/lib/fields.json`);

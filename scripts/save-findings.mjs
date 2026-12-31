// Writes src/lib/findings.json, what the first screen shows until it has read this week's answers:
//   npm run findings
// It takes about 50 calls. Run it before a deployment when a new week is out.
import { writeFileSync } from "node:fs";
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

// The key allows 30 calls a minute, some of which visitors need.
const PER_MINUTE = 22;
const call = globalThis.fetch;
const sent = [];
let line = Promise.resolve();
globalThis.fetch = (url, options) => {
  line = line.then(async () => {
    while (sent.length >= PER_MINUTE && Date.now() - sent.at(-PER_MINUTE) < 61_000) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
    sent.push(Date.now());
  });
  // The time limit of the app would run out while waiting here.
  return line.then(() => call(url, { ...options, signal: AbortSignal.timeout(30_000) }));
};

const { lookOnlyAbroad, lookUp } = await import(new URL("findings.ts", LIB).href);
const { SHOWN } = await import(new URL("finding.ts", LIB).href);
const findings = [];
for (const idea of SHOWN) {
  const finding = await lookUp(idea);
  if (!finding) throw new Error(`${idea}: no market found`);
  findings.push(finding);
  console.log(idea, Object.values(finding.places).map((p) => p?.verdict ?? "unknown").join(", "));
}
writeFileSync(
  new URL("findings.json", LIB),
  `${JSON.stringify({ findings, onlyAbroad: await lookOnlyAbroad() }, null, 1)}\n`,
);

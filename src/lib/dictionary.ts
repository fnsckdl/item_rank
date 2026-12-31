import { readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import type { AbroadLanguage, Terms } from "./phrases";

export const DICTIONARY_FILE = join(process.cwd(), "assets", "dict.tsv.gz");

let cache: Map<string, Terms> | null = null;

function load(): Map<string, Terms> {
  if (cache) return cache;
  const map = new Map<string, Terms>();
  try {
    const text = gunzipSync(readFileSync(DICTIONARY_FILE)).toString("utf8");
    for (const line of text.split(/\r?\n/)) {
      if (!line) continue;
      const [word, enRaw, jaRaw] = line.split("\t");
      if (!word) continue;
      const en = enRaw ? enRaw.split("|").filter(Boolean) : [];
      const ja = jaRaw ? jaRaw.split("|").filter(Boolean) : [];
      if (en.length > 0 || ja.length > 0) map.set(word, { en, ja });
    }
  } catch {
    // Missing dictionary file simply disables fallback lookups.
  }
  cache = map;
  return map;
}

/** Secondary dictionary (Wiktionary + Wikidata) used only when our curated lists do not have the word. */
export function lookupDictionary(word: string, language: AbroadLanguage): string[] | null {
  const terms = load().get(word)?.[language];
  return terms && terms.length > 0 ? terms : null;
}

export function dictionarySize(): number {
  return load().size;
}

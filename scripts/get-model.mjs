// Fetches the model that compares words by meaning (multilingual-e5-small, MIT). At 118 MB it is
// too large for the repository, so every machine that builds or runs the app gets it once.
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";

const FROM = "https://huggingface.co/Xenova/multilingual-e5-small/resolve/761b726dd34fb83930e26aab4e9ac3899aa1fa78";
const TO = new URL("../models/e5-small/", import.meta.url);
const FILES = [
  ["onnx/model_quantized.onnx", "model.onnx", "f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193"],
  ["tokenizer.json", "tokenizer.json", "0b44a9d7b51c3c62626640cda0e2c2f70fdacdc25bbbd68038369d14ebdf4c39"],
  ["tokenizer_config.json", "tokenizer_config.json", null],
];
const sumOf = (data) => createHash("sha256").update(data).digest("hex");

await mkdir(TO, { recursive: true });
await Promise.all(
  FILES.map(async ([path, name, sum]) => {
    const file = new URL(name, TO);
    const had = await readFile(file).catch(() => null);
    if (had && (!sum || sumOf(had) === sum)) return;
    const res = await fetch(`${FROM}/${path}`);
    if (!res.ok) throw new Error(`${name}: ${res.status}`);
    const data = Buffer.from(await res.arrayBuffer());
    if (sum && sumOf(data) !== sum) throw new Error(`${name} is not the file expected`);
    // Whole or not at all, so a broken download is never taken for the model.
    await writeFile(new URL(`${name}.part`, TO), data);
    await rename(new URL(`${name}.part`, TO), file);
    console.log(`${name}: ${Math.round(data.length / 1e6)} MB`);
  }),
);

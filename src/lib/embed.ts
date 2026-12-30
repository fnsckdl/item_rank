import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Tokenizer } from "@huggingface/tokenizers";
import * as ort from "onnxruntime-web";

// multilingual-e5-small, run inside the server: words of near meaning get near vectors.
// scripts/get-model.mjs puts it in place.

export const SIZE = 384;
const FOLDER = join(process.cwd(), "models", "e5-small");

async function load() {
  // One thread: the words are short, and a server function has little more.
  ort.env.wasm.numThreads = 1;
  const [model, words, settings] = await Promise.all([
    readFile(join(FOLDER, "model.onnx")),
    readFile(join(FOLDER, "tokenizer.json"), "utf8"),
    readFile(join(FOLDER, "tokenizer_config.json"), "utf8"),
  ]);
  return {
    session: await ort.InferenceSession.create(model, { executionProviders: ["wasm"] }),
    tokenizer: new Tokenizer(JSON.parse(words), JSON.parse(settings)),
  };
}

let loaded: ReturnType<typeof load> | null = null;

/** A vector of length 1 for each text. */
export async function embed(texts: string[]): Promise<Float32Array[]> {
  loaded ??= load();
  const { session, tokenizer } = await loaded.catch((error) => {
    loaded = null;
    throw error;
  });
  // The model was trained with this word in front.
  const read = texts.map((t) => tokenizer.encode(`query: ${t}`).ids);
  const width = Math.max(...read.map((ids) => ids.length));
  const shape = [texts.length, width];
  const ids = new BigInt64Array(texts.length * width).fill(BigInt(1)); // 1 fills up short ones
  const mask = new BigInt64Array(ids.length);
  read.forEach((row, r) => row.forEach((id, c) => {
    ids[r * width + c] = BigInt(id);
    mask[r * width + c] = BigInt(1);
  }));
  const out = await session.run({
    input_ids: new ort.Tensor("int64", ids, shape),
    attention_mask: new ort.Tensor("int64", mask, shape),
    token_type_ids: new ort.Tensor("int64", new BigInt64Array(ids.length), shape),
  });
  const states = out.last_hidden_state.data as Float32Array;
  return read.map((row, r) => {
    const sum = new Float32Array(SIZE);
    row.forEach((_, c) => {
      for (let i = 0; i < SIZE; i++) sum[i] += states[(r * width + c) * SIZE + i];
    });
    const length = Math.hypot(...sum);
    return sum.map((x) => x / length);
  });
}

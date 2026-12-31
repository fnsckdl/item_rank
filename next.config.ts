import type { NextConfig } from "next";

// What comparing words by meaning needs: the model, the runtime and our vectors.
const MEANING = [
  "./models/e5-small/**",
  "./assets/words.vec",
  "./assets/dict.tsv.gz",
  "./node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.{mjs,wasm}",
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The Korean analyzer reads its model from its own folder.
  serverExternalPackages: ["garu-ko", "onnxruntime-web"],
  outputFileTracingIncludes: {
    "/": ["./node_modules/garu-ko/{pkg,models}/**", ...MEANING],
    "/item": ["./node_modules/garu-ko/{pkg,models}/**", ...MEANING],
    "/question/[slug]": ["./node_modules/garu-ko/{pkg,models}/**"],
    "/api/weekly": ["./node_modules/garu-ko/{pkg,models}/**", ...MEANING],
    "/og": ["./node_modules/garu-ko/{pkg,models}/**", "./assets/*.ttf"],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

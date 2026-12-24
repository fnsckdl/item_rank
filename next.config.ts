import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // The Korean analyzer reads its model from its own folder.
  serverExternalPackages: ["garu-ko"],
  outputFileTracingIncludes: {
    "/": ["./node_modules/garu-ko/{pkg,models}/**"],
    "/item": ["./node_modules/garu-ko/{pkg,models}/**"],
    "/api/weekly": ["./node_modules/garu-ko/{pkg,models}/**"],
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

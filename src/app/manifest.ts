import type { MetadataRoute } from "next";
import { APP_NAME, SITE_LINE, SITE_NAME } from "@/lib/site";

/** Lets phones and PCs install the site as an app, with its own icon and window. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: SITE_NAME,
    short_name: APP_NAME,
    description: SITE_LINE,
    lang: "ko",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#bce2f7",
    theme_color: "#bce2f7",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      // Android cuts this one to the shape the phone uses.
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

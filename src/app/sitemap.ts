import type { MetadataRoute } from "next";
import { POPULAR } from "@/lib/popular";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    // Written as the page writes its own address.
    ...POPULAR.map((q) => ({ url: `${SITE_URL}/item?${new URLSearchParams({ q })}` })),
  ];
}

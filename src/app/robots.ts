import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Every page of an idea may be found. The same page with a market or details picked is left out: it is no other idea, and costs calls. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/*&"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

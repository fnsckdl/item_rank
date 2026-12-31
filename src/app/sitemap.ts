import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { marketsWithPage } from "@/lib/markets";
import { POPULAR } from "@/lib/popular";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const markets = await marketsWithPage().catch((error) => {
    console.error("The markets are missing from the sitemap:", error);
    return [];
  });
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/market` },
    // Written as the page writes its own address.
    ...POPULAR.map((q) => ({ url: `${SITE_URL}/item?${new URLSearchParams({ q })}` })),
    ...markets.map(({ key }) => ({ url: `${SITE_URL}/market/${key}` })),
  ];
}

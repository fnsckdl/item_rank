import type { MetadataRoute } from "next";
import { connection } from "next/server";
import type { FieldPick } from "@/lib/field";
import fieldsSnapshot from "@/lib/fields.json" with { type: "json" };
import type { Finding } from "@/lib/finding";
import findingsSnapshot from "@/lib/findings.json" with { type: "json" };
import { marketsWithPage } from "@/lib/markets";
import { brandPath, featuredSlugs, marketPath, questionPath } from "@/lib/pages";
import { POPULAR } from "@/lib/popular";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const markets = await marketsWithPage().catch((error) => {
    console.error("The markets are missing from the sitemap:", error);
    return [];
  });
  const featured = featuredSlugs(
    findingsSnapshot.findings as Finding[],
    fieldsSnapshot.fields as FieldPick[],
  );
  const brandSlugs = new Set<string>(featured.brands);
  for (const m of markets) {
    if (m.brands > 0 && m.leaders[0]?.slug) brandSlugs.add(m.leaders[0].slug);
  }
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/reality` },
    { url: `${SITE_URL}/market` },
    // Written as the page writes its own address.
    ...POPULAR.map((q) => ({ url: `${SITE_URL}/item?${new URLSearchParams({ q })}` })),
    ...markets.map(({ key }) => ({ url: `${SITE_URL}${marketPath(key)}` })),
    ...[...brandSlugs].map((slug) => ({ url: `${SITE_URL}${brandPath(slug)}` })),
    ...featured.questions.map((slug) => ({ url: `${SITE_URL}${questionPath(slug)}` })),
  ];
}

import { cacheLife } from "next/cache";
import { realityChecks } from "@/lib/ftc-data";
import { RealityCheckPanel } from "./reality-check";

/** Cached AI-vs-FTC reality check spotlight for the homepage and /reality. */
export async function RealitySpotlight({
  initialKey,
  showAllLink = false,
}: {
  initialKey?: string;
  showAllLink?: boolean;
}) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });
  const checks = await realityChecks();
  if (checks.length === 0) return null;
  return <RealityCheckPanel checks={checks} initialKey={initialKey} showAllLink={showAllLink} />;
}

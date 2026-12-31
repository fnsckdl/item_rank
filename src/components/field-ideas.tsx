import { cacheLife } from "next/cache";
import type { FieldId } from "@/lib/field";
import { fieldPicks } from "@/lib/fields";
import { FieldPicker } from "./field-picker";

/** Interest-field direction recommendations, cached weekly and backed by a bundled snapshot. */
export async function FieldIdeas({ initialField }: { initialField?: FieldId }) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });
  const picks = await fieldPicks();
  if (picks.length === 0) return null;
  return <FieldPicker picks={picks} initialField={initialField} />;
}

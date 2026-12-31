import { openness } from "./analysis.ts";
import type { FieldPick } from "./field";
import type { Finding } from "./finding";

/** Decodes a dynamic route segment safely without throwing on malformed percent-encoding. */
export function decodeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

/** Internal page URLs for a brand, question, or market. */
export const brandPath = (slug: string) => `/brand/${encodeURIComponent(slug)}`;
export const questionPath = (slug: string) => `/question/${encodeURIComponent(slug)}`;
export const marketPath = (key: string) => `/market/${encodeURIComponent(key)}`;

/** Plain-Korean summary of how open a question's AI answers are based on the 1st-place share (0..1). */
export function roomHeadline(share: number): { title: string; summary: string } {
  const pct = Math.round(share * 100);
  const state = openness(share);
  if (state === "open") {
    return {
      title: `아직 자리가 많이 남아 있습니다 (1위 비중 ${pct}%)`,
      summary: "AI 답변에서 한 브랜드가 독점하지 않고 여러 곳이 고르게 추천되는 방향입니다.",
    };
  }
  if (state === "contested") {
    return {
      title: `앞서는 브랜드가 있지만 틈새가 있습니다 (1위 비중 ${pct}%)`,
      summary: "1위 브랜드가 눈에 띄지만 절반 안팎이라, 뚜렷한 차별점으로 파고들 여지가 남아 있습니다.",
    };
  }
  return {
    title: `1위 브랜드가 강하게 자리를 잡은 방향입니다 (1위 비중 ${pct}%)`,
    summary: "대부분의 AI 답변에 같은 1위 브랜드가 들어갑니다. 대상을 좁히거나 각도를 바꾸는 편이 유리합니다.",
  };
}

/** Distinct Korean brand and question slugs already referenced in the bundled snapshots (zero extra API calls). */
export function featuredSlugs(findings: Finding[], fields: FieldPick[]): { brands: string[]; questions: string[] } {
  const brands = new Set<string>();
  const questions = new Set<string>();

  for (const f of findings) {
    for (const b of f.places.ko.brands) if (b.slug) brands.add(b.slug);
    for (const a of f.advice) {
      if (a.lead?.slug) brands.add(a.lead.slug);
      if (a.question?.language === "ko" && a.question.slug) questions.add(a.question.slug);
    }
  }
  for (const field of fields) {
    for (const d of field.directions) {
      if (d.lead.slug) brands.add(d.lead.slug);
      if (d.question.slug) questions.add(d.question.slug);
    }
  }
  return { brands: [...brands], questions: [...questions] };
}

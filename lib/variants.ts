import type { CatalogLessonData } from "@/data/catalog";
import type { PracticeItem } from "@/data/u04";
import { US_LESSON_VARIANTS, US_QUIZ_VARIANTS } from "@/data/usvariants";
import type { Province } from "./provinces";

/**
 * Variant resolution (US-0, 2026-11-15) — the runtime half of the
 * Decision-3 variant layer. Design: us-expansion/US-VARIANT-SPEC.md.
 *
 * One lesson, one progress record; the PRESENTED content may differ
 * by the child's region. Resolution order:
 *   1. Region gate — any region other than "United States" gets the
 *      base (Canadian) content untouched.
 *   2. Variant lookup — a US variant's present fields replace the
 *      base fields wholesale (never a deep merge).
 *   3. Fallback — no variant: the base content, reachable only for
 *      lessons the US placement admits (class A/B). Class C lessons
 *      are absent from the US catalogue/routes entirely, and held
 *      (Algebra II) lessons likewise — the resolver is never asked
 *      for them in a US context. US bands stay closed until their
 *      adapted content passes audit, so the fallback is staging
 *      behaviour, not a parent-facing promise.
 *
 * The /us routes are the region-aware rendering path and call these
 * resolvers with region "United States"; canonical routes serve base
 * content, exactly as /bc routes are the BC-aware path.
 */

export type Region = Province;

export function resolveLessonContent(
  lessonId: string,
  base: CatalogLessonData,
  region: Region,
): CatalogLessonData {
  if (region !== "United States") return base;
  const v = US_LESSON_VARIANTS[lessonId];
  if (!v) return base;
  return {
    goal: v.goal ?? base.goal,
    vocab: v.vocab ?? base.vocab,
    teaching: v.teaching ?? base.teaching,
    items: v.items ?? base.items,
  };
}

/** Quiz forms resolve whole-form by source unit id (spec §Quizzes). */
export function resolveQuizItems(
  unitId: string,
  form: "A" | "B",
  base: PracticeItem[],
  region: Region,
): PracticeItem[] {
  if (region !== "United States") return base;
  return US_QUIZ_VARIANTS[unitId]?.[form] ?? base;
}

/** Does this lesson have a US variant? (Catalogue badging / QA.) */
export function hasUSVariant(lessonId: string): boolean {
  return lessonId in US_LESSON_VARIANTS;
}

/**
 * The lesson's DISPLAY title in a region. Titles are identity
 * metadata (they live in the unit registry, not in CatalogLessonData),
 * but a US variant may carry a title override so a US page never
 * shows a Canadian-unit title (e.g. "Measuring in centimetres") over
 * US content — see the title amendment in US-VARIANT-SPEC.md. The
 * lesson id remains the identity in every region; only the displayed
 * text varies. Non-US regions always get the base title.
 */
export function resolveLessonTitle(
  lessonId: string,
  baseTitle: string,
  region: Region,
): string {
  if (region !== "United States") return baseTitle;
  return US_LESSON_VARIANTS[lessonId]?.title ?? baseTitle;
}

/**
 * Province machinery (BC-0, 2026-11-14). One app for every province:
 * province is a property of the child profile (Student.province), and
 * lessons carry per-province placement (lib/bc-placements.ts).
 *
 * GATE: BC shipped DARK on 2026-11-14. A band opens only when its BC
 * content has passed the same audit standard as Alberta (mapping audit
 * + independent QA re-solve of the new BC-only keys). ALL BANDS OPENED
 * 2026-11-14 by Muhammad's decision, after the mapping audit and the
 * independent QA pass (518 keys re-solved; 5 defects found and fixed).
 * The profiles API enforces the same gate server-side.
 *
 * US REGION (US-0, 2026-11-15): "United States" is a third region on
 * the same machinery — one national US catalogue mapped to the Common
 * Core State Standards (lib/us-placements.ts), never state variants.
 * It ships DARK exactly as BC did: every US band is CLOSED in this
 * phase, so the profile dropdown shows the United States as
 * not-yet-available and the profiles API refuses it server-side. A
 * band opens only after its US content passes the same audit standard
 * as Alberta (US-EXPANSION-PLAN.md phases US-1…US-4, Decision 9:
 * elementary → middle → high-school courses). The Student.province
 * column is a plain string, so the new region needs no migration.
 *
 * SASKATCHEWAN (SK-0, 2026-11-15): a third province on the same
 * machinery — one SK catalogue mapped lesson-by-lesson to
 * Saskatchewan's outcomes (lib/sk-placements.ts; 589 of 624 lessons
 * have an SK home, the highest carry-over of any expansion so far).
 * Grade 10 is pathway-based: the combined Foundations of Mathematics
 * and Pre-calculus 10 (FP10) and Workplace and Apprenticeship
 * Mathematics 10 (WA10) — SK has no separate Foundations 10 /
 * Pre-calculus 10 courses. It ships DARK exactly as BC and the US
 * did: every SK band is CLOSED in this phase, so the profile
 * dropdown shows Saskatchewan as not-yet-available and the profiles
 * API refuses it server-side. A band opens only after its SK content
 * passes the same audit standard as Alberta (mapping audit +
 * independent QA re-solve of the new SK-only keys).
 *
 * ONTARIO (ON-0, 2026-11-15): a fourth province on the same
 * machinery — one ON catalogue mapped lesson-by-lesson to Ontario's
 * expectations (lib/on-placements.ts; 607 of 635 lessons have an
 * Ontario home). Ontario never joined the WNCP, so its structure
 * differs: coding (C3) and financial literacy (F1) run at every
 * grade, Grade 9 is the single destreamed course MTH1W, and Grade
 * 10 splits into Principles of Mathematics 10 (MPM2D) and
 * Foundations of Mathematics 10 (MFM2P). It ships DARK exactly as
 * BC, the US and SK did: every ON band is CLOSED in this phase, so
 * the profile dropdown shows Ontario as not-yet-available and the
 * profiles API refuses it server-side. A band opens only after its
 * ON content passes the same audit standard as Alberta (mapping
 * audit + independent QA re-solve of the new ON-only keys).
 *
 * MANITOBA (MB-0, 2026-11-16): a fifth province on the same
 * machinery — one MB catalogue mapped lesson-by-lesson to
 * Manitoba's outcomes (lib/mb-placements.ts; 639 of 737 lessons
 * have a Manitoba home, the highest landing count of any expansion
 * — Manitoba re-sorts more than it rejects). Manitoba's K-8 and
 * Grade 9 (Mathematics 10F) are WNCP-lineage like Alberta's
 * Grades 7-10, so the re-bucketing is heavy but the content is
 * familiar. Grade 10 splits into Essential Mathematics 20S and
 * Introduction to Applied and Pre-Calculus Mathematics 20S. The
 * Grade 9 placements are against the current 10F; Manitoba has
 * announced replacement Grade 9 courses for 2027/28, so those
 * placements are provisional past September 2027 and will be
 * re-audited. It ships DARK exactly as BC, the US, SK and ON did:
 * every MB band is CLOSED in this phase, so the profile dropdown
 * shows Manitoba as not-yet-available and the profiles API refuses
 * it server-side. A band opens only after its MB content passes
 * the same audit standard as Alberta (mapping audit + independent
 * QA re-solve of the new MB-only keys).
 */

export type Province = "Alberta" | "BC" | "United States" | "Saskatchewan" | "Ontario" | "Manitoba";

export const PROVINCES: Province[] = ["Alberta", "BC", "United States", "Saskatchewan", "Ontario", "Manitoba"];

export function isProvince(v: unknown): v is Province {
  return v === "Alberta" || v === "BC" || v === "United States" || v === "Saskatchewan" || v === "Ontario" || v === "Manitoba";
}

export type BCBand = "elementary" | "junior" | "grade10";

/** Opened for all bands 2026-11-14 (Muhammad's decision, post-QA). */
export const BC_OPEN_BANDS: Record<BCBand, boolean> = {
  elementary: true,
  junior: true,
  grade10: true,
};

/** Band for an academy grade number (1–10). Grade 10 covers both BC
 *  Grade 10 courses (Foundations & Pre-Calculus, Workplace). */
export function bandOfGrade(grade: number): BCBand {
  if (grade >= 10) return "grade10";
  if (grade >= 7) return "junior";
  return "elementary";
}

/** May a profile of this grade currently select BC? */
export function bcOpenForGrade(grade: number): boolean {
  return BC_OPEN_BANDS[bandOfGrade(grade)];
}

export type USBand = "elementary" | "middle" | "highschool";

/**
 * US switch-on bands (US-EXPANSION-PLAN.md Decision 9): elementary
 * (Grades 1–5) → middle (Grades 6–8) → high-school courses
 * (Algebra I / Geometry, profile grades 9–10). ALL CLOSED in US-0 —
 * the US region is machinery-only until each band's adapted/new
 * content passes the Alberta-standard audit, videos included.
 */
export const US_OPEN_BANDS: Record<USBand, boolean> = {
  elementary: false,
  middle: false,
  highschool: false,
};

/** US band for an academy grade number (1–10). */
export function usBandOfGrade(grade: number): USBand {
  if (grade >= 9) return "highschool";
  if (grade >= 6) return "middle";
  return "elementary";
}

/** May a profile of this grade currently select the United States? */
export function usOpenForGrade(grade: number): boolean {
  return US_OPEN_BANDS[usBandOfGrade(grade)];
}

export type SKBand = "elementary" | "middle" | "highschool";

/**
 * SK switch-on bands: elementary (Grades 1–5) → middle (Grades 6–8)
 * → high school (Grade 9 + the two Grade 10 pathways, FP10/WA10).
 * ALL CLOSED in SK-0 — Saskatchewan is machinery-only until each
 * band's content passes the Alberta-standard audit, the SK-only gap
 * lessons included.
 */
export const SK_OPEN_BANDS: Record<SKBand, boolean> = {
  elementary: true,
  middle: true,
  highschool: true,
};

/** SK band for an academy grade number (1–10). */
export function skBandOfGrade(grade: number): SKBand {
  if (grade >= 9) return "highschool";
  if (grade >= 6) return "middle";
  return "elementary";
}

/** May a profile of this grade currently select Saskatchewan? */
export function skOpenForGrade(grade: number): boolean {
  return SK_OPEN_BANDS[skBandOfGrade(grade)];
}

export type ONBand = "elementary" | "middle" | "highschool";

/**
 * ON switch-on bands: elementary (Grades 1–5) → middle (Grades 6–8)
 * → high school (Grade 9 MTH1W + the two Grade 10 courses,
 * MPM2D/MFM2P). ALL OPEN as of Nov 15, 2026 — Ontario switched on
 * for all grades once the ON content passed the Alberta-standard
 * audit and the 102 ON-only gap lessons (coding, quadratics,
 * finance depth) shipped with videos.
 */
export const ON_OPEN_BANDS: Record<ONBand, boolean> = {
  elementary: true,
  middle: true,
  highschool: true,
};

/** ON band for an academy grade number (1–10). */
export function onBandOfGrade(grade: number): ONBand {
  if (grade >= 9) return "highschool";
  if (grade >= 6) return "middle";
  return "elementary";
}

/** May a profile of this grade currently select Ontario? */
export function onOpenForGrade(grade: number): boolean {
  return ON_OPEN_BANDS[onBandOfGrade(grade)];
}

export type MBBand = "elementary" | "middle" | "highschool";

/**
 * MB switch-on bands: elementary (Grades 1–5) → middle (Grades 6–8)
 * → high school (Grade 9 10F + the two Grade 10 courses, 20S
 * Essential and 20S Introduction to Applied and Pre-Calculus).
 * ALL CLOSED in MB-0 — Manitoba is machinery-only until each band's
 * content passes the Alberta-standard audit, the MB-only gap
 * lessons included.
 */
export const MB_OPEN_BANDS: Record<MBBand, boolean> = {
  elementary: false,
  middle: false,
  highschool: false,
};

/** MB band for an academy grade number (1–10). */
export function mbBandOfGrade(grade: number): MBBand {
  if (grade >= 9) return "highschool";
  if (grade >= 6) return "middle";
  return "elementary";
}

/** May a profile of this grade currently select Manitoba? */
export function mbOpenForGrade(grade: number): boolean {
  return MB_OPEN_BANDS[mbBandOfGrade(grade)];
}

/** Server-side gate for profile create/update. Alberta is always fine. */
export function provinceSelectable(province: Province, grade: number): boolean {
  if (province === "Alberta") return true;
  if (province === "United States") return usOpenForGrade(grade);
  if (province === "Saskatchewan") return skOpenForGrade(grade);
  if (province === "Ontario") return onOpenForGrade(grade);
  if (province === "Manitoba") return mbOpenForGrade(grade);
  return bcOpenForGrade(grade);
}

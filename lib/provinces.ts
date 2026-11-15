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
 */

export type Province = "Alberta" | "BC";

export const PROVINCES: Province[] = ["Alberta", "BC"];

export function isProvince(v: unknown): v is Province {
  return v === "Alberta" || v === "BC";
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

/** Server-side gate for profile create/update. Alberta is always fine. */
export function provinceSelectable(province: Province, grade: number): boolean {
  if (province === "Alberta") return true;
  return bcOpenForGrade(grade);
}

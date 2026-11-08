import { ALL_UNITS } from "@/data/catalog";
import { U04_LESSONS } from "@/data/u04";
import { G1_ALL_UNITS } from "@/data/g1catalog";
import { G2_ALL_UNITS } from "@/data/g2catalog";
import { G3_ALL_UNITS } from "@/data/g3catalog";
import { G4_ALL_UNITS } from "@/data/g4catalog";
import { G5_ALL_UNITS } from "@/data/g5catalog";
import { G7_ALL_UNITS } from "@/data/g7catalog";
import { G8_ALL_UNITS } from "@/data/g8catalog";
import { G9_ALL_UNITS } from "@/data/g9catalog";
import { C10_ALL_UNITS } from "@/data/c10catalog";
import { T3_ALL_UNITS } from "@/data/t3catalog";
import type { UnitCatalog } from "@/data/catalog";

/**
 * Server-side curriculum registry across every grade line (teacher
 * version, week 2): the assignment picker, unit/lesson titles, and
 * href building all read from here so they can never drift from the
 * catalogs the lesson pages themselves use.
 *
 * Grade 6 is the legacy line (unit ids u01–u10, unprefixed URLs);
 * every other line uses prefixed unit ids (g4u01, c10u01, t3u01…).
 */

export interface CurriculumLesson {
  id: string;
  code: string;
  title: string;
  outcome: string;
}
export interface CurriculumUnit {
  unitId: string;
  title: string;
  outcome: string;
  badge: string;
  lessons: CurriculumLesson[];
}
export interface CurriculumGrade {
  label: string;
  units: CurriculumUnit[];
}

const GRADE_LINES: { label: string; units: UnitCatalog[] }[] = [
  { label: "Grade 1", units: G1_ALL_UNITS },
  { label: "Grade 2", units: G2_ALL_UNITS },
  { label: "Grade 3", units: G3_ALL_UNITS },
  { label: "Grade 4", units: G4_ALL_UNITS },
  { label: "Grade 5", units: G5_ALL_UNITS },
  { label: "Grade 6", units: ALL_UNITS },
  { label: "Grade 7", units: G7_ALL_UNITS },
  { label: "Grade 8", units: G8_ALL_UNITS },
  { label: "Grade 9", units: G9_ALL_UNITS },
  { label: "Grade 10C", units: C10_ALL_UNITS },
  { label: "Grade 10-3", units: T3_ALL_UNITS },
];

export const CURRICULUM: CurriculumGrade[] = GRADE_LINES.map((g) => ({
  label: g.label,
  units: g.units.map((u) => ({
    unitId: u.meta.unitId,
    title: u.meta.title,
    outcome: u.meta.outcome,
    badge: u.meta.badge,
    lessons: u.lessons.map((l) => ({
      id: l.id,
      code: l.code,
      title: l.title,
      outcome: l.outcome ?? u.meta.outcome,
    })),
  })),
}));

// Grade 6's fractions unit (u04) keeps its own legacy registry
// (data/u04.ts) and is absent from data/catalog.ts — splice it back
// into the Grade 6 line in unit order so the picker and the unit
// completion rule see all 69 Grade 6 lessons.
const G6_LINE = CURRICULUM.find((g) => g.label === "Grade 6");
if (G6_LINE && !G6_LINE.units.some((u) => u.unitId === "u04")) {
  const u04: CurriculumUnit = {
    unitId: "u04",
    title: "Fractions",
    outcome: "AB-MAT6-N5/N6",
    badge: "Fraction Master",
    lessons: U04_LESSONS.map((l) => ({
      id: l.id,
      code: l.code,
      title: l.title,
      outcome: l.outcome ?? "AB-MAT6-N5/N6",
    })),
  };
  const at = G6_LINE.units.findIndex((u) => u.unitId === "u05");
  G6_LINE.units.splice(at >= 0 ? at : G6_LINE.units.length, 0, u04);
}

const UNIT_INDEX = new Map<string, CurriculumUnit>();
for (const g of CURRICULUM) {
  for (const u of g.units) UNIT_INDEX.set(u.unitId, u);
}

export function unitOf(unitId: string): CurriculumUnit | null {
  return UNIT_INDEX.get(unitId) ?? null;
}

export function lessonIdsOfUnit(unitId: string): string[] {
  return UNIT_INDEX.get(unitId)?.lessons.map((l) => l.id) ?? [];
}

const LESSON_INDEX = new Map<
  string,
  { unitId: string; unitTitle: string; code: string; title: string }
>();
for (const g of CURRICULUM) {
  for (const u of g.units) {
    for (const l of u.lessons) {
      LESSON_INDEX.set(l.id, {
        unitId: u.unitId,
        unitTitle: u.title,
        code: l.code,
        title: l.title,
      });
    }
  }
}

export function lessonInfo(lessonId: string) {
  return LESSON_INDEX.get(lessonId) ?? null;
}

/** The grade line (label + units) whose units include this unit id. */
export function gradeLabelOfUnit(unitId: string): string | null {
  for (const g of CURRICULUM) {
    if (g.units.some((u) => u.unitId === unitId)) return g.label;
  }
  return null;
}

/** URL prefix for a unit: "g4" | "c10" | "t3" | "" (legacy Grade 6). */
export function prefixOf(unitId: string): string {
  if (/^u\d{2}$/.test(unitId)) return "";
  if (unitId.startsWith("c10")) return "c10";
  if (unitId.startsWith("t3")) return "t3";
  const m = unitId.match(/^g(\d{1,2})u/);
  return m ? `g${m[1]}` : "";
}

export function practiceHref(unitId: string, lessonId: string): string {
  const p = prefixOf(unitId);
  return p
    ? `/${p}/practice/${unitId}/${lessonId}`
    : `/practice/${unitId}/${lessonId}`;
}

export function quizHref(unitId: string, form: "A" | "B"): string {
  const p = prefixOf(unitId);
  const base = p ? `/${p}/quiz/${unitId}` : `/quiz/${unitId}`;
  return form === "B" ? `${base}/retake` : base;
}

export function learnHref(unitId: string, lessonId: string): string {
  const p = prefixOf(unitId);
  return p
    ? `/${p}/learn/${unitId}/${lessonId}`
    : `/learn/${unitId}/${lessonId}`;
}

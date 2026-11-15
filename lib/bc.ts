import { CURRICULUM, learnHref } from "./curriculum";
import { BC_PLACEMENTS, BC_STATEMENT_ORDER } from "./bc-placements";
import {
  BC_ONLY_LESSON_STATEMENT,
  BC_ONLY_UNITS,
  bcGradeParamOfUnit,
  type UnitCatalog,
} from "@/data/bccatalog";

/**
 * BC catalogue views (BC-0, 2026-11-14) — VIEWS over the existing
 * curriculum registry, never copies. Each placed lesson (audit class
 * A/B, lib/bc-placements.ts) is grouped into a BC "unit" named by the
 * BC Content statement it serves, and links to its CANONICAL lesson
 * URL (the existing /gN/... or legacy URL), so there is one lesson,
 * one URL, and one progress record per lesson across both provinces.
 *
 * BC-only units (authored for BC's gap statements) come from
 * data/bccatalog.ts and link to the generic /bc/[grade] routes.
 */

export interface BCLessonEntry {
  id: string;
  code: string;
  title: string;
  /** Canonical learn URL for shared lessons; /bc route for BC-only. */
  href: string;
  /** Alberta grade line the lesson comes from ("Grade 6", "Grade 10C"…);
   *  "BC" for BC-only lessons. */
  sourceGrade: string;
  bcOnly: boolean;
}

export interface BCUnitView {
  /** The BC Content statement, verbatim. */
  statement: string;
  /** Statement, title-cased, for display. */
  title: string;
  lessons: BCLessonEntry[];
  /** Unit quiz link for BC-only units (/bc route); null for shared
   *  groupings (their quizzes live with their Alberta units). */
  quizHref: string | null;
}

export interface BCGradeView {
  /** "1".."9" | "10-FPC" | "10-WPM" */
  grade: string;
  label: string;
  units: BCUnitView[];
  lessonCount: number;
}

export const BC_GRADE_ORDER = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10-FPC", "10-WPM",
] as const;

export const BC_GRADE_LABELS: Record<string, string> = {
  "1": "Grade 1",
  "2": "Grade 2",
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  "6": "Grade 6",
  "7": "Grade 7",
  "8": "Grade 8",
  "9": "Grade 9",
  "10-FPC": "Foundations of Mathematics and Pre-Calculus 10",
  "10-WPM": "Workplace Mathematics 10",
};

const SMALL_WORDS = new Set(["and", "or", "of", "to", "in", "with", "a", "an"]);

export function bcTitleCase(statement: string): string {
  return statement
    .split(" ")
    .map((word, i) => {
      if (i > 0 && SMALL_WORDS.has(word.toLowerCase())) return word;
      return word
        .split("-")
        .map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : part))
        .join("-");
    })
    .join(" ");
}

function buildCatalogue(): BCGradeView[] {
  // grade -> statement -> entries (insertion order = source order:
  // CURRICULUM iterates Alberta grades 1→10 in order, units and
  // lessons in catalogue order — i.e. source grade, then source order).
  const byGrade = new Map<string, Map<string, BCLessonEntry[]>>();
  for (const gradeLine of CURRICULUM) {
    for (const unit of gradeLine.units) {
      for (const lesson of unit.lessons) {
        const p = BC_PLACEMENTS[lesson.id];
        if (!p) continue; // class C: Alberta-only
        let stmts = byGrade.get(p.bcGrade);
        if (!stmts) byGrade.set(p.bcGrade, (stmts = new Map()));
        let list = stmts.get(p.statement);
        if (!list) stmts.set(p.statement, (list = []));
        list.push({
          id: lesson.id,
          code: lesson.code,
          title: lesson.title,
          href: learnHref(unit.unitId, lesson.id),
          sourceGrade: gradeLine.label,
          bcOnly: false,
        });
      }
    }
  }

  // BC-only units join their grade as their own statement groupings.
  const bcOnlyByGrade = new Map<string, BCUnitView[]>();
  for (const unit of BC_ONLY_UNITS as UnitCatalog[]) {
    const param = bcGradeParamOfUnit(unit.meta.unitId);
    const gradeKey =
      param === "fpc" ? "10-FPC" : param === "wpm" ? "10-WPM" : param.replace(/^g/, "");
    const view: BCUnitView = {
      statement: unit.meta.title,
      title: unit.meta.title,
      lessons: unit.lessons.map((l) => ({
        id: l.id,
        code: l.code,
        title: l.title,
        href: `/bc/${param}/learn/${unit.meta.unitId}/${l.id}`,
        sourceGrade: "BC",
        bcOnly: true,
      })),
      quizHref: `/bc/${param}/quiz/${unit.meta.unitId}`,
    };
    const arr = bcOnlyByGrade.get(gradeKey) ?? [];
    arr.push(view);
    bcOnlyByGrade.set(gradeKey, arr);
  }

  return BC_GRADE_ORDER.map((grade) => {
    const stmts = byGrade.get(grade) ?? new Map<string, BCLessonEntry[]>();
    const order = BC_STATEMENT_ORDER[grade] ?? [];
    const statements = [...stmts.keys()].sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
    });
    const units: BCUnitView[] = statements.map((statement) => ({
      statement,
      title: bcTitleCase(statement),
      lessons: stmts.get(statement) ?? [],
      quizHref: null,
    }));
    units.push(...(bcOnlyByGrade.get(grade) ?? []));
    return {
      grade,
      label: BC_GRADE_LABELS[grade],
      units,
      lessonCount: units.reduce((n, u) => n + u.lessons.length, 0),
    };
  });
}

export const BC_CATALOGUE: BCGradeView[] = buildCatalogue();

export function bcGradeView(grade: string): BCGradeView | null {
  return BC_CATALOGUE.find((g) => g.grade === grade) ?? null;
}

/** Placed (shared) lesson count — 551 at audit time, before BC-only. */
export const BC_PLACED_COUNT: number = Object.keys(BC_PLACEMENTS).length;

/** Lesson count for one BC statement within one BC grade (0 when the
 *  statement's lessons are still in development). Counts the shared
 *  statement grouping plus any BC-only lessons mapped to the statement
 *  in data/bccatalog.ts (BC_ONLY_LESSON_STATEMENT). */
export function bcStatementLessonCount(grade: string, statement: string): number {
  const view = bcGradeView(grade);
  const unit = view?.units.find((u) => u.statement === statement && !u.quizHref);
  let n = unit ? unit.lessons.length : 0;
  for (const s of Object.values(BC_ONLY_LESSON_STATEMENT)) {
    if (s.grade === grade && s.statement === statement) n += 1;
  }
  return n;
}

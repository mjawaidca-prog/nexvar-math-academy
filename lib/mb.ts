import { CURRICULUM } from "./curriculum";
import {
  MB_PLACEMENTS,
  MB_EXPECTATIONS,
  type MBPlacement,
} from "./mb-placements";
import { BC_ONLY_UNITS } from "@/data/bccatalog";
import { SK_ONLY_UNITS } from "@/data/skcatalog";
import { ON_ONLY_UNITS } from "@/data/oncatalog";
import { MB_ONLY_LESSON_OUTCOME, MB_ONLY_UNITS } from "@/data/mbcatalog";

/**
 * Manitoba catalogue views (MB-0, 2026-11-16) — VIEWS over the
 * existing curriculum registry, never copies, on the BC/US/SK/ON
 * pattern (lib/bc.ts, lib/us.ts, lib/sk.ts, lib/on.ts). Each placed
 * lesson (audit class A/B, lib/mb-placements.ts) is grouped inside
 * its Manitoba grade by the strand of its primary outcome —
 * Manitoba outcomes carry real strand names at every grade,
 * including the two Grade 10 courses (20S Essential: Personal
 * Finance, Measurement, Trigonometry, …; 20S Introduction to
 * Applied and Pre-Calculus: Measurement, Algebra and Number,
 * Relations and Functions). Grade 9 is the single compulsory
 * course, Mathematics 10F.
 *
 * Like SK, the US and ON — and unlike BC — the /mb routes serve
 * EVERY placed lesson from the shared registry
 * (data/mbregistry.ts): Manitoba re-places 264 of its 639 lessons
 * to a different grade or course than their home, so the MB path
 * needs its own rendering route for shared lessons too. Progress
 * is keyed by lesson id, so there is one progress record per
 * lesson in every province whichever path renders it.
 */

/**
 * MB-only lesson placements. The 737-lesson audit CSV predates the
 * MB gap units, so lib/mb-placements.ts (generated from that CSV)
 * has no rows for them. Their placements are synthesized here from
 * data/mbcatalog.ts MB_ONLY_LESSON_OUTCOME — the same pattern BC,
 * the US, SK and ON used for their region-only lessons. Class is
 * "A": the lessons are authored at this grade for these outcomes.
 * (Manitoba outcome codes are full codes that carry their grade,
 * so the registry maps each lesson to a list of full codes.)
 */
function buildMBOnlyPlacements(): Record<string, MBPlacement> {
  const out: Record<string, MBPlacement> = {};
  for (const [lessonId, o] of Object.entries(MB_ONLY_LESSON_OUTCOME)) {
    out[lessonId] = {
      mbGrade: o.grade,
      codes: [...o.codes],
      alsoCovers: [],
      cls: "A",
    };
  }
  return out;
}

export const MB_ONLY_PLACEMENTS: Record<string, MBPlacement> =
  buildMBOnlyPlacements();

/** Every MB placement: the audit's 639 + the MB-only gap lessons. */
export const MB_ALL_PLACEMENTS: Record<string, MBPlacement> = {
  ...MB_PLACEMENTS,
  ...MB_ONLY_PLACEMENTS,
};

export interface MBLessonEntry {
  id: string;
  code: string;
  title: string;
  /** /mb route for this lesson. */
  href: string;
  /** Source line the lesson comes from ("Grade 6", "Grade 10C", "BC"…). */
  sourceGrade: string;
  /** Manitoba outcome codes the audit cited for this lesson. */
  codes: string[];
  /** Audit class: "A" same grade/course, "B" re-bucketed. */
  cls: "A" | "B";
  /** True for lessons authored for Manitoba's gap outcomes. */
  mbOnly: boolean;
}

export interface MBUnitView {
  /** Grouping key: the strand name (all grades — Manitoba strands
   *  are named at every grade, Grade 10 courses included). */
  group: string;
  title: string;
  /** Always null in the MB view (strand groups carry no single
   *  outcome text; the public map shows texts per outcome). */
  outcomeText: string | null;
  lessons: MBLessonEntry[];
  /** Always null in the MB view: quizzes belong to a lesson's source
   *  unit (one quiz, one record) and are linked from lesson pages. */
  quizHref: null;
}

export interface MBGradeView {
  /** "1".."9" | "10-ESS" | "10-INT" */
  grade: string;
  label: string;
  units: MBUnitView[];
  lessonCount: number;
}

export const MB_GRADE_ORDER = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10-ESS", "10-INT",
] as const;

export const MB_GRADE_LABELS: Record<string, string> = {
  "1": "Grade 1",
  "2": "Grade 2",
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  "6": "Grade 6",
  "7": "Grade 7",
  "8": "Grade 8",
  "9": "Grade 9 (10F)",
  "10-ESS": "Grade 10 — Essential Mathematics (20S)",
  "10-INT": "Grade 10 — Introduction to Applied and Pre-Calculus Mathematics (20S)",
};

/** /mb route grade param for a catalogue key: "3" → "g3",
 *  "10-ESS" → "ess10", "10-INT" → "int10". */
export function mbGradeParamOfKey(key: string): string {
  if (key === "10-ESS") return "ess10";
  if (key === "10-INT") return "int10";
  return `g${key}`;
}

/** Reverse: the catalogue key for a /mb route grade param. */
export function mbKeyOfGradeParam(param: string): string | null {
  if (param === "ess10") return "10-ESS";
  if (param === "int10") return "10-INT";
  const m = param.match(/^g([1-9])$/);
  return m ? m[1] : null;
}

/** The /mb route grade param for a lesson, or null when the lesson
 *  has no MB placement (class C). */
export function mbGradeParamOfLesson(lessonId: string): string | null {
  const p = MB_ALL_PLACEMENTS[lessonId];
  return p ? mbGradeParamOfKey(p.mbGrade) : null;
}

/** Outcome key -> strand name, from the generated outcome list.
 *  Keys are grade-prefixed ("10-ESS:10E1.P.2") because outcome
 *  codes are only unique within their grade/course context here. */
const CODE_STRAND: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const [grade, outcomes] of Object.entries(MB_EXPECTATIONS)) {
    for (const e of outcomes) out[`${grade}:${e.code}`] = e.strand;
  }
  return out;
})();

/** Outcome key -> verbatim outcome text. */
const CODE_TEXT: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const [grade, outcomes] of Object.entries(MB_EXPECTATIONS)) {
    for (const e of outcomes) out[`${grade}:${e.code}`] = e.text;
  }
  return out;
})();

/** Strand display order per grade: the order strands first appear
 *  in the official outcome list for that grade. */
const STRAND_ORDER_BY_GRADE: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = {};
  for (const [grade, outcomes] of Object.entries(MB_EXPECTATIONS)) {
    const order: string[] = [];
    for (const e of outcomes) {
      if (!order.includes(e.strand)) order.push(e.strand);
    }
    out[grade] = order;
  }
  return out;
})();

function strandRank(grade: string, strand: string): number {
  const i = (STRAND_ORDER_BY_GRADE[grade] ?? []).indexOf(strand);
  return i === -1 ? 999 : i;
}

/** Natural Manitoba outcome-code order, segment by segment
 *  ("2.N.4" < "2.N.10", "6.SS.6" < "6.SS.7", "10E1.P.2" <
 *  "10E2.A.1"): numeric segments compare numerically, the rest
 *  lexicographically. */
function codeCompare(a: string, b: string): number {
  const pa = a.split(".");
  const pb = b.split(".");
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const x = pa[i] ?? "";
    const y = pb[i] ?? "";
    if (x === y) continue;
    const nx = Number(x);
    const ny = Number(y);
    if (x !== "" && y !== "" && !Number.isNaN(nx) && !Number.isNaN(ny)) {
      return nx - ny;
    }
    return x < y ? -1 : 1;
  }
  return 0;
}

/** The strand a Manitoba outcome belongs to within its grade
 *  ("" when the code is unknown — cannot happen for placed codes,
 *  which the generator verified against the reference). */
export function mbStrandOfCode(grade: string, code: string): string {
  return CODE_STRAND[`${grade}:${code}`] ?? "";
}

function buildCatalogue(): MBGradeView[] {
  // key -> strand -> entries (insertion order = source order:
  // CURRICULUM iterates the Canadian lines in grade order, then the
  // BC-only units, then the SK-only units, then the ON-only units,
  // then the MB-only units).
  const byKey = new Map<string, Map<string, MBLessonEntry[]>>();
  const lines = [
    ...CURRICULUM.map((g) => ({
      label: g.label,
      mbOnly: false,
      units: g.units.map((u) => ({
        unitId: u.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    })),
    {
      label: "BC",
      mbOnly: false,
      units: BC_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "SK",
      mbOnly: false,
      units: SK_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "ON",
      mbOnly: false,
      units: ON_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "MB",
      mbOnly: true,
      units: MB_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
  ];
  for (const line of lines) {
    for (const unit of line.units) {
      for (const lesson of unit.lessons) {
        const p = MB_ALL_PLACEMENTS[lesson.id];
        if (!p) continue; // class C: no MB home
        const key = p.mbGrade;
        const group = mbStrandOfCode(key, p.codes[0]);
        let groups = byKey.get(key);
        if (!groups) byKey.set(key, (groups = new Map()));
        let list = groups.get(group);
        if (!list) groups.set(group, (list = []));
        list.push({
          id: lesson.id,
          code: lesson.code,
          title: lesson.title,
          href: `/mb/${mbGradeParamOfKey(key)}/learn/${unit.unitId}/${lesson.id}`,
          sourceGrade: line.label,
          codes: p.codes,
          cls: p.cls,
          mbOnly: line.mbOnly,
        });
      }
    }
  }

  return MB_GRADE_ORDER.map((grade) => {
    const groups = byKey.get(grade) ?? new Map<string, MBLessonEntry[]>();
    const units: MBUnitView[] = [...groups.keys()]
      .sort((a, b) => strandRank(grade, a) - strandRank(grade, b))
      .map((group) => {
        const lessons = groups.get(group) ?? [];
        // Within a strand, order by primary outcome code, keeping
        // source order inside one outcome.
        lessons.sort((x, y) => codeCompare(x.codes[0], y.codes[0]));
        return {
          group,
          title: group,
          outcomeText: null,
          lessons,
          quizHref: null,
        };
      });
    return {
      grade,
      label: MB_GRADE_LABELS[grade],
      units,
      lessonCount: units.reduce((n, u) => n + u.lessons.length, 0),
    };
  });
}

export const MB_CATALOGUE: MBGradeView[] = buildCatalogue();

export function mbGradeView(grade: string): MBGradeView | null {
  return MB_CATALOGUE.find((g) => g.grade === grade) ?? null;
}

/** Placed (A/B) lesson count from the audit — 639. */
export const MB_PLACED_COUNT: number = Object.keys(MB_PLACEMENTS).length;

/** MB-only gap lessons integrated (0 in MB-0 machinery). */
export const MB_ONLY_COUNT: number = Object.keys(MB_ONLY_PLACEMENTS).length;

/** Lessons visible in the MB catalogue. */
export const MB_CATALOGUE_COUNT: number = MB_CATALOGUE.reduce(
  (n, g) => n + g.lessonCount,
  0,
);

// ---------------------------------------------------------------------
// Public curriculum map data (/curriculum/mb)
// ---------------------------------------------------------------------

export interface MBExpectationRow {
  code: string;
  strand: string;
  /** The outcome text, verbatim. */
  text: string;
  /** Lessons placed at this outcome (primary citations,
   *  including MB-only gap lessons once integrated). */
  lessons: number;
  /** Lessons the audit credits with covering this outcome
   *  secondarily — the audit's "thin" coverage. A thin outcome
   *  has lessons === 0 and secondary > 0; it still reads "In
   *  development" until it has lessons of its own. */
  secondary: number;
}

export interface MBGradeCoverage {
  grade: string;
  label: string;
  outcomes: MBExpectationRow[];
  outcomeCount: number;
  inDevelopmentCount: number;
}

function buildCoverage(): MBGradeCoverage[] {
  // Counts are keyed grade-prefixed ("10-ESS:10E1.P.2"): a lesson's
  // secondary coverage can sit in a different grade or course than
  // its placement (Kindergarten citations simply never match a
  // displayed row — the map covers Grades 1-10).
  const primary = new Map<string, number>();
  const secondary = new Map<string, number>();
  for (const p of Object.values(MB_ALL_PLACEMENTS)) {
    for (const code of p.codes) {
      const k = `${p.mbGrade}:${code}`;
      primary.set(k, (primary.get(k) ?? 0) + 1);
    }
  }
  for (const p of Object.values(MB_PLACEMENTS)) {
    for (const code of p.alsoCovers) {
      secondary.set(code, (secondary.get(code) ?? 0) + 1);
    }
  }
  return MB_GRADE_ORDER.map((grade) => {
    const outcomes: MBExpectationRow[] = (MB_EXPECTATIONS[grade] ?? []).map((e) => ({
      code: e.code,
      strand: e.strand,
      text: e.text,
      lessons: primary.get(`${grade}:${e.code}`) ?? 0,
      secondary: secondary.get(`${grade}:${e.code}`) ?? 0,
    }));
    return {
      grade,
      label: MB_GRADE_LABELS[grade],
      outcomes,
      outcomeCount: outcomes.length,
      inDevelopmentCount: outcomes.filter((o) => o.lessons === 0).length,
    };
  });
}

export const MB_COVERAGE: MBGradeCoverage[] = buildCoverage();

/** Lesson count for one MB outcome within its grade (0 when the
 *  outcome is still in development there). */
export function mbExpectationLessonCount(grade: string, code: string): number {
  const g = MB_COVERAGE.find((c) => c.grade === grade);
  return g?.outcomes.find((o) => o.code === code)?.lessons ?? 0;
}

/** Verbatim outcome text for a grade + code ("" if unknown). */
export function mbExpectationText(grade: string, code: string): string {
  return CODE_TEXT[`${grade}:${code}`] ?? "";
}

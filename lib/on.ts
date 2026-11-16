import { CURRICULUM } from "./curriculum";
import {
  ON_PLACEMENTS,
  ON_EXPECTATIONS,
  type ONPlacement,
} from "./on-placements";
import { BC_ONLY_UNITS } from "@/data/bccatalog";
import { SK_ONLY_UNITS } from "@/data/skcatalog";
import { ON_ONLY_LESSON_EXPECTATION, ON_ONLY_UNITS } from "@/data/oncatalog";

/**
 * Ontario catalogue views (ON-0, 2026-11-15) — VIEWS over the
 * existing curriculum registry, never copies, on the BC/US/SK
 * pattern (lib/bc.ts, lib/us.ts, lib/sk.ts). Each placed lesson
 * (audit class A/B, lib/on-placements.ts) is grouped inside its
 * Ontario grade by the strand of its primary expectation — Ontario
 * expectations carry real strand names at every grade, including
 * the two Grade 10 courses (MPM2D: Quadratic Relations, Analytic
 * Geometry, Trigonometry; MFM2P: Measurement and Trigonometry,
 * Modelling Linear Relations, Quadratic Relations). Grade 9 is the
 * single destreamed course MTH1W.
 *
 * Like SK and the US — and unlike BC — the /on routes serve EVERY
 * placed lesson from the shared registry (data/onregistry.ts):
 * Ontario re-places 205 of its 607 lessons to a different grade or
 * course than their Alberta home, so the ON path needs its own
 * rendering route for shared lessons too. Progress is keyed by
 * lesson id, so there is one progress record per lesson in every
 * province whichever path renders it.
 */

/**
 * ON-only lesson placements. The 635-lesson audit CSV predates the
 * ON gap units, so lib/on-placements.ts (generated from that CSV)
 * has no rows for them. Their placements are synthesized here from
 * data/oncatalog.ts ON_ONLY_LESSON_EXPECTATION — the same pattern
 * BC, the US and SK used for their region-only lessons. Class is
 * "A": the lessons are authored at this grade for these
 * expectations. (Ontario expectations are fine-grained — 483
 * across Grades 1-10 — so one gap lesson can carry several sibling
 * expectation codes; SK's registry mapped one outcome per lesson,
 * this one maps a code list.)
 */
function buildONOnlyPlacements(): Record<string, ONPlacement> {
  const out: Record<string, ONPlacement> = {};
  for (const [lessonId, o] of Object.entries(ON_ONLY_LESSON_EXPECTATION)) {
    out[lessonId] = {
      onGrade: o.grade,
      codes: [...o.codes],
      alsoCovers: [],
      cls: "A",
    };
  }
  return out;
}

export const ON_ONLY_PLACEMENTS: Record<string, ONPlacement> =
  buildONOnlyPlacements();

/** Every ON placement: the audit's 607 + the ON-only gap lessons. */
export const ON_ALL_PLACEMENTS: Record<string, ONPlacement> = {
  ...ON_PLACEMENTS,
  ...ON_ONLY_PLACEMENTS,
};

export interface ONLessonEntry {
  id: string;
  code: string;
  title: string;
  /** /on route for this lesson. */
  href: string;
  /** Source line the lesson comes from ("Grade 6", "Grade 10C", "BC"…). */
  sourceGrade: string;
  /** Ontario expectation codes the audit cited for this lesson. */
  codes: string[];
  /** Audit class: "A" same grade/course, "B" re-bucketed. */
  cls: "A" | "B";
  /** True for lessons authored for Ontario's gap expectations. */
  onOnly: boolean;
}

export interface ONUnitView {
  /** Grouping key: the strand name (all grades — Ontario strands
   *  are named at every grade, Grade 10 courses included). */
  group: string;
  title: string;
  /** Always null in the ON view (strand groups carry no single
   *  expectation text; the public map shows texts per expectation). */
  outcomeText: string | null;
  lessons: ONLessonEntry[];
  /** Always null in the ON view: quizzes belong to a lesson's source
   *  unit (one quiz, one record) and are linked from lesson pages. */
  quizHref: null;
}

export interface ONGradeView {
  /** "1".."9" | "10-MPM" | "10-MFM" */
  grade: string;
  label: string;
  units: ONUnitView[];
  lessonCount: number;
}

export const ON_GRADE_ORDER = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10-MPM", "10-MFM",
] as const;

export const ON_GRADE_LABELS: Record<string, string> = {
  "1": "Grade 1",
  "2": "Grade 2",
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  "6": "Grade 6",
  "7": "Grade 7",
  "8": "Grade 8",
  "9": "Grade 9 (MTH1W)",
  "10-MPM": "Grade 10 — Principles of Mathematics (MPM2D)",
  "10-MFM": "Grade 10 — Foundations of Mathematics (MFM2P)",
};

/** /on route grade param for a catalogue key: "3" → "g3",
 *  "10-MPM" → "mpm10", "10-MFM" → "mfm10". */
export function onGradeParamOfKey(key: string): string {
  if (key === "10-MPM") return "mpm10";
  if (key === "10-MFM") return "mfm10";
  return `g${key}`;
}

/** Reverse: the catalogue key for a /on route grade param. */
export function onKeyOfGradeParam(param: string): string | null {
  if (param === "mpm10") return "10-MPM";
  if (param === "mfm10") return "10-MFM";
  const m = param.match(/^g([1-9])$/);
  return m ? m[1] : null;
}

/** The /on route grade param for a lesson, or null when the lesson
 *  has no ON placement (class C). */
export function onGradeParamOfLesson(lessonId: string): string | null {
  const p = ON_ALL_PLACEMENTS[lessonId];
  return p ? onGradeParamOfKey(p.onGrade) : null;
}

/** Expectation key -> strand name, from the generated expectation
 *  list. Keys are grade-prefixed ("10-MFM:A1.1") because Grade 10
 *  codes repeat across the two courses. */
const CODE_STRAND: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const [grade, expectations] of Object.entries(ON_EXPECTATIONS)) {
    for (const e of expectations) out[`${grade}:${e.code}`] = e.strand;
  }
  return out;
})();

/** Expectation key -> verbatim expectation text. */
const CODE_TEXT: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const [grade, expectations] of Object.entries(ON_EXPECTATIONS)) {
    for (const e of expectations) out[`${grade}:${e.code}`] = e.text;
  }
  return out;
})();

/** Strand display order per grade: the order strands first appear
 *  in the official expectation list for that grade. */
const STRAND_ORDER_BY_GRADE: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = {};
  for (const [grade, expectations] of Object.entries(ON_EXPECTATIONS)) {
    const order: string[] = [];
    for (const e of expectations) {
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

/** Natural ON expectation-code order ("B1.2" < "B1.10",
 *  "C3.1" < "D1.1"): letter, then numeric segments. */
function codeCompare(a: string, b: string): number {
  const pa = a.match(/^([A-Z]+)(\d+)\.(\d+)$/);
  const pb = b.match(/^([A-Z]+)(\d+)\.(\d+)$/);
  if (pa && pb) {
    if (pa[1] !== pb[1]) return pa[1] < pb[1] ? -1 : 1;
    const d1 = Number(pa[2]) - Number(pb[2]);
    if (d1 !== 0) return d1;
    return Number(pa[3]) - Number(pb[3]);
  }
  return a < b ? -1 : a > b ? 1 : 0;
}

/** The strand an ON expectation belongs to within its grade
 *  ("" when the code is unknown — cannot happen for placed codes,
 *  which the generator verified against the reference). */
export function onStrandOfCode(grade: string, code: string): string {
  return CODE_STRAND[`${grade}:${code}`] ?? "";
}

function buildCatalogue(): ONGradeView[] {
  // key -> strand -> entries (insertion order = source order:
  // CURRICULUM iterates the Canadian lines in grade order, then the
  // BC-only units, then the SK-only units, then the ON-only units).
  const byKey = new Map<string, Map<string, ONLessonEntry[]>>();
  const lines = [
    ...CURRICULUM.map((g) => ({
      label: g.label,
      onOnly: false,
      units: g.units.map((u) => ({
        unitId: u.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    })),
    {
      label: "BC",
      onOnly: false,
      units: BC_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "SK",
      onOnly: false,
      units: SK_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "ON",
      onOnly: true,
      units: ON_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
  ];
  for (const line of lines) {
    for (const unit of line.units) {
      for (const lesson of unit.lessons) {
        const p = ON_ALL_PLACEMENTS[lesson.id];
        if (!p) continue; // class C: no ON home
        const key = p.onGrade;
        const group = onStrandOfCode(key, p.codes[0]);
        let groups = byKey.get(key);
        if (!groups) byKey.set(key, (groups = new Map()));
        let list = groups.get(group);
        if (!list) groups.set(group, (list = []));
        list.push({
          id: lesson.id,
          code: lesson.code,
          title: lesson.title,
          href: `/on/${onGradeParamOfKey(key)}/learn/${unit.unitId}/${lesson.id}`,
          sourceGrade: line.label,
          codes: p.codes,
          cls: p.cls,
          onOnly: line.onOnly,
        });
      }
    }
  }

  return ON_GRADE_ORDER.map((grade) => {
    const groups = byKey.get(grade) ?? new Map<string, ONLessonEntry[]>();
    const units: ONUnitView[] = [...groups.keys()]
      .sort((a, b) => strandRank(grade, a) - strandRank(grade, b))
      .map((group) => {
        const lessons = groups.get(group) ?? [];
        // Within a strand, order by primary expectation code,
        // keeping source order inside one expectation.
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
      label: ON_GRADE_LABELS[grade],
      units,
      lessonCount: units.reduce((n, u) => n + u.lessons.length, 0),
    };
  });
}

export const ON_CATALOGUE: ONGradeView[] = buildCatalogue();

export function onGradeView(grade: string): ONGradeView | null {
  return ON_CATALOGUE.find((g) => g.grade === grade) ?? null;
}

/** Placed (A/B) lesson count from the audit — 607. */
export const ON_PLACED_COUNT: number = Object.keys(ON_PLACEMENTS).length;

/** ON-only gap lessons integrated (0 in ON-0). */
export const ON_ONLY_COUNT: number = Object.keys(ON_ONLY_PLACEMENTS).length;

/** Lessons visible in the ON catalogue. */
export const ON_CATALOGUE_COUNT: number = ON_CATALOGUE.reduce(
  (n, g) => n + g.lessonCount,
  0,
);

// ---------------------------------------------------------------------
// Public curriculum map data (/curriculum/on)
// ---------------------------------------------------------------------

export interface ONExpectationRow {
  code: string;
  strand: string;
  /** The expectation text, verbatim. */
  text: string;
  /** Lessons placed at this expectation (primary citations,
   *  including ON-only gap lessons once integrated). */
  lessons: number;
  /** Lessons the audit credits with covering this expectation
   *  secondarily — the audit's "thin" coverage. A thin expectation
   *  has lessons === 0 and secondary > 0; it still reads "In
   *  development" until it has lessons of its own. */
  secondary: number;
}

export interface ONGradeCoverage {
  grade: string;
  label: string;
  outcomes: ONExpectationRow[];
  outcomeCount: number;
  inDevelopmentCount: number;
}

function buildCoverage(): ONGradeCoverage[] {
  // Counts are keyed grade-prefixed ("10-MFM:A1.1"): Grade 10 codes
  // repeat across the two courses, and a lesson's secondary coverage
  // can sit in a different grade or course than its placement.
  const primary = new Map<string, number>();
  const secondary = new Map<string, number>();
  for (const p of Object.values(ON_ALL_PLACEMENTS)) {
    for (const code of p.codes) {
      const k = `${p.onGrade}:${code}`;
      primary.set(k, (primary.get(k) ?? 0) + 1);
    }
  }
  for (const p of Object.values(ON_PLACEMENTS)) {
    for (const code of p.alsoCovers) {
      secondary.set(code, (secondary.get(code) ?? 0) + 1);
    }
  }
  return ON_GRADE_ORDER.map((grade) => {
    const outcomes: ONExpectationRow[] = (ON_EXPECTATIONS[grade] ?? []).map((e) => ({
      code: e.code,
      strand: e.strand,
      text: e.text,
      lessons: primary.get(`${grade}:${e.code}`) ?? 0,
      secondary: secondary.get(`${grade}:${e.code}`) ?? 0,
    }));
    return {
      grade,
      label: ON_GRADE_LABELS[grade],
      outcomes,
      outcomeCount: outcomes.length,
      inDevelopmentCount: outcomes.filter((o) => o.lessons === 0).length,
    };
  });
}

export const ON_COVERAGE: ONGradeCoverage[] = buildCoverage();

/** Lesson count for one ON expectation within its grade (0 when
 *  the expectation is still in development there). */
export function onExpectationLessonCount(grade: string, code: string): number {
  const g = ON_COVERAGE.find((c) => c.grade === grade);
  return g?.outcomes.find((o) => o.code === code)?.lessons ?? 0;
}

/** Verbatim expectation text for a grade + code ("" if unknown). */
export function onExpectationText(grade: string, code: string): string {
  return CODE_TEXT[`${grade}:${code}`] ?? "";
}

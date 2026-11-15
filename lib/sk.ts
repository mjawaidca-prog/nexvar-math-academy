import { CURRICULUM } from "./curriculum";
import {
  SK_PLACEMENTS,
  SK_OUTCOMES,
  type SKPlacement,
} from "./sk-placements";
import { BC_ONLY_UNITS } from "@/data/bccatalog";
import { SK_ONLY_LESSON_OUTCOME, SK_ONLY_UNITS } from "@/data/skcatalog";

/**
 * Saskatchewan catalogue views (SK-0, 2026-11-15) — VIEWS over the
 * existing curriculum registry, never copies, on the BC/US pattern
 * (lib/bc.ts, lib/us.ts). Each placed lesson (audit class A/B,
 * lib/sk-placements.ts) is grouped inside its SK grade — Grades 1–9
 * grouped by SK outcome strand (Number, Patterns and Relations,
 * Shape and Space, Statistics and Probability), Grade 10 grouped by
 * outcome inside its pathway: Saskatchewan runs exactly two Grade 10
 * courses, the combined Foundations of Mathematics and Pre-calculus
 * 10 (FP10) and Workplace and Apprenticeship Mathematics 10 (WA10).
 *
 * Unlike BC — whose shared lessons link to their canonical Alberta
 * URLs — the /sk routes serve EVERY placed lesson from the shared
 * registry (data/skregistry.ts), like the /us routes: SK re-places
 * so many lessons across grades (216 of 589) that the SK path needs
 * its own rendering route for shared lessons too. Progress is keyed
 * by lesson id, so there is one progress record per lesson in every
 * province whichever path renders it.
 */

/**
 * SK-only lesson placements. The 624-lesson audit CSV predates the
 * SK gap units, so lib/sk-placements.ts (generated from that CSV)
 * has no rows for them. Their placements are synthesized here from
 * data/skcatalog.ts SK_ONLY_LESSON_OUTCOME — the same pattern BC
 * used for BC-only lessons and the US used for US-only lessons.
 * Class is "A": the lessons are authored at this grade for this
 * outcome. (Empty in SK-0; the gap units integrate separately.)
 */
function buildSKOnlyPlacements(): Record<string, SKPlacement> {
  const out: Record<string, SKPlacement> = {};
  for (const [lessonId, o] of Object.entries(SK_ONLY_LESSON_OUTCOME)) {
    out[lessonId] = {
      skGrade: o.grade,
      codes: [o.outcome],
      alsoCovers: [],
      cls: "A",
    };
  }
  return out;
}

export const SK_ONLY_PLACEMENTS: Record<string, SKPlacement> =
  buildSKOnlyPlacements();

/** Every SK placement: the audit's 589 + the SK-only gap lessons. */
export const SK_ALL_PLACEMENTS: Record<string, SKPlacement> = {
  ...SK_PLACEMENTS,
  ...SK_ONLY_PLACEMENTS,
};

export interface SKLessonEntry {
  id: string;
  code: string;
  title: string;
  /** /sk route for this lesson. */
  href: string;
  /** Source line the lesson comes from ("Grade 6", "Grade 10C", "BC"…). */
  sourceGrade: string;
  /** SK outcome codes the audit cited for this lesson. */
  codes: string[];
  /** Audit class: "A" same grade/pathway, "B" re-bucketed. */
  cls: "A" | "B";
  /** True for lessons authored for Saskatchewan's gap outcomes. */
  skOnly: boolean;
}

export interface SKUnitView {
  /** Grouping key: the strand name (Grades 1–9) or the outcome
   *  code (Grade 10 pathways, whose outcomes carry no strand). */
  group: string;
  title: string;
  /** Verbatim outcome text for pathway groups; null for strands. */
  outcomeText: string | null;
  lessons: SKLessonEntry[];
  /** Always null in the SK view: quizzes belong to a lesson's source
   *  unit (one quiz, one record) and are linked from lesson pages. */
  quizHref: null;
}

export interface SKGradeView {
  /** "1".."9" | "10-FP" | "10-WA" */
  grade: string;
  label: string;
  units: SKUnitView[];
  lessonCount: number;
}

export const SK_GRADE_ORDER = [
  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10-FP", "10-WA",
] as const;

export const SK_GRADE_LABELS: Record<string, string> = {
  "1": "Grade 1",
  "2": "Grade 2",
  "3": "Grade 3",
  "4": "Grade 4",
  "5": "Grade 5",
  "6": "Grade 6",
  "7": "Grade 7",
  "8": "Grade 8",
  "9": "Grade 9",
  "10-FP": "Foundations of Mathematics and Pre-calculus 10",
  "10-WA": "Workplace and Apprenticeship Mathematics 10",
};

/** /sk route grade param for a catalogue key: "3" → "g3",
 *  "10-FP" → "fp10", "10-WA" → "wa10". */
export function skGradeParamOfKey(key: string): string {
  if (key === "10-FP") return "fp10";
  if (key === "10-WA") return "wa10";
  return `g${key}`;
}

/** Reverse: the catalogue key for a /sk route grade param. */
export function skKeyOfGradeParam(param: string): string | null {
  if (param === "fp10") return "10-FP";
  if (param === "wa10") return "10-WA";
  const m = param.match(/^g([1-9])$/);
  return m ? m[1] : null;
}

/** The /sk route grade param for a lesson, or null when the lesson
 *  has no SK placement (class C). */
export function skGradeParamOfLesson(lessonId: string): string | null {
  const p = SK_ALL_PLACEMENTS[lessonId];
  return p ? skGradeParamOfKey(p.skGrade) : null;
}

/** SK's four official strands, in curriculum order. */
export const SK_STRAND_ORDER = [
  "Number",
  "Patterns and Relations",
  "Shape and Space",
  "Statistics and Probability",
] as const;

const STRAND_OF_PREFIX: Record<string, string> = {
  N: "Number",
  P: "Patterns and Relations",
  SS: "Shape and Space",
  SP: "Statistics and Probability",
};

/** The strand an SK outcome code belongs to ("" for FP10/WA10
 *  codes, whose outcomes carry no strand). */
export function skStrandOfCode(code: string): string {
  const m = code.match(/^([A-Z]+)/);
  return m ? (STRAND_OF_PREFIX[m[1]] ?? "") : "";
}

function strandRank(strand: string): number {
  const i = (SK_STRAND_ORDER as readonly string[]).indexOf(strand);
  return i === -1 ? 999 : i;
}

/** Natural SK outcome-code order ("N6.2" < "N6.10", "SS9.1" <
 *  "SS10..."-safe): prefix, then numeric segments. */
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

/** Outcome code -> its grade key, from the generated outcome list. */
const CODE_GRADE: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const [grade, outcomes] of Object.entries(SK_OUTCOMES)) {
    for (const o of outcomes) out[o.code] = grade;
  }
  return out;
})();

/** Outcome code -> verbatim outcome text. */
const CODE_TEXT: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const outcomes of Object.values(SK_OUTCOMES)) {
    for (const o of outcomes) out[o.code] = o.text;
  }
  return out;
})();

function buildCatalogue(): SKGradeView[] {
  // key -> group -> entries (insertion order = source order:
  // CURRICULUM iterates the Canadian lines in grade order, then the
  // BC-only units, then the SK-only units).
  const byKey = new Map<string, Map<string, SKLessonEntry[]>>();
  const lines = [
    ...CURRICULUM.map((g) => ({
      label: g.label,
      skOnly: false,
      units: g.units.map((u) => ({
        unitId: u.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    })),
    {
      label: "BC",
      skOnly: false,
      units: BC_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
    {
      label: "SK",
      skOnly: true,
      units: SK_ONLY_UNITS.map((u) => ({
        unitId: u.meta.unitId,
        lessons: u.lessons.map((l) => ({ id: l.id, code: l.code, title: l.title })),
      })),
    },
  ];
  for (const line of lines) {
    for (const unit of line.units) {
      for (const lesson of unit.lessons) {
        const p = SK_ALL_PLACEMENTS[lesson.id];
        if (!p) continue; // class C: no SK home
        const key = p.skGrade;
        const primary = p.codes[0];
        // Grades 1–9 group by strand; the Grade 10 pathways group
        // by outcome (their outcomes carry no strand).
        const group =
          key === "10-FP" || key === "10-WA"
            ? primary
            : skStrandOfCode(primary);
        let groups = byKey.get(key);
        if (!groups) byKey.set(key, (groups = new Map()));
        let list = groups.get(group);
        if (!list) groups.set(group, (list = []));
        list.push({
          id: lesson.id,
          code: lesson.code,
          title: lesson.title,
          href: `/sk/${skGradeParamOfKey(key)}/learn/${unit.unitId}/${lesson.id}`,
          sourceGrade: line.label,
          codes: p.codes,
          cls: p.cls,
          skOnly: line.skOnly,
        });
      }
    }
  }

  return SK_GRADE_ORDER.map((grade) => {
    const groups = byKey.get(grade) ?? new Map<string, SKLessonEntry[]>();
    const isPathway = grade === "10-FP" || grade === "10-WA";
    const outcomeOrder = SK_OUTCOMES[grade] ?? [];
    const units: SKUnitView[] = [...groups.keys()]
      .sort((a, b) => {
        if (isPathway) {
          const ia = outcomeOrder.findIndex((o) => o.code === a);
          const ib = outcomeOrder.findIndex((o) => o.code === b);
          return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
        }
        return strandRank(a) - strandRank(b);
      })
      .map((group) => {
        const lessons = groups.get(group) ?? [];
        if (!isPathway) {
          // Within a strand, order by primary outcome code, keeping
          // source order inside one outcome.
          lessons.sort((x, y) => codeCompare(x.codes[0], y.codes[0]));
        }
        return {
          group,
          title: group,
          outcomeText: isPathway ? (CODE_TEXT[group] ?? null) : null,
          lessons,
          quizHref: null,
        };
      });
    return {
      grade,
      label: SK_GRADE_LABELS[grade],
      units,
      lessonCount: units.reduce((n, u) => n + u.lessons.length, 0),
    };
  });
}

export const SK_CATALOGUE: SKGradeView[] = buildCatalogue();

export function skGradeView(grade: string): SKGradeView | null {
  return SK_CATALOGUE.find((g) => g.grade === grade) ?? null;
}

/** Placed (A/B) lesson count from the audit — 589. */
export const SK_PLACED_COUNT: number = Object.keys(SK_PLACEMENTS).length;

/** SK-only gap lessons integrated (0 in SK-0). */
export const SK_ONLY_COUNT: number = Object.keys(SK_ONLY_PLACEMENTS).length;

/** Lessons visible in the SK catalogue. */
export const SK_CATALOGUE_COUNT: number = SK_CATALOGUE.reduce(
  (n, g) => n + g.lessonCount,
  0,
);

// ---------------------------------------------------------------------
// Public curriculum map data (/curriculum/sk)
// ---------------------------------------------------------------------

export interface SKOutcomeRow {
  code: string;
  strand: string;
  /** The outcome text, verbatim. */
  text: string;
  /** Lessons placed at this outcome (primary citations, including
   *  SK-only gap lessons once integrated). */
  lessons: number;
  /** Lessons the audit credits with covering this outcome
   *  secondarily — the audit's "thin" coverage. A thin outcome has
   *  lessons === 0 and secondary > 0; it still reads "In
   *  development" until it has lessons of its own. */
  secondary: number;
}

export interface SKGradeCoverage {
  grade: string;
  label: string;
  outcomes: SKOutcomeRow[];
  outcomeCount: number;
  inDevelopmentCount: number;
}

function buildCoverage(): SKGradeCoverage[] {
  const primary = new Map<string, number>();
  const secondary = new Map<string, number>();
  for (const p of Object.values(SK_ALL_PLACEMENTS)) {
    for (const code of p.codes) primary.set(code, (primary.get(code) ?? 0) + 1);
  }
  for (const p of Object.values(SK_PLACEMENTS)) {
    for (const code of p.alsoCovers) {
      secondary.set(code, (secondary.get(code) ?? 0) + 1);
    }
  }
  return SK_GRADE_ORDER.map((grade) => {
    const outcomes: SKOutcomeRow[] = (SK_OUTCOMES[grade] ?? []).map((o) => ({
      code: o.code,
      strand: o.strand,
      text: o.text,
      lessons: primary.get(o.code) ?? 0,
      secondary: secondary.get(o.code) ?? 0,
    }));
    return {
      grade,
      label: SK_GRADE_LABELS[grade],
      outcomes,
      outcomeCount: outcomes.length,
      inDevelopmentCount: outcomes.filter((o) => o.lessons === 0).length,
    };
  });
}

export const SK_COVERAGE: SKGradeCoverage[] = buildCoverage();

/** Lesson count for one SK outcome within its grade (0 when the
 *  outcome is still in development there). */
export function skOutcomeLessonCount(grade: string, code: string): number {
  const g = SK_COVERAGE.find((c) => c.grade === grade);
  return g?.outcomes.find((o) => o.code === code)?.lessons ?? 0;
}

/** Display form of a verbatim SK outcome text: the source's " | "
 *  clause separators become a readable list ("… including:
 *  greater than one million; less than one thousandth …"). The
 *  generated data stays verbatim; only rendering normalizes. */
export function skOutcomeDisplayText(text: string): string {
  const parts = text.split(" | ").map((s) => s.trim()).filter(Boolean);
  if (parts.length <= 1) return text.trim();
  return `${parts[0]} ${parts.slice(1).join("; ")}`;
}

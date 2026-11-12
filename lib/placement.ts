import { ALL_UNITS, type UnitCatalog } from "@/data/catalog";
import { G1_ALL_UNITS } from "@/data/g1catalog";
import { G2_ALL_UNITS } from "@/data/g2catalog";
import { G3_ALL_UNITS } from "@/data/g3catalog";
import { G4_ALL_UNITS } from "@/data/g4catalog";
import { G5_ALL_UNITS } from "@/data/g5catalog";
import { G7_ALL_UNITS } from "@/data/g7catalog";
import { G8_ALL_UNITS } from "@/data/g8catalog";
import { G9_ALL_UNITS } from "@/data/g9catalog";
import { C10_ALL_UNITS } from "@/data/c10catalog";
import { QUIZ_A as U04_QUIZ_A } from "@/data/u04";
import { CURRICULUM, learnHref } from "@/lib/curriculum";

/**
 * "Find your level" placement check (upgrade plan v2, item 3).
 *
 * Every question comes from an existing Quiz A set — verbatim, never
 * invented, altered or re-solved — and answers are checked by the
 * shared QuestionRunner checker, exactly as the real quizzes check
 * them. The check writes NO progress records; it only recommends a
 * starting grade.
 *
 * Each grade's block is 3 questions, drawn deterministically: three
 * units spread evenly across the grade, one question from each at a
 * spread position in that unit's Quiz A (early / middle / late), so
 * the same grade always asks the same three questions.
 */

export interface PlacementQuestion {
  grade: number;
  unitId: string;
  unitTitle: string;
  n: number;
  question: string;
  choices?: string[];
  answer: string;
  accept?: string[];
}

interface QuizSource {
  unitId: string;
  title: string;
  items: {
    n: number;
    question: string;
    choices?: string[];
    answer: string;
    accept?: string[];
  }[];
}

function catalogSources(units: UnitCatalog[]): QuizSource[] {
  return units.map((u) => ({
    unitId: u.meta.unitId,
    title: u.meta.title,
    items: u.quiz.A,
  }));
}

/** Grade lines by placement grade. Grade 6 is the legacy line (its
 *  fractions unit u04 keeps a standalone Quiz A in data/u04.ts);
 *  Grade 10 placement draws on the 10C (academic) stream's quizzes —
 *  the result names both streams. */
const GRADE_SOURCES: { grade: number; sources: QuizSource[] }[] = [
  { grade: 1, sources: catalogSources(G1_ALL_UNITS) },
  { grade: 2, sources: catalogSources(G2_ALL_UNITS) },
  { grade: 3, sources: catalogSources(G3_ALL_UNITS) },
  { grade: 4, sources: catalogSources(G4_ALL_UNITS) },
  { grade: 5, sources: catalogSources(G5_ALL_UNITS) },
  {
    grade: 6,
    sources: [
      ...catalogSources(ALL_UNITS),
      { unitId: "u04", title: "Fractions", items: U04_QUIZ_A },
    ],
  },
  { grade: 7, sources: catalogSources(G7_ALL_UNITS) },
  { grade: 8, sources: catalogSources(G8_ALL_UNITS) },
  { grade: 9, sources: catalogSources(G9_ALL_UNITS) },
  { grade: 10, sources: catalogSources(C10_ALL_UNITS) },
];

export const BLOCK_SIZE = 3;
/** Positions inside each 10-question Quiz A: early, middle, late. */
const ITEM_SPOTS = [1, 4, 8];

/** Evenly spaced picks: q indices into a list of m, in order. */
function spacedIndices(m: number, q: number): number[] {
  const out: number[] = [];
  for (let j = 0; j < q; j++) {
    out.push(Math.floor(((j + 0.5) * m) / q));
  }
  return out;
}

function blockForGrade(grade: number, sources: QuizSource[]): PlacementQuestion[] {
  const withItems = sources.filter((s) => s.items.length > 0);
  const unitIdx = spacedIndices(withItems.length, BLOCK_SIZE);
  return unitIdx.map((ui, i) => {
    const src = withItems[ui];
    const spot = Math.min(ITEM_SPOTS[i], src.items.length - 1);
    const item = src.items[spot];
    return {
      grade,
      unitId: src.unitId,
      unitTitle: src.title,
      n: item.n,
      question: item.question,
      choices: item.choices,
      answer: item.answer,
      accept: item.accept,
    };
  });
}

/** One 3-question block per grade, keyed by grade (1–10). */
export const PLACEMENT_BLOCKS: Record<number, PlacementQuestion[]> =
  Object.fromEntries(
    GRADE_SOURCES.map(({ grade, sources }) => [
      grade,
      blockForGrade(grade, sources),
    ])
  );

export interface GradeStartInfo {
  grade: number;
  gradeHref: string;
  firstUnitId: string;
  firstUnitTitle: string;
  firstLessonId: string;
  firstLessonTitle: string;
  firstLessonHref: string;
}

const LINE_LABEL: Record<number, string> = {
  1: "Grade 1",
  2: "Grade 2",
  3: "Grade 3",
  4: "Grade 4",
  5: "Grade 5",
  6: "Grade 6",
  7: "Grade 7",
  8: "Grade 8",
  9: "Grade 9",
  10: "Grade 10C",
};

function startInfoFor(grade: number): GradeStartInfo {
  const line = CURRICULUM.find((g) => g.label === LINE_LABEL[grade]);
  const unit = line?.units[0];
  const lesson = unit?.lessons[0];
  return {
    grade,
    gradeHref: `/grades/${grade}`,
    firstUnitId: unit?.unitId ?? "",
    firstUnitTitle: unit?.title ?? "",
    firstLessonId: lesson?.id ?? "",
    firstLessonTitle: lesson?.title ?? "",
    firstLessonHref:
      unit && lesson ? learnHref(unit.unitId, lesson.id) : `/grades/${grade}`,
  };
}

/** Where each recommended grade begins: its page, first unit, first lesson. */
export const PLACEMENT_START_INFO: Record<number, GradeStartInfo> =
  Object.fromEntries(
    GRADE_SOURCES.map(({ grade }) => [grade, startInfoFor(grade)])
  );

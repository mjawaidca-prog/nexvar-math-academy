// Unified lesson-content registry for the US routes (US-0, 2026-11-15).
//
// The Canadian catalogues are per-grade files (data/g1catalog.ts …
// data/c10catalog.ts, data/t3catalog.ts, legacy Grade 6 in
// data/catalog.ts) plus the BC-only units (data/bccatalog.ts), the
// US-only units (data/uscatalog.ts, integrated 2026-11-15) and the
// legacy U04 fractions registry (data/lessons/index.ts). BC's routes
// only ever needed the BC-only registry; the US catalogue re-places
// lessons from EVERY line, so the /us routes resolve content from
// this single merged view. It is a view over the same UnitCatalog
// objects — never copies — so a lesson keeps one content source and
// one progress record (progress is keyed by lesson id) in every
// region.
import { buildUnit, type UnitCatalog, type CatalogLessonData } from "./catalog";
import { UNIT_CATALOG as G6_UNIT_CATALOG } from "./catalog";
import { G1_UNIT_CATALOG } from "./g1catalog";
import { G2_UNIT_CATALOG } from "./g2catalog";
import { G3_UNIT_CATALOG } from "./g3catalog";
import { G4_UNIT_CATALOG } from "./g4catalog";
import { G5_UNIT_CATALOG } from "./g5catalog";
import { G7_UNIT_CATALOG } from "./g7catalog";
import { G8_UNIT_CATALOG } from "./g8catalog";
import { G9_UNIT_CATALOG } from "./g9catalog";
import { C10_UNIT_CATALOG } from "./c10catalog";
import { T3_UNIT_CATALOG } from "./t3catalog";
import { BC_ONLY_UNITS } from "./bccatalog";
import { US_ONLY_UNITS } from "./uscatalog";
import { LESSON_CONTENT } from "./lessons/index";
import { QUIZ_A, U04_LESSONS, type PracticeItem, type QuizItem } from "./u04";
import { QUIZB_ITEMS } from "./lessons/quizb";

// U04 (Grade 6 fractions, f1–f11) predates the UnitCatalog shape: its
// content lives in data/lessons/index.ts and its Quiz A in the older
// QuizItem shape (no type/hints — quizzes run withHints=false, and
// gates ride on the item's gate flag, as QUIZ_MASTERY records). Adapt
// it here, once, so every route sees one shape. Meta mirrors the
// splice lib/curriculum.ts applies to the Grade 6 line.
function quizItemToPractice(q: QuizItem): PracticeItem {
  return {
    n: q.n,
    type: q.choices ? "mc" : "short",
    question: q.question,
    choices: q.choices,
    answer: q.answer,
    accept: q.accept,
    hints: ["", "", ""],
    gate: q.gate,
  };
}

const U04_UNIT: UnitCatalog = buildUnit(
  {
    unitId: "u04",
    unitSlug: "u04",
    title: "Fractions",
    outcome: "AB-MAT6-N5/N6",
    badge: "Fraction Master",
  },
  U04_LESSONS,
  Object.fromEntries(
    Object.entries(LESSON_CONTENT).map(([id, c]) => [
      id,
      { goal: c.goal, vocab: c.vocab, teaching: c.teaching, items: c.items } as CatalogLessonData,
    ]),
  ),
  { A: QUIZ_A.map(quizItemToPractice), B: QUIZB_ITEMS },
);

export const US_UNIT_CATALOG: Record<string, UnitCatalog> = {
  ...G1_UNIT_CATALOG,
  ...G2_UNIT_CATALOG,
  ...G3_UNIT_CATALOG,
  ...G4_UNIT_CATALOG,
  ...G5_UNIT_CATALOG,
  ...G6_UNIT_CATALOG,
  u04: U04_UNIT,
  ...G7_UNIT_CATALOG,
  ...G8_UNIT_CATALOG,
  ...G9_UNIT_CATALOG,
  ...C10_UNIT_CATALOG,
  ...T3_UNIT_CATALOG,
  ...Object.fromEntries(BC_ONLY_UNITS.map((u) => [u.meta.unitId, u])),
  ...Object.fromEntries(US_ONLY_UNITS.map((u) => [u.meta.unitId, u])),
};

export const US_ALL_UNITS: UnitCatalog[] = Object.values(US_UNIT_CATALOG);

export function getUSUnit(unitId: string): UnitCatalog | undefined {
  return US_UNIT_CATALOG[unitId];
}

export function getUSUnitLesson(
  unitId: string,
  lessonId: string,
): { unit: UnitCatalog; lesson: UnitCatalog["lessons"][number]; content: CatalogLessonData } | undefined {
  const unit = getUSUnit(unitId);
  if (!unit) return undefined;
  const lesson = unit.lessons.find((l) => l.id === lessonId);
  const content = unit.data[lessonId];
  if (!lesson || !content) return undefined;
  return { unit, lesson, content };
}

const LESSON_TO_UNIT = new Map<string, string>();
for (const u of US_ALL_UNITS) {
  for (const l of u.lessons) LESSON_TO_UNIT.set(l.id, u.meta.unitId);
}

/** The source unit a lesson belongs to (its Canadian home unit). */
export function usUnitIdOfLesson(lessonId: string): string | null {
  return LESSON_TO_UNIT.get(lessonId) ?? null;
}

export function getUSLesson(
  lessonId: string,
): { unit: UnitCatalog; lesson: UnitCatalog["lessons"][number]; content: CatalogLessonData } | undefined {
  const unitId = usUnitIdOfLesson(lessonId);
  return unitId ? getUSUnitLesson(unitId, lessonId) : undefined;
}

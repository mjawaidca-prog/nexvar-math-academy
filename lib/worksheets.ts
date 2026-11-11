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
import { T3_ALL_UNITS } from "@/data/t3catalog";
import { U04_LESSONS, type PracticeItem } from "@/data/u04";
import { LESSON_CONTENT } from "@/data/lessons/index";
import type { VisualSpec } from "@/data/visuals";
import { unitOf, gradeLabelOfUnit } from "@/lib/curriculum";

/**
 * Printable worksheets (upgrade plan v2, item 2): ONE worksheet per
 * unit, generated from the unit's own practice items — the same
 * questions the practice runners serve, with the item data's own
 * answers for the key. Nothing here invents, alters or re-solves a
 * question: text, choices and answers are printed verbatim.
 *
 * Selection is deterministic — the same unit always yields the same
 * worksheet, so a teacher can assign "the" worksheet for a unit:
 * a fixed question budget is shared round-robin across the unit's
 * lessons (in catalog order), and inside a lesson the picks are
 * evenly spaced through its item list.
 */

export interface WorksheetQuestion {
  /** 1-based position on the worksheet. */
  n: number;
  lessonCode: string;
  lessonTitle: string;
  type: "short" | "mc";
  question: string;
  choices?: string[];
  /** The item data's canonical answer, verbatim. */
  answer: string;
  visual?: VisualSpec;
}

export interface Worksheet {
  unitId: string;
  gradeLabel: string;
  unitTitle: string;
  outcome: string;
  badge: string;
  lessonCount: number;
  /** Total practice items across the unit's lessons. */
  poolSize: number;
  questions: WorksheetQuestion[];
}

interface LessonItems {
  code: string;
  title: string;
  items: PracticeItem[];
}

const ALL_CATALOGS: UnitCatalog[][] = [
  G1_ALL_UNITS,
  G2_ALL_UNITS,
  G3_ALL_UNITS,
  G4_ALL_UNITS,
  G5_ALL_UNITS,
  ALL_UNITS, // legacy Grade 6 (u04 is spliced in below)
  G7_ALL_UNITS,
  G8_ALL_UNITS,
  G9_ALL_UNITS,
  C10_ALL_UNITS,
  T3_ALL_UNITS,
];

const UNIT_LESSON_ITEMS = new Map<string, LessonItems[]>();
for (const units of ALL_CATALOGS) {
  for (const unit of units) {
    UNIT_LESSON_ITEMS.set(
      unit.meta.unitId,
      unit.lessons.map((l) => ({
        code: l.code,
        title: l.title,
        items: unit.data[l.id]?.items ?? [],
      }))
    );
  }
}
// Grade 6's fractions unit keeps its items in the legacy lesson
// registry (data/lessons) rather than a UnitCatalog data record.
UNIT_LESSON_ITEMS.set(
  "u04",
  U04_LESSONS.map((l) => ({
    code: l.code,
    title: l.title,
    items: LESSON_CONTENT[l.id]?.items ?? [],
  }))
);

/** Aim for ~12 questions per worksheet; small units (≤3 lessons) may
 *  draw up to the 16-question cap so the sheet still feels complete. */
const TARGET_QUESTIONS = 12;
const MAX_QUESTIONS = 16;

/** Distribute `total` across lessons round-robin, in lesson order,
 *  never taking more from a lesson than it has items. */
function distribute(total: number, counts: number[]): number[] {
  const quotas = counts.map(() => 0);
  let remaining = total;
  while (remaining > 0) {
    let progressed = false;
    for (let i = 0; i < counts.length && remaining > 0; i++) {
      if (quotas[i] < counts[i]) {
        quotas[i]++;
        remaining--;
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return quotas;
}

/** Evenly spaced picks: q indices into a list of m, in item order. */
function spacedIndices(m: number, q: number): number[] {
  const out: number[] = [];
  for (let j = 0; j < q; j++) {
    out.push(Math.floor(((j + 0.5) * m) / q));
  }
  return out;
}

export function worksheetForUnit(unitId: string): Worksheet | null {
  const unit = unitOf(unitId);
  const lessons = UNIT_LESSON_ITEMS.get(unitId);
  if (!unit || !lessons) return null;

  const poolSize = lessons.reduce((n, l) => n + l.items.length, 0);
  const withItems = lessons.filter((l) => l.items.length > 0);
  const budget = Math.min(
    poolSize,
    withItems.length <= 3 ? MAX_QUESTIONS : TARGET_QUESTIONS
  );
  const quotas = distribute(
    budget,
    withItems.map((l) => l.items.length)
  );

  const questions: WorksheetQuestion[] = [];
  withItems.forEach((lesson, li) => {
    for (const idx of spacedIndices(lesson.items.length, quotas[li])) {
      const item = lesson.items[idx];
      questions.push({
        n: questions.length + 1,
        lessonCode: lesson.code,
        lessonTitle: lesson.title,
        type: item.type,
        question: item.question,
        choices: item.choices,
        answer: item.answer,
        visual: item.visual,
      });
    }
  });

  return {
    unitId,
    gradeLabel: gradeLabelOfUnit(unitId) ?? "",
    unitTitle: unit.title,
    outcome: unit.outcome,
    badge: unit.badge,
    lessonCount: unit.lessons.length,
    poolSize,
    questions,
  };
}

export interface WorksheetSummary {
  unitId: string;
  questionCount: number;
  poolSize: number;
}

/** Per-unit question counts for the index page, in registry order. */
export function worksheetSummaries(): WorksheetSummary[] {
  const out: WorksheetSummary[] = [];
  for (const unitId of UNIT_LESSON_ITEMS.keys()) {
    const ws = worksheetForUnit(unitId);
    if (ws) {
      out.push({
        unitId,
        questionCount: ws.questions.length,
        poolSize: ws.poolSize,
      });
    }
  }
  return out;
}

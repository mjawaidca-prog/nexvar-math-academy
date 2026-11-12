import { prisma } from "./db";
import { utcDateKey, utcDateOnly } from "./progress";
import { lessonInfo } from "./curriculum";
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

/**
 * Spaced Review round (improvement plan v2, item 5): questions a
 * student misses in practice come back later on a widening schedule
 * until they stick — the IXL-style retention loop.
 *
 * A stored review row is only (lesson slug, item index): the question
 * itself is re-resolved from the lesson's own practice item list —
 * the same catalog records the practice pages serve — so a review
 * question can never drift from the lesson's real question. Item
 * indexes are positions in the lesson's item list (data order), the
 * same indexing lib/worksheets.ts uses.
 *
 * Stage ladder (days until the question is due again):
 *   missed in practice      → stage 0, due +1 day
 *   correct at stage 0      → stage 1, due +3 days
 *   correct at stage 1      → stage 2, due +7 days
 *   correct at stage 2      → stage 3, due +21 days
 *   correct at stage 3      → retired (row deleted — it has stuck)
 *   wrong at any stage      → stage 0, due +1 day
 */
export const REVIEW_STAGE_DAYS = [1, 3, 7, 21] as const;
export const REVIEW_FINAL_STAGE = REVIEW_STAGE_DAYS.length - 1;
/** A single round never serves more than this many questions. */
export const REVIEW_ROUND_LIMIT = 20;

const DAY_MS = 24 * 60 * 60 * 1000;

function addDaysKey(key: string, days: number): string {
  return utcDateKey(new Date(utcDateOnly(key).getTime() + days * DAY_MS));
}

function todayKey(): string {
  return utcDateKey(new Date());
}

// ---------------------------------------------------------------------
// Lesson item resolution (same catalog walk as lib/worksheets.ts).

const ALL_CATALOGS: UnitCatalog[][] = [
  G1_ALL_UNITS,
  G2_ALL_UNITS,
  G3_ALL_UNITS,
  G4_ALL_UNITS,
  G5_ALL_UNITS,
  ALL_UNITS, // legacy Grade 6 (u04 handled below)
  G7_ALL_UNITS,
  G8_ALL_UNITS,
  G9_ALL_UNITS,
  C10_ALL_UNITS,
  T3_ALL_UNITS,
];

const LESSON_ITEMS = new Map<string, PracticeItem[]>();
for (const units of ALL_CATALOGS) {
  for (const unit of units) {
    for (const lesson of unit.lessons) {
      LESSON_ITEMS.set(lesson.id, unit.data[lesson.id]?.items ?? []);
    }
  }
}
// Grade 6's fractions unit keeps its items in the legacy lesson
// registry (data/lessons) rather than a UnitCatalog data record.
for (const lesson of U04_LESSONS) {
  LESSON_ITEMS.set(lesson.id, LESSON_CONTENT[lesson.id]?.items ?? []);
}

/** The lesson's full practice item list, in data order, or null. */
export function itemsForLesson(lessonSlug: string): PracticeItem[] | null {
  return LESSON_ITEMS.get(lessonSlug) ?? null;
}

export interface ResolvedReviewQuestion {
  item: PracticeItem;
  lessonCode: string;
  lessonTitle: string;
  unitSlug: string;
}

/** Re-present one stored (lesson, item index) as its full question. */
export function resolveReviewQuestion(
  lessonSlug: string,
  itemIndex: number
): ResolvedReviewQuestion | null {
  const items = itemsForLesson(lessonSlug);
  if (!items || itemIndex < 0 || itemIndex >= items.length) return null;
  const info = lessonInfo(lessonSlug);
  return {
    item: items[itemIndex],
    lessonCode: info?.code ?? "",
    lessonTitle: info?.title ?? "",
    unitSlug: info?.unitId ?? "",
  };
}

// ---------------------------------------------------------------------
// Capture: practice misses become review rows.

export interface PerQuestionResult {
  index: number;
  correct: boolean;
}

/**
 * Upserts a review row for every MISSED question in a finished
 * practice set (stage 0, due tomorrow). A fresh miss on an already
 * tracked question resets it to stage 0 — the idea clearly has not
 * stuck yet. Correct answers are ignored here: advancement happens
 * only inside the review round itself.
 *
 * Callers wrap this defensively: a failure here (including a missing
 * review_items table before its migration runs) must never disturb
 * progress recording.
 */
export async function captureMissedQuestions(args: {
  studentId: string;
  lessonSlug: string;
  unitSlug: string;
  perQuestion: PerQuestionResult[];
}): Promise<void> {
  const { studentId, lessonSlug, unitSlug, perQuestion } = args;
  const items = itemsForLesson(lessonSlug);
  if (!items) return;
  const dueDate = utcDateOnly(addDaysKey(todayKey(), REVIEW_STAGE_DAYS[0]));
  for (const q of perQuestion) {
    if (q.correct) continue;
    if (q.index < 0 || q.index >= items.length) continue;
    await prisma.reviewItem.upsert({
      where: {
        studentId_lessonSlug_itemIndex: {
          studentId,
          lessonSlug,
          itemIndex: q.index,
        },
      },
      create: {
        studentId,
        lessonSlug,
        unitSlug,
        itemIndex: q.index,
        stage: 0,
        dueDate,
        lastResult: false,
      },
      update: { unitSlug, stage: 0, dueDate, lastResult: false },
    });
  }
}

// ---------------------------------------------------------------------
// The round: what is due, and applying its results.

export interface DueReviewItem {
  id: string;
  lessonSlug: string;
  unitSlug: string;
  itemIndex: number;
  stage: number;
  lessonCode: string;
  lessonTitle: string;
  question: {
    question: string;
    choices?: string[];
    answer: string;
    accept?: string[];
    hints?: [string, string, string];
    wrongFeedback?: string;
    visual?: PracticeItem["visual"];
  };
}

export interface DueReview {
  /** Questions due today or earlier (the round serves at most
   *  REVIEW_ROUND_LIMIT of them, oldest first). */
  items: DueReviewItem[];
  dueCount: number;
  /** All tracked questions, due or scheduled. */
  totalCount: number;
  /** Tracked questions not yet due. */
  upcomingCount: number;
  /** Earliest future due date (YYYY-MM-DD), or null. */
  nextDueDate: string | null;
}

export async function getDueReview(studentId: string): Promise<DueReview> {
  const today = utcDateOnly(todayKey());
  const [dueRows, totalCount, next] = await Promise.all([
    prisma.reviewItem.findMany({
      where: { studentId, dueDate: { lte: today } },
      orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }],
    }),
    prisma.reviewItem.count({ where: { studentId } }),
    prisma.reviewItem.findFirst({
      where: { studentId, dueDate: { gt: today } },
      orderBy: { dueDate: "asc" },
    }),
  ]);

  const items: DueReviewItem[] = [];
  for (const row of dueRows.slice(0, REVIEW_ROUND_LIMIT)) {
    const resolved = resolveReviewQuestion(row.lessonSlug, row.itemIndex);
    if (!resolved) continue; // lesson content moved on; skip quietly
    const { item } = resolved;
    items.push({
      id: row.id,
      lessonSlug: row.lessonSlug,
      unitSlug: row.unitSlug,
      itemIndex: row.itemIndex,
      stage: row.stage,
      lessonCode: resolved.lessonCode,
      lessonTitle: resolved.lessonTitle,
      question: {
        question: item.question,
        choices: item.choices,
        answer: item.answer,
        accept: item.accept,
        hints: item.hints,
        wrongFeedback: item.wrongFeedback,
        visual: item.visual,
      },
    });
  }

  return {
    items,
    dueCount: dueRows.length,
    totalCount,
    upcomingCount: totalCount - dueRows.length,
    nextDueDate: next ? utcDateKey(next.dueDate) : null,
  };
}

export interface ReviewApplyResult {
  advanced: number;
  retired: number;
  reset: number;
  ignored: number;
}

/**
 * Applies one finished round's per-question results: correct answers
 * advance a stage (retiring at the final stage), wrong answers reset
 * to stage 0 due tomorrow. Rows that do not belong to this student —
 * or no longer exist — are ignored, never errors.
 */
export async function applyReviewResults(
  studentId: string,
  results: { id: string; correct: boolean }[]
): Promise<ReviewApplyResult> {
  const out: ReviewApplyResult = { advanced: 0, retired: 0, reset: 0, ignored: 0 };
  const key = todayKey();
  for (const r of results.slice(0, REVIEW_ROUND_LIMIT)) {
    const row = await prisma.reviewItem.findFirst({
      where: { id: r.id, studentId },
    });
    if (!row) {
      out.ignored++;
      continue;
    }
    if (!r.correct) {
      await prisma.reviewItem.update({
        where: { id: row.id },
        data: {
          stage: 0,
          dueDate: utcDateOnly(addDaysKey(key, REVIEW_STAGE_DAYS[0])),
          lastResult: false,
        },
      });
      out.reset++;
    } else if (row.stage >= REVIEW_FINAL_STAGE) {
      await prisma.reviewItem.delete({ where: { id: row.id } });
      out.retired++;
    } else {
      const stage = row.stage + 1;
      await prisma.reviewItem.update({
        where: { id: row.id },
        data: {
          stage,
          dueDate: utcDateOnly(addDaysKey(key, REVIEW_STAGE_DAYS[stage])),
          lastResult: true,
        },
      });
      out.advanced++;
    }
  }
  return out;
}

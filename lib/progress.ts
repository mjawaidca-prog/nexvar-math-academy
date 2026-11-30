import { prisma } from "./db";

export interface LessonProgressSummary {
  status: string;
  scorePct: number | null;
  attempts: number;
}

export interface QuizResultSummary {
  scorePct: number;
  correct: number;
  total: number;
  passed: boolean;
  createdAt: string;
}

export interface ProgressSummary {
  ok: true;
  student: { xpTotal: number; streak: number };
  progress: Record<string, LessonProgressSummary>;
  quiz: Record<string, Record<string, QuizResultSummary>>;
}

/**
 * The one progress-summary shape returned by every progress API route:
 * GET /api/progress, POST /api/progress/practice and POST /api/progress/quiz.
 */
export async function buildProgressSummary(studentId: string): Promise<ProgressSummary> {
  const student = await prisma.student.findUniqueOrThrow({ where: { id: studentId } });
  const [progressRows, quizRows] = await Promise.all([
    prisma.lessonProgress.findMany({ where: { studentId } }),
    prisma.quizResult.findMany({
      where: { studentId },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const progress: ProgressSummary["progress"] = {};
  for (const row of progressRows) {
    progress[row.lessonSlug] = {
      status: row.status,
      scorePct: row.scorePct,
      attempts: row.attempts,
    };
  }

  // Rows are newest-first, so the first seen per (unit, form) is the latest.
  const quiz: ProgressSummary["quiz"] = {};
  for (const row of quizRows) {
    (quiz[row.unitSlug] ??= {})[row.form] ??= {
      scorePct: row.scorePct,
      correct: row.correct,
      total: row.total,
      passed: row.passed,
      createdAt: row.createdAt.toISOString(),
    };
  }

  return {
    ok: true,
    student: { xpTotal: student.xpTotal, streak: student.streak },
    progress,
    quiz,
  };
}

/** UTC calendar-date key (YYYY-MM-DD) — streaks are counted in whole days. */
export function utcDateKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** The UTC-midnight Date for a YYYY-MM-DD key (matches the @db.Date column). */
export function utcDateOnly(key: string): Date {
  return new Date(`${key}T00:00:00.000Z`);
}

/**
 * The streak after a practice session on `now`'s UTC day: same day →
 * unchanged; yesterday → +1; anything older (or never) → restarts
 * at 1. Extracted from POST /api/progress/practice so the date math
 * is unit-testable; behaviour is identical to the inline version it
 * replaced.
 */
export function nextStreak(
  current: { streak: number; streakLast: Date | null },
  now: Date = new Date()
): { streak: number; streakLast: Date | null } {
  const todayKey = utcDateKey(now);
  const lastKey = current.streakLast ? utcDateKey(current.streakLast) : null;
  if (lastKey === todayKey) {
    return { streak: current.streak, streakLast: current.streakLast };
  }
  const yesterdayKey = utcDateKey(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  return {
    streak: lastKey === yesterdayKey ? current.streak + 1 : 1,
    streakLast: utcDateOnly(todayKey),
  };
}

import { prisma } from "@/lib/db";
import { CURRICULUM, learnHref, lessonInfo } from "@/lib/curriculum";

/**
 * Weekly parent progress digest (2026-11-11): builds the per-child
 * summary that lib/email/template.ts renders and lib/email/send.ts
 * delivers. Every number comes straight from the progress tables —
 * lessons finished/mastered in the last 7 days (lesson_progress),
 * quizzes passed in the last 7 days (quiz_results), total mastered
 * lessons, and the student's XP TOTAL. There is deliberately no
 * "XP this week" figure: xp_total has no snapshots, so a weekly XP
 * delta would be invented.
 */

export const SITE_URL = "https://math.nexvarlab.com";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function weekStart(from: Date = new Date()): Date {
  return new Date(from.getTime() - WEEK_MS);
}

export interface ChildDigest {
  studentId: string;
  /** Display name, or a friendly fallback when the profile is unnamed. */
  name: string;
  gradeLabel: string;
  /** Lessons finished (completed or mastered) in the last 7 days. */
  completedThisWeek: number;
  /** Up to 3 titles of those lessons, most recent first. */
  completedTitles: string[];
  /** Lessons first mastered in the last 7 days (completedAt is set at first mastery). */
  masteredThisWeek: number;
  /** Quiz results with passed = true in the last 7 days. */
  quizzesPassedThisWeek: number;
  /** All lessons at status "mastered", all time. */
  totalMastered: number;
  /** The student's all-time XP total (labelled as a total in the email). */
  xpTotal: number;
  /** First not-yet-mastered lesson in the child's grade sequence. */
  nextStep: { title: string; url: string } | null;
  /** Any lesson/quiz activity at all in the last 7 days. */
  activeThisWeek: boolean;
  /** Enrolled in at least one class (Guided Class / teacher class). */
  enrolled: boolean;
}

export interface WeeklyDigest {
  userId: string;
  email: string;
  parentName: string;
  weekStart: string; // ISO
  weekEnd: string; // ISO
  children: ChildDigest[];
  /** True when at least one child was active this week. */
  hasActivity: boolean;
}

function gradeLineFor(grade: number) {
  const label = grade === 10 ? "Grade 10C" : `Grade ${grade}`;
  return CURRICULUM.find((g) => g.label === label) ?? null;
}

/**
 * The suggested next step: the first lesson in the child's OWN grade
 * sequence whose progress status is not "mastered". If the whole
 * grade is mastered, roll to the next grade line's first lesson.
 */
function nextStepFor(
  grade: number,
  statusByLesson: Map<string, string>,
): { title: string; url: string } | null {
  const line = gradeLineFor(grade);
  if (!line) return null;
  const lines = [line, ...CURRICULUM.slice(CURRICULUM.indexOf(line) + 1)];
  for (const g of lines) {
    for (const unit of g.units) {
      for (const lesson of unit.lessons) {
        if (statusByLesson.get(lesson.id) !== "mastered") {
          return {
            title: `${lesson.title} (${unit.title})`,
            url: `${SITE_URL}${learnHref(unit.unitId, lesson.id)}`,
          };
        }
      }
    }
    // Only roll into the NEXT grade when this grade is fully mastered;
    // the loop's first iteration returning nothing means exactly that.
    if (g !== line) break;
  }
  return null;
}

async function buildChildDigest(
  student: {
    id: string;
    displayName: string | null;
    grade: number;
    xpTotal: number;
  },
  since: Date,
): Promise<ChildDigest> {
  const [progress, quizzesPassed, quizzesAny, enrollmentCount] =
    await Promise.all([
      prisma.lessonProgress.findMany({ where: { studentId: student.id } }),
      prisma.quizResult.count({
        where: { studentId: student.id, passed: true, createdAt: { gte: since } },
      }),
      prisma.quizResult.count({
        where: { studentId: student.id, createdAt: { gte: since } },
      }),
      prisma.classEnrollment.count({ where: { studentId: student.id } }),
    ]);

  const statusByLesson = new Map(progress.map((p) => [p.lessonSlug, p.status]));
  const finishedAt = (p: (typeof progress)[number]) =>
    p.completedAt ?? p.updatedAt;

  const finishedThisWeek = progress
    .filter(
      (p) =>
        (p.status === "completed" || p.status === "mastered") &&
        finishedAt(p) >= since,
    )
    .sort((a, b) => finishedAt(b).getTime() - finishedAt(a).getTime());

  const masteredThisWeek = progress.filter(
    (p) => p.status === "mastered" && p.completedAt && p.completedAt >= since,
  ).length;

  const anyProgressThisWeek = progress.some((p) => p.updatedAt >= since);

  const line = gradeLineFor(student.grade);
  return {
    studentId: student.id,
    name: student.displayName?.trim() || "Your child",
    gradeLabel: line?.label ?? `Grade ${student.grade}`,
    completedThisWeek: finishedThisWeek.length,
    completedTitles: finishedThisWeek
      .slice(0, 3)
      .map((p) => lessonInfo(p.lessonSlug)?.title ?? p.lessonSlug),
    masteredThisWeek,
    quizzesPassedThisWeek: quizzesPassed,
    totalMastered: progress.filter((p) => p.status === "mastered").length,
    xpTotal: student.xpTotal,
    nextStep: nextStepFor(student.grade, statusByLesson),
    activeThisWeek:
      finishedThisWeek.length > 0 ||
      masteredThisWeek > 0 ||
      quizzesAny > 0 ||
      anyProgressThisWeek,
    enrolled: enrollmentCount > 0,
  };
}

/**
 * Build the digest for one parent account. Children with no activity
 * this week AND no class enrolment are left out (the email is about
 * this week's progress); pass includeQuietChildren for the forced
 * test-account proof, which renders every child regardless.
 */
export async function buildWeeklyDigest(
  userId: string,
  opts: { includeQuietChildren?: boolean } = {},
): Promise<WeeklyDigest | null> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return null;

  const now = new Date();
  const since = weekStart(now);

  // A child profile is a Student row linked to the account — by userId
  // (current profiles) or by parentId (the older relation); cover both.
  const students = await prisma.student.findMany({
    where: { OR: [{ userId: user.id }, { parentId: user.id }] },
    orderBy: { createdAt: "asc" },
    select: { id: true, displayName: true, grade: true, xpTotal: true },
  });

  const all = await Promise.all(
    students.map((s) => buildChildDigest(s, since)),
  );
  const children = opts.includeQuietChildren
    ? all
    : all.filter((c) => c.activeThisWeek || c.enrolled);

  return {
    userId: user.id,
    email: user.email,
    parentName: user.name,
    weekStart: since.toISOString(),
    weekEnd: now.toISOString(),
    children,
    hasActivity: all.some((c) => c.activeThisWeek),
  };
}

/**
 * Candidate parents for the weekly run: accounts with at least one
 * linked child profile AND any lesson-progress or quiz activity in
 * the last 7 days.
 */
export async function findCandidateParents(): Promise<
  { id: string; email: string; name: string }[]
> {
  const since = weekStart();
  const [activeProgress, activeQuizzes] = await Promise.all([
    prisma.lessonProgress.findMany({
      where: { updatedAt: { gte: since } },
      select: { studentId: true },
      distinct: ["studentId"],
    }),
    prisma.quizResult.findMany({
      where: { createdAt: { gte: since } },
      select: { studentId: true },
      distinct: ["studentId"],
    }),
  ]);
  const studentIds = [
    ...new Set([
      ...activeProgress.map((r) => r.studentId),
      ...activeQuizzes.map((r) => r.studentId),
    ]),
  ];
  if (studentIds.length === 0) return [];

  const students = await prisma.student.findMany({
    where: { id: { in: studentIds } },
    select: { userId: true, parentId: true },
  });
  const userIds = [
    ...new Set(
      students.flatMap((s) => [s.userId, s.parentId]).filter(
        (v): v is string => Boolean(v),
      ),
    ),
  ];
  if (userIds.length === 0) return [];

  return prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, email: true, name: true },
    orderBy: { createdAt: "asc" },
  });
}

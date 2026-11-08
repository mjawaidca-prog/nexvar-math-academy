import { prisma } from "@/lib/db";
import { lessonIdsOfUnit, lessonInfo, unitOf } from "@/lib/curriculum";

/**
 * Teacher class report (teacher version, week 3): the roster mastery
 * grid + per-student drill-down data. Everything is derived from the
 * students' own progress tables — the same single record of learning
 * the family sees — and only for students enrolled in the teacher's
 * own class.
 */

export interface StudentUnitRow {
  unitSlug: string;
  title: string;
  lessonsDone: number;
  lessonsTotal: number;
  quizA: number | null; // best scorePct
  quizB: number | null;
}

export interface StudentRecentRow {
  kind: "practice" | "quiz";
  label: string;
  scorePct: number;
  at: Date;
}

export interface StudentReport {
  studentId: string;
  name: string | null;
  grade: number;
  xp: number;
  lessonsMastered: number;
  lessonsCompleted: number;
  quizzesTaken: number;
  quizzesPassed: number;
  lastActiveAt: Date | null;
  units: StudentUnitRow[];
  recent: StudentRecentRow[];
}

export interface ClassReport {
  className: string;
  grade: number | null;
  code: string;
  students: StudentReport[];
}

async function reportForStudent(
  student: { id: string; displayName: string | null; grade: number; xpTotal: number },
  assignedUnits: string[]
): Promise<StudentReport> {
  const [progress, quizzes, sessions] = await Promise.all([
    prisma.lessonProgress.findMany({
      where: { studentId: student.id },
      select: { lessonSlug: true, unitSlug: true, status: true, completedAt: true, updatedAt: true },
    }),
    prisma.quizResult.findMany({
      where: { studentId: student.id },
      orderBy: { createdAt: "desc" },
    }),
    prisma.practiceSession.findMany({
      where: { studentId: student.id },
      orderBy: { createdAt: "desc" },
      take: 8,
    }),
  ]);

  const doneStatuses = new Set(["completed", "mastered"]);
  const lessonsMastered = progress.filter((p) => p.status === "mastered").length;
  const lessonsCompleted = progress.filter((p) => doneStatuses.has(p.status)).length;

  // Per-unit rows: any unit the student has touched, plus units the
  // teacher assigned to this class (so assigned-but-unstarted shows).
  const unitSlugs = new Set<string>(assignedUnits);
  for (const p of progress) unitSlugs.add(p.unitSlug);
  for (const q of quizzes) unitSlugs.add(q.unitSlug);

  const units: StudentUnitRow[] = [...unitSlugs]
    .map((slug) => {
      const unit = unitOf(slug);
      const ids = lessonIdsOfUnit(slug);
      const done = progress.filter(
        (p) => p.unitSlug === slug && doneStatuses.has(p.status)
      ).length;
      const best = (form: string) => {
        const rows = quizzes.filter((q) => q.unitSlug === slug && q.form === form);
        return rows.length ? Math.max(...rows.map((r) => r.scorePct)) : null;
      };
      return {
        unitSlug: slug,
        title: unit?.title ?? slug,
        lessonsDone: done,
        lessonsTotal: ids.length,
        quizA: best("A"),
        quizB: best("B"),
      };
    })
    .sort((a, b) => a.unitSlug.localeCompare(b.unitSlug));

  const quizzesPassed = new Set(
    quizzes.filter((q) => q.passed).map((q) => `${q.unitSlug}:${q.form}`)
  ).size;

  const recent: StudentRecentRow[] = [
    ...sessions.map((s) => {
      const info = lessonInfo(s.lessonSlug);
      return {
        kind: "practice" as const,
        label: info
          ? `${info.code} ${info.title}`
          : `Practice · ${s.lessonSlug}`,
        scorePct: s.scorePct,
        at: s.createdAt,
      };
    }),
    ...quizzes.slice(0, 8).map((q) => ({
      kind: "quiz" as const,
      label: `Quiz ${q.form} · ${unitOf(q.unitSlug)?.title ?? q.unitSlug}`,
      scorePct: q.scorePct,
      at: q.createdAt,
    })),
  ]
    .sort((a, b) => b.at.getTime() - a.at.getTime())
    .slice(0, 8);

  const lastActiveAt =
    recent.length > 0 ? recent[0].at : null;

  return {
    studentId: student.id,
    name: student.displayName,
    grade: student.grade,
    xp: student.xpTotal,
    lessonsMastered,
    lessonsCompleted,
    quizzesTaken: quizzes.length,
    quizzesPassed,
    lastActiveAt,
    units,
    recent,
  };
}

export async function classReport(
  teacherId: string,
  classId: string
): Promise<ClassReport | null> {
  const cls = await prisma.class.findUnique({ where: { id: classId } });
  if (!cls || cls.teacherId !== teacherId) return null;

  const [enrollments, assignments] = await Promise.all([
    prisma.classEnrollment.findMany({
      where: { classId },
      include: { student: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.assignment.findMany({
      where: { classId },
      select: { unitSlug: true },
    }),
  ]);
  const assignedUnits = [...new Set(assignments.map((a) => a.unitSlug))];

  const students: StudentReport[] = [];
  for (const e of enrollments) {
    students.push(await reportForStudent(e.student, assignedUnits));
  }
  return {
    className: cls.name,
    grade: cls.grade,
    code: cls.code,
    students,
  };
}

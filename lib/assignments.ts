import { prisma } from "@/lib/db";
import {
  lessonIdsOfUnit,
  practiceHref,
  quizHref,
  unitOf,
} from "@/lib/curriculum";
import type { Assignment } from "@prisma/client";

/**
 * Teacher-version assignments (week 2).
 *
 * An assignment points at curriculum content (a unit, one lesson, or
 * one quiz form) for one class. Everything else is DERIVED:
 *  - coverage: which practice/quiz slugs it unlocks for an expired
 *    account (the lapsed-account override — assigned work stays open);
 *  - completion: read from the child's existing progress tables, so
 *    there is one record of learning, never a second one;
 *  - links: built from the curriculum registry.
 *
 * Coverage expansion (single source of truth — the API returns these
 * arrays and both the server gate and the client gates match on them):
 *  - lesson → coversLessons [lessonSlug]
 *  - quiz   → coversQuizzes [unit:form] (both forms when form is null)
 *  - unit   → coversLessons [every lesson in the unit],
 *             coversQuizzes [unit:A, unit:B]
 */

export interface AssignmentView {
  id: string;
  classId: string;
  className: string;
  teacherName: string;
  kind: string;
  unitSlug: string;
  unitTitle: string;
  lessonSlug: string | null;
  lessonTitle: string | null;
  quizForm: string | null;
  dueDate: Date | null;
  href: string;
  label: string;
  done: boolean;
  coversLessons: string[];
  coversQuizzes: string[];
}

export function coverageOf(a: Pick<Assignment, "kind" | "unitSlug" | "lessonSlug" | "quizForm">): {
  coversLessons: string[];
  coversQuizzes: string[];
} {
  if (a.kind === "lesson" && a.lessonSlug) {
    return { coversLessons: [a.lessonSlug], coversQuizzes: [] };
  }
  if (a.kind === "quiz") {
    const forms = a.quizForm ? [a.quizForm] : ["A", "B"];
    return {
      coversLessons: [],
      coversQuizzes: forms.map((f) => `${a.unitSlug}:${f}`),
    };
  }
  // unit
  return {
    coversLessons: lessonIdsOfUnit(a.unitSlug),
    coversQuizzes: [`${a.unitSlug}:A`, `${a.unitSlug}:B`],
  };
}

async function isDone(studentId: string, a: Assignment): Promise<boolean> {
  if (a.kind === "lesson" && a.lessonSlug) {
    const row = await prisma.lessonProgress.findFirst({
      where: {
        studentId,
        lessonSlug: a.lessonSlug,
        status: { in: ["completed", "mastered"] },
      },
      select: { id: true },
    });
    return Boolean(row);
  }
  if (a.kind === "quiz") {
    const row = await prisma.quizResult.findFirst({
      where: {
        studentId,
        unitSlug: a.unitSlug,
        ...(a.quizForm ? { form: a.quizForm } : {}),
      },
      select: { id: true },
    });
    return Boolean(row);
  }
  // unit: every lesson in the unit completed or mastered
  const ids = lessonIdsOfUnit(a.unitSlug);
  if (ids.length === 0) return false;
  const done = await prisma.lessonProgress.count({
    where: {
      studentId,
      lessonSlug: { in: ids },
      status: { in: ["completed", "mastered"] },
    },
  });
  return done >= ids.length;
}

function viewOf(
  a: Assignment & { class: { name: string; teacher: { name: string } } },
  done: boolean
): AssignmentView {
  const unit = unitOf(a.unitSlug);
  const lesson = a.lessonSlug
    ? unit?.lessons.find((l) => l.id === a.lessonSlug) ?? null
    : null;
  const { coversLessons, coversQuizzes } = coverageOf(a);
  let href: string;
  let label: string;
  if (a.kind === "lesson" && a.lessonSlug) {
    href = practiceHref(a.unitSlug, a.lessonSlug);
    label = `Lesson · ${lesson ? `${lesson.code} ${lesson.title}` : a.lessonSlug}`;
  } else if (a.kind === "quiz") {
    const form = a.quizForm === "B" ? "B" : "A";
    href = quizHref(a.unitSlug, form);
    label = `Quiz ${a.quizForm ?? "A or B"} · ${unit?.title ?? a.unitSlug}`;
  } else {
    const first = unit?.lessons[0];
    href = first ? practiceHref(a.unitSlug, first.id) : "/grades";
    label = `Unit · ${unit?.title ?? a.unitSlug}`;
  }
  return {
    id: a.id,
    classId: a.classId,
    className: a.class.name,
    teacherName: a.class.teacher.name,
    kind: a.kind,
    unitSlug: a.unitSlug,
    unitTitle: unit?.title ?? a.unitSlug,
    lessonSlug: a.lessonSlug,
    lessonTitle: lesson?.title ?? null,
    quizForm: a.quizForm,
    dueDate: a.dueDate,
    href,
    label,
    done,
    coversLessons,
    coversQuizzes,
  };
}

/** All assignments for one student (across their classes), newest first. */
export async function assignmentsForStudent(
  studentId: string
): Promise<AssignmentView[]> {
  const enrollments = await prisma.classEnrollment.findMany({
    where: { studentId },
    select: { classId: true },
  });
  if (enrollments.length === 0) return [];
  const rows = await prisma.assignment.findMany({
    where: { classId: { in: enrollments.map((e) => e.classId) } },
    orderBy: { createdAt: "desc" },
    include: { class: { include: { teacher: true } } },
  });
  const views: AssignmentView[] = [];
  for (const a of rows) {
    views.push(viewOf(a, await isDone(studentId, a)));
  }
  return views;
}

/** Lapsed-account override: is this practice set covered by an assignment? */
export async function coversPractice(
  studentId: string,
  lessonSlug: string
): Promise<boolean> {
  const views = await assignmentsForStudent(studentId);
  return views.some((v) => v.coversLessons.includes(lessonSlug));
}

/** Lapsed-account override: is this quiz covered by an assignment? */
export async function coversQuiz(
  studentId: string,
  unitSlug: string,
  form: string
): Promise<boolean> {
  const views = await assignmentsForStudent(studentId);
  return views.some((v) => v.coversQuizzes.includes(`${unitSlug}:${form}`));
}

export interface TeacherAssignmentView extends AssignmentView {
  doneCount: number;
  enrolledCount: number;
}

/** A class's assignments with completion counts (teacher view). */
export async function assignmentsForClass(
  classId: string,
  className: string,
  teacherName: string
): Promise<TeacherAssignmentView[]> {
  const [rows, enrollments] = await Promise.all([
    prisma.assignment.findMany({
      where: { classId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.classEnrollment.findMany({
      where: { classId },
      select: { studentId: true },
    }),
  ]);
  const studentIds = enrollments.map((e) => e.studentId);
  const views: TeacherAssignmentView[] = [];
  for (const a of rows) {
    let doneCount = 0;
    for (const sid of studentIds) {
      if (await isDone(sid, a)) doneCount++;
    }
    views.push({
      ...viewOf({ ...a, class: { name: className, teacher: { name: teacherName } } }, false),
      doneCount,
      enrolledCount: studentIds.length,
    });
  }
  return views;
}

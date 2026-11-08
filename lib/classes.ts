import { prisma } from "@/lib/db";

/**
 * Teacher version (2026-11-08): classes, codes, rosters.
 *
 * A class belongs to a teacher (a users row with role 'teacher') and
 * enrolls EXISTING child profiles (Student rows owned by family
 * accounts). Enrollments are the only link between a teacher and a
 * child: the teacher's views read through them, and removing an
 * enrollment ends the teacher's access without touching the child's
 * own record.
 */

// Unambiguous alphabet (no 0/O, 1/I/L) so codes survive being read
// aloud in a classroom or copied from a whiteboard.
const CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generateClassCode(): string {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeClassCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[\s-]/g, "");
}

export interface RosterEntry {
  studentId: string;
  name: string | null;
  grade: number;
  xp: number;
  enrolledAt: Date;
}

export interface TeacherClassView {
  id: string;
  name: string;
  grade: number | null;
  code: string;
  createdAt: Date;
  students: RosterEntry[];
}

/** A teacher's classes with their rosters, oldest class first. */
export async function teacherClassesFor(
  teacherId: string
): Promise<TeacherClassView[]> {
  const classes = await prisma.class.findMany({
    where: { teacherId },
    orderBy: { createdAt: "asc" },
    include: {
      enrollments: {
        orderBy: { createdAt: "asc" },
        include: { student: true },
      },
    },
  });
  return classes.map((c) => ({
    id: c.id,
    name: c.name,
    grade: c.grade,
    code: c.code,
    createdAt: c.createdAt,
    students: c.enrollments.map((e) => ({
      studentId: e.student.id,
      name: e.student.displayName,
      grade: e.student.grade,
      xp: e.student.xpTotal,
      enrolledAt: e.createdAt,
    })),
  }));
}

export interface JoinedClassView {
  classId: string;
  className: string;
  code: string;
  teacherName: string;
  studentId: string;
  studentName: string | null;
}

/** Classes the account's child profiles have joined (parent view). */
export async function joinedClassesFor(
  userId: string
): Promise<JoinedClassView[]> {
  const enrollments = await prisma.classEnrollment.findMany({
    where: {
      student: { OR: [{ userId }, { parentId: userId }] },
    },
    orderBy: { createdAt: "asc" },
    include: { class: { include: { teacher: true } }, student: true },
  });
  return enrollments.map((e) => ({
    classId: e.class.id,
    className: e.class.name,
    code: e.class.code,
    teacherName: e.class.teacher.name,
    studentId: e.student.id,
    studentName: e.student.displayName,
  }));
}

/** True when the student profile belongs to the account. */
export async function ownsStudent(
  userId: string,
  studentId: string
): Promise<boolean> {
  const s = await prisma.student.findUnique({ where: { id: studentId } });
  return Boolean(s && (s.userId === userId || s.parentId === userId));
}

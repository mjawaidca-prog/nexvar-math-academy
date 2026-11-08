import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import { assignmentsForClass, assignmentsForStudent } from "@/lib/assignments";
import { unitOf } from "@/lib/curriculum";

/**
 * Assignments (teacher version, week 2).
 *
 * GET  — dual view:
 *        ?classId=<id> (teacher who owns the class): the class's
 *          assignments with completion counts.
 *        otherwise: the ACTIVE student's assignments (child/parent
 *          view) with done flags, links and coverage arrays.
 * POST — create an assignment {classId, kind, unitSlug, lessonSlug?,
 *        quizForm?, dueDate?}; the caller must be the class's teacher.
 *        Content is validated against the curriculum registry.
 */
export async function GET(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { student, user } = await getAccessContext(req);
    const classId = req.nextUrl.searchParams.get("classId");
    if (classId) {
      if (!user || user.role !== "teacher") {
        return NextResponse.json({ ok: false, reason: "not_teacher" });
      }
      const cls = await prisma.class.findUnique({ where: { id: classId } });
      if (!cls || cls.teacherId !== user.id) {
        return NextResponse.json({ ok: false, reason: "not_your_class" });
      }
      const assignments = await assignmentsForClass(cls.id, cls.name, user.name);
      return NextResponse.json({ ok: true, view: "teacher", assignments });
    }
    const assignments = await assignmentsForStudent(student.id);
    return NextResponse.json({
      ok: true,
      view: "student",
      studentId: student.id,
      studentName: student.displayName,
      assignments,
    });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

interface CreateBody {
  classId?: unknown;
  kind?: unknown;
  unitSlug?: unknown;
  lessonSlug?: unknown;
  quizForm?: unknown;
  dueDate?: unknown;
}

export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as CreateBody | null;
    const classId = typeof body?.classId === "string" ? body.classId : "";
    const kind = body?.kind;
    const unitSlug = typeof body?.unitSlug === "string" ? body.unitSlug : "";
    const lessonSlug =
      typeof body?.lessonSlug === "string" ? body.lessonSlug : null;
    const quizForm =
      body?.quizForm === "A" || body?.quizForm === "B" ? body.quizForm : null;
    let dueDate: Date | null = null;
    if (typeof body?.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate)) {
      const [y, m, d] = body.dueDate.split("-").map(Number);
      dueDate = new Date(Date.UTC(y, m - 1, d, 23, 59, 0));
    }
    if (
      !classId ||
      (kind !== "unit" && kind !== "lesson" && kind !== "quiz") ||
      !unitSlug
    ) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const unit = unitOf(unitSlug);
    if (!unit) {
      return NextResponse.json({ ok: false, reason: "unknown_unit" });
    }
    if (kind === "lesson") {
      if (!lessonSlug || !unit.lessons.some((l) => l.id === lessonSlug)) {
        return NextResponse.json({ ok: false, reason: "unknown_lesson" });
      }
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (user.role !== "teacher") {
      return NextResponse.json({ ok: false, reason: "not_teacher" });
    }
    const cls = await prisma.class.findUnique({ where: { id: classId } });
    if (!cls || cls.teacherId !== user.id) {
      return NextResponse.json({ ok: false, reason: "not_your_class" });
    }

    const created = await prisma.assignment.create({
      data: {
        classId,
        kind,
        unitSlug,
        lessonSlug: kind === "lesson" ? lessonSlug : null,
        quizForm: kind === "quiz" ? quizForm : null,
        dueDate,
      },
    });
    return NextResponse.json({ ok: true, assignmentId: created.id });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

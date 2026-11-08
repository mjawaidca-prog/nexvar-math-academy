import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import { normalizeClassCode, ownsStudent } from "@/lib/classes";

/**
 * Join a class: a parent enrolls one of THEIR OWN child profiles into
 * a teacher's class using the class code. The enrollment row is the
 * teacher's only window into the child (progress in this academy);
 * deleting it (leave) ends that access.
 *
 * POST {code, studentId} → {ok, className, teacherName, alreadyJoined?}
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as {
      code?: unknown;
      studentId?: unknown;
    } | null;
    const code =
      typeof body?.code === "string" ? normalizeClassCode(body.code) : "";
    const studentId = typeof body?.studentId === "string" ? body.studentId : "";
    if (!code || !studentId) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (!(await ownsStudent(user.id, studentId))) {
      return NextResponse.json({ ok: false, reason: "not_your_profile" });
    }

    const cls = await prisma.class.findUnique({
      where: { code },
      include: { teacher: true },
    });
    if (!cls) {
      return NextResponse.json({ ok: false, reason: "class_not_found" });
    }

    const existing = await prisma.classEnrollment.findUnique({
      where: { classId_studentId: { classId: cls.id, studentId } },
    });
    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadyJoined: true,
        className: cls.name,
        teacherName: cls.teacher.name,
      });
    }

    await prisma.classEnrollment.create({
      data: { classId: cls.id, studentId },
    });
    return NextResponse.json({
      ok: true,
      className: cls.name,
      teacherName: cls.teacher.name,
    });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

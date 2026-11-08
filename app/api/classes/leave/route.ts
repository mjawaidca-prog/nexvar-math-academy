import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import { ownsStudent } from "@/lib/classes";

/**
 * Leave a class: the parent removes their child's enrollment. The
 * teacher loses access to that child's progress immediately; the
 * child's own record is untouched.
 *
 * POST {classId, studentId} → {ok}
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as {
      classId?: unknown;
      studentId?: unknown;
    } | null;
    const classId = typeof body?.classId === "string" ? body.classId : "";
    const studentId = typeof body?.studentId === "string" ? body.studentId : "";
    if (!classId || !studentId) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (!(await ownsStudent(user.id, studentId))) {
      return NextResponse.json({ ok: false, reason: "not_your_profile" });
    }

    await prisma.classEnrollment.deleteMany({ where: { classId, studentId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

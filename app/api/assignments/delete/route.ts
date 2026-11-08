import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";

/**
 * Delete an assignment. Only the teacher who owns the assignment's
 * class can delete it. Students' progress records are never touched —
 * the assignment is just a pointer at curriculum content.
 *
 * POST {assignmentId} → {ok}
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as {
      assignmentId?: unknown;
    } | null;
    const assignmentId =
      typeof body?.assignmentId === "string" ? body.assignmentId : "";
    if (!assignmentId) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    const assignment = await prisma.assignment.findUnique({
      where: { id: assignmentId },
      include: { class: true },
    });
    if (!assignment || assignment.class.teacherId !== user.id) {
      return NextResponse.json({ ok: false, reason: "not_your_assignment" });
    }

    await prisma.assignment.delete({ where: { id: assignmentId } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

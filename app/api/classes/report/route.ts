import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import { classReport } from "@/lib/report";

/**
 * Teacher class report (week 3): roster mastery summary + per-student
 * unit detail and recent activity, for the printable report and the
 * /teach dashboard grid.
 *
 * GET /api/classes/report?classId=<id> — the caller must be the
 * class's teacher; only enrolled students appear.
 */
export async function GET(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const classId = req.nextUrl.searchParams.get("classId") ?? "";
    if (!classId) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (user.role !== "teacher") {
      return NextResponse.json({ ok: false, reason: "not_teacher" });
    }
    const report = await classReport(user.id, classId);
    if (!report) {
      return NextResponse.json({ ok: false, reason: "not_your_class" });
    }
    return NextResponse.json({ ok: true, report });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";
import { buildProgressSummary } from "@/lib/progress";
import { accessInfoFor } from "@/lib/access";
import { profileContextFor } from "@/lib/profiles";


/** Full progress summary for the cookie-identified (anonymous device) student. */
export async function GET(req: NextRequest) {
  // Touching a runtime API keeps this handler request-time (never
  // prerendered) — its answer depends on env config and the caller's cookie.
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { student, setCookieValue, user } = await getAccessContext(req);
    const summary = await buildProgressSummary(student.id);
    const profile = user ? await profileContextFor(user, student.id) : null;
    const res = NextResponse.json({
      ...summary,
      studentId: student.id,
      access: accessInfoFor(user, profile?.accessProfile),
    });
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

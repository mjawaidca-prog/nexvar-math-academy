import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";
import { certificatesForStudent } from "@/lib/certificates";

/**
 * Earned mastery certificates for the cookie-identified student — for a
 * signed-in account that is the ACTIVE child profile, so switching
 * profiles changes the list. Read-only; the earning rule lives in
 * lib/certificates.ts. Mirrors GET /api/progress.
 */
export async function GET(req: NextRequest) {
  // Touching a runtime API keeps this handler request-time (never
  // prerendered) — its answer depends on env config and the caller's cookie.
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { student, setCookieValue } = await getAccessContext(req);
    const certificates = await certificatesForStudent(student.id);
    const res = NextResponse.json({
      ok: true,
      student: {
        name: student.displayName?.trim() ? student.displayName : "Student",
        grade: student.grade,
      },
      certificates,
    });
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

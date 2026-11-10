import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";

/**
 * POST {lessonSlug} — record one completed Watch & Learn view
 * (pilot measurement, Nov 2026). The student is whoever the request
 * resolves to — a signed-in account's active profile or the device's
 * guest student — exactly like the progress APIs. Always answers
 * quietly: a failed log must never disturb the lesson page.
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json()) as { lessonSlug?: unknown };
    const lessonSlug = typeof body.lessonSlug === "string" ? body.lessonSlug : "";
    if (!lessonSlug || lessonSlug.length > 40) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const { student, setCookieValue } = await getAccessContext(req);
    await prisma.videoView.create({
      data: { studentId: student.id, lessonSlug },
    });
    const res = NextResponse.json({ ok: true });
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

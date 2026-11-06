import { randomUUID } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import {
  getAccessContext,
  STUDENT_COOKIE,
  STUDENT_COOKIE_OPTIONS,
} from "@/lib/student";

/**
 * Switch the active child profile on this device. A profile IS a student
 * row, and identity is the mm_student cookie — so switching is just an
 * ownership-checked cookie repoint at the target profile's anonKey
 * (minted here when the row predates keys). Resolution in lib/student.ts
 * honours the cookie whenever it points at one of the account's own
 * profiles, so every progress call follows the switch.
 */
export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as {
      studentId?: unknown;
    } | null;
    const studentId = typeof body?.studentId === "string" ? body.studentId : null;
    if (!studentId) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { student, user } = await getAccessContext(req);
    const target = await prisma.student.findUnique({ where: { id: studentId } });
    if (!target) {
      return NextResponse.json({ ok: false, reason: "not_found" });
    }
    // Ownership: an account may only activate its own profiles; a guest
    // may only (re)activate the device profile it already resolved to.
    const owned = user ? target.userId === user.id : target.id === student.id;
    if (!owned) {
      return NextResponse.json({ ok: false, reason: "not_your_profile" });
    }

    let key = target.anonKey;
    if (!key) {
      key = randomUUID();
      await prisma.student.update({
        where: { id: target.id },
        data: { anonKey: key },
      });
    }

    const res = NextResponse.json({ ok: true, activeId: target.id });
    res.cookies.set(STUDENT_COOKIE, key, STUDENT_COOKIE_OPTIONS);
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

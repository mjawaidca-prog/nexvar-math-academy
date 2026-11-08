import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";

/**
 * Switch the signed-in account's role between 'parent' and 'teacher'
 * (teacher version, 2026-11-08). One account can be both over time:
 * the role only gates class creation; family profiles, subscriptions
 * and enrollments are unaffected by the switch.
 *
 * POST {role: 'teacher' | 'parent'} → {ok, role}
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as {
      role?: unknown;
    } | null;
    const role = body?.role;
    if (role !== "teacher" && role !== "parent") {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { role },
    });
    return NextResponse.json({ ok: true, role: updated.role });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

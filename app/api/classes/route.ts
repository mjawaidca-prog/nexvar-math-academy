import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import { getAccessContext } from "@/lib/student";
import {
  generateClassCode,
  joinedClassesFor,
  teacherClassesFor,
} from "@/lib/classes";

/**
 * Teacher-version classes.
 *
 * GET  — the signed-in account's view of the class system:
 *        `role` ('parent' | 'teacher'), `teaching` (classes they run,
 *        with rosters — teacher role only) and `joined` (classes their
 *        child profiles belong to). Guests get signedIn: false.
 * POST — create a class {name, grade?}; teacher role required. Returns
 *        the class including its join code.
 */
export async function GET(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: true, signedIn: false });
    }
    const [teaching, joined] = await Promise.all([
      user.role === "teacher" ? teacherClassesFor(user.id) : Promise.resolve([]),
      joinedClassesFor(user.id),
    ]);
    return NextResponse.json({
      ok: true,
      signedIn: true,
      role: user.role,
      teaching,
      joined,
    });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

interface CreateBody {
  name?: unknown;
  grade?: unknown;
}

export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as CreateBody | null;
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const gradeRaw = Number(body?.grade);
    const grade =
      Number.isInteger(gradeRaw) && gradeRaw >= 1 && gradeRaw <= 10
        ? gradeRaw
        : null;
    if (!name || name.length > 60) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (user.role !== "teacher") {
      return NextResponse.json({ ok: false, reason: "not_teacher" });
    }

    // Codes are short and classroom-friendly; retry on the (rare)
    // unique clash instead of failing the creation.
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        const created = await prisma.class.create({
          data: { teacherId: user.id, name, grade, code: generateClassCode() },
        });
        return NextResponse.json({
          ok: true,
          class: {
            id: created.id,
            name: created.name,
            grade: created.grade,
            code: created.code,
            createdAt: created.createdAt,
            students: [],
          },
        });
      } catch (e) {
        const code = (e as { code?: string })?.code;
        if (code !== "P2002" || attempt === 4) throw e;
      }
    }
    return NextResponse.json({ ok: false, reason: "db_error" });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

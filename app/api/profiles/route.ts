import { randomUUID } from "crypto";
import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import type { User } from "@prisma/client";
import { dbReady, prisma } from "@/lib/db";
import {
  getAccessContext,
  STUDENT_COOKIE,
  STUDENT_COOKIE_OPTIONS,
} from "@/lib/student";
import {
  accessInfoFor,
  accessStateFor,
  planOf,
  profileCreationCapFor,
} from "@/lib/access";
import { profileContextFor, type ProfileContext } from "@/lib/profiles";
import { isProvince, provinceSelectable, type Province } from "@/lib/provinces";

/**
 * Child profiles (a profile is a Student row on the account).
 *
 * GET  — the account's profiles in createdAt (allowance) order, which one
 *        is active on this device, and the plan allowance. Guests get
 *        their single device profile and no account fields.
 * POST — create a profile {name, grade}; cap-checked against the plan's
 *        creation cap, and the new profile becomes the active one (the
 *        response repoints the mm_student cookie at it).
 */

function payload(ctx: ProfileContext, user: User) {
  return {
    ok: true as const,
    signedIn: true as const,
    state: accessStateFor(user),
    plan: planOf(user),
    allowance: ctx.allowance,
    creationCap: profileCreationCapFor(user),
    profiles: ctx.profiles,
    activeId: ctx.activeId,
    access: accessInfoFor(user, ctx.accessProfile),
  };
}

export async function GET(req: NextRequest) {
  // Same request-time guard as GET /api/progress.
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { student, setCookieValue, user } = await getAccessContext(req);
    let res: NextResponse;
    if (!user) {
      res = NextResponse.json({
        ok: true,
        signedIn: false,
        state: "guest",
        plan: null,
        allowance: null,
        creationCap: null,
        profiles: [
          {
            id: student.id,
            name: student.displayName,
            grade: student.grade,
            province: student.province,
            xp: student.xpTotal,
            locked: false,
          },
        ],
        activeId: student.id,
        access: accessInfoFor(null),
      });
    } else {
      const ctx = await profileContextFor(user, student.id);
      res = NextResponse.json(payload(ctx, user));
    }
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

interface CreateBody {
  name?: unknown;
  grade?: unknown;
  province?: unknown;
}

export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as CreateBody | null;
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const grade = Number(body?.grade);
    if (!name || name.length > 40 || !Number.isInteger(grade) || grade < 1 || grade > 10) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    // Province (BC-0; US region added US-0): optional, defaults to
    // Alberta. A gated region (BC, United States) is refused
    // server-side while the profile's band is closed (lib/provinces.ts).
    const province: Province = isProvince(body?.province) ? body.province : "Alberta";
    if (!provinceSelectable(province, grade)) {
      return NextResponse.json({ ok: false, reason: "province_coming_soon" });
    }

    const { student, user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }

    const cap = profileCreationCapFor(user);
    const count = await prisma.student.count({ where: { userId: user.id } });
    if (count >= cap) {
      const ctx = await profileContextFor(user, student.id);
      return NextResponse.json({
        ok: false,
        reason: "profile_limit",
        access: accessInfoFor(user, ctx.accessProfile),
      });
    }

    const anonKey = randomUUID();
    const created = await prisma.student.create({
      data: { userId: user.id, displayName: name, grade, province, anonKey },
    });

    // The new profile becomes active: repoint this device's cookie at it.
    const ctx = await profileContextFor(user, created.id);
    const res = NextResponse.json(payload(ctx, user));
    res.cookies.set(STUDENT_COOKIE, anonKey, STUDENT_COOKIE_OPTIONS);
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

interface UpdateBody {
  studentId?: unknown;
  province?: unknown;
}

/**
 * PATCH — change a profile's province (parent settings, BC-0).
 * Body: { studentId, province }. The profile must belong to the
 * account. Switching province never touches progress: lessons are
 * shared across regions and keep one progress record each — only
 * the catalogue view changes. A gated region (BC, United States) is
 * refused while the profile's grade band is closed
 * (lib/provinces.ts BC_OPEN_BANDS / US_OPEN_BANDS).
 */
export async function PATCH(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as UpdateBody | null;
    const studentId = typeof body?.studentId === "string" ? body.studentId : "";
    if (!studentId || !isProvince(body?.province)) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const province: Province = body.province;

    const { student, user } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    const target = await prisma.student.findFirst({
      where: { id: studentId, userId: user.id },
    });
    if (!target) {
      return NextResponse.json({ ok: false, reason: "not_found" });
    }
    if (!provinceSelectable(province, target.grade)) {
      return NextResponse.json({ ok: false, reason: "province_coming_soon" });
    }
    await prisma.student.update({
      where: { id: target.id },
      data: { province },
    });

    const ctx = await profileContextFor(user, student.id);
    return NextResponse.json(payload(ctx, user));
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

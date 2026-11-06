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
      data: { userId: user.id, displayName: name, grade, anonKey },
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

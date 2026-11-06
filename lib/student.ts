import { randomUUID } from "crypto";
import type { NextRequest } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import type { Student, User } from "@prisma/client";
import { prisma } from "./db";
import { clerkEnabled } from "./clerk";
import { trialEndFromNow, accessStateFor, trialDaysLeft } from "./access";
import type { AccessState } from "./access";

export const STUDENT_COOKIE = "mm_student";

/**
 * Student identity: anonymous device cookie first, Clerk account on top.
 *
 * Signed-out (the default): a student is identified by the `mm_student`
 * cookie holding a random uuid, stored on the Student row as `anonKey`.
 * The first API call from a new device creates the row; later calls reuse
 * it. Progress therefore lives on one device/browser.
 *
 * Signed-in: the Clerk user is resolved to a `users` row (by `clerkId`,
 * falling back to email, creating the row on first sight with role
 * "parent"). The account's student records (its child profiles) govern:
 *  - If this device's cookie already points at one of the account's own
 *    profiles, that profile is the active one and wins — this is how a
 *    parent switches children on a shared device (POST /api/profiles/switch
 *    just repoints the cookie).
 *  - Otherwise, if the account already has a student, its OLDEST record
 *    wins on every device: the caller is switched to it (and this device's
 *    cookie is repointed to it), so progress follows the account, not the
 *    browser.
 *  - If the account has no student yet and this device's student is
 *    unlinked, the device student is linked to the account in place —
 *    the common "played as a guest, then created an account" path, so
 *    nothing earned as a guest is lost.
 *  - A device student already linked to a DIFFERENT account is never
 *    taken over; a fresh student is started for this account instead.
 *  - If both an account student and a separate unlinked device student
 *    carry progress, the records are NOT merged in this version: the
 *    account record wins and the device record is left untouched in the
 *    database.
 *
 * Any Clerk failure degrades silently to the anonymous behavior, so
 * progress saving never breaks because of accounts.
 *
 * Returns `setCookieValue` when the response must (re)point the cookie —
 * the API route sets it via `applyStudentCookie`-style handling.
 */
export async function getOrCreateStudent(
  req: NextRequest
): Promise<{ student: Student; setCookieValue?: string }> {
  const { student, setCookieValue } = await resolveStudentContext(req);
  return { student, setCookieValue };
}

/**
 * Same resolution as getOrCreateStudent, plus the account and its trial /
 * subscription access state — the API routes use this to enforce the trial
 * model (see lib/access.ts). `access` is "guest" when no account resolved.
 */
export async function getAccessContext(req: NextRequest): Promise<{
  student: Student;
  setCookieValue?: string;
  user: User | null;
  access: AccessState | "guest";
  daysLeft: number | null;
}> {
  const ctx = await resolveStudentContext(req);
  if (!ctx.user) return { ...ctx, access: "guest", daysLeft: null };
  return {
    ...ctx,
    access: accessStateFor(ctx.user),
    daysLeft: trialDaysLeft(ctx.user),
  };
}

async function resolveStudentContext(
  req: NextRequest
): Promise<{ student: Student; setCookieValue?: string; user: User | null }> {
  const device = await resolveDeviceStudent(req);
  const user = await resolveAccountUser();
  if (!user) return { ...device, user: null };

  // Child profiles: a cookie that already points at one of THIS account's
  // profiles selects the active profile (the profile switcher works by
  // repointing the cookie). It wins over the oldest-profile default below.
  if (device.student.userId === user.id) return { ...device, user };

  const accountStudent = await prisma.student.findFirst({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
  });

  if (accountStudent) {
    if (accountStudent.id === device.student.id) return { ...device, user };
    // Account record wins: repoint this device at it.
    let key = accountStudent.anonKey;
    if (!key) {
      key = randomUUID();
      await prisma.student.update({
        where: { id: accountStudent.id },
        data: { anonKey: key },
      });
    }
    return { student: accountStudent, setCookieValue: key, user };
  }

  // The account has no student yet.
  if (!device.student.userId) {
    // Guest-then-signup: link this device's record to the account.
    const linked = await prisma.student.update({
      where: { id: device.student.id },
      data: { userId: user.id },
    });
    return { student: linked, setCookieValue: device.setCookieValue, user };
  }

  // This device's record belongs to another account: start fresh here
  // rather than taking it over.
  const anonKey = randomUUID();
  const fresh = await prisma.student.create({
    data: { anonKey, userId: user.id },
  });
  return { student: fresh, setCookieValue: anonKey, user };
}

/** The pre-accounts identity path: student by `mm_student` cookie. */
async function resolveDeviceStudent(
  req: NextRequest
): Promise<{ student: Student; setCookieValue?: string }> {
  const existing = req.cookies.get(STUDENT_COOKIE)?.value;
  if (existing) {
    const found = await prisma.student.findUnique({ where: { anonKey: existing } });
    if (found) return { student: found };
    // Cookie present but row gone (e.g. DB reset) — recreate under the same key.
    const student = await prisma.student.create({ data: { anonKey: existing } });
    return { student };
  }
  const anonKey = randomUUID();
  const student = await prisma.student.upsert({
    where: { anonKey },
    update: {},
    create: { anonKey },
  });
  return { student, setCookieValue: anonKey };
}

/**
 * Resolves the signed-in Clerk user to a `users` row, creating it on
 * first sight. Returns null when signed out, when Clerk is not
 * configured, or on any Clerk error (callers fall back to anonymous).
 */
async function resolveAccountUser(): Promise<User | null> {
  if (!clerkEnabled) return null;
  try {
    const { userId } = await auth();
    if (!userId) return null;

    const byClerkId = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (byClerkId) return byClerkId;

    const cu = await currentUser();
    if (!cu) return null;
    const email =
      cu.primaryEmailAddress?.emailAddress ?? cu.emailAddresses[0]?.emailAddress;
    if (!email) return null;

    // An earlier row for this email (e.g. the Clerk account was deleted
    // and recreated) is relinked rather than duplicated.
    const byEmail = await prisma.user.findUnique({ where: { email } });
    if (byEmail) {
      return await prisma.user.update({
        where: { id: byEmail.id },
        data: {
          clerkId: userId,
          // A pre-trial-model row gets a trial end; an existing one is
          // never reset (recreating a Clerk account must not farm trials).
          ...(byEmail.trialEndsAt ? {} : { trialEndsAt: trialEndFromNow() }),
        },
      });
    }

    const name =
      [cu.firstName, cu.lastName].filter(Boolean).join(" ") ||
      cu.username ||
      email;
    return await prisma.user.create({
      data: {
        clerkId: userId,
        email,
        name,
        role: "parent",
        // Trial model: the free month starts at account creation.
        trialEndsAt: trialEndFromNow(),
      },
    });
  } catch {
    return null;
  }
}

export const STUDENT_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: 60 * 60 * 24 * 365, // 1 year — the device keeps its progress
};

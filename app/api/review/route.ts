import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";
import { accessInfoFor } from "@/lib/access";
import { profileContextFor, type ProfileContext } from "@/lib/profiles";
import { applyReviewResults, getDueReview } from "@/lib/review";

/**
 * Spaced Review round API.
 *
 * GET  — the active student's due review questions (each stored row
 *        re-resolved to its full question server-side), plus counts
 *        for the dashboard card. Readable like the progress summary,
 *        but when the account is expired or the active profile is
 *        locked the round itself is gated: `locked` is set and no
 *        questions are served, mirroring the practice gates.
 * POST — one finished round's per-question results ({results:[{id,
 *        correct}]}); advances / retires / resets each row's stage.
 *        Recording follows the practice rules: expired accounts and
 *        locked profiles do not record.
 *
 * Both fail soft — { ok: false } with HTTP 200 — when the database
 * (or the review_items table, before its migration runs) is
 * unavailable, exactly like the other progress APIs.
 */

function withCookie(res: NextResponse, setCookieValue?: string) {
  if (setCookieValue) {
    res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
  }
  return res;
}

export async function GET(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const { student, setCookieValue, user, access } = await getAccessContext(req);

    let profile: ProfileContext | null = null;
    if (user) {
      profile = await profileContextFor(user, student.id);
    }
    const locked =
      access === "expired"
        ? "trial_expired"
        : profile?.profileLocked
          ? "profile_locked"
          : null;

    const due = await getDueReview(student.id);
    const res = NextResponse.json({
      ok: true,
      locked,
      access: accessInfoFor(user, profile?.accessProfile),
      ...due,
      items: locked ? [] : due.items,
    });
    return withCookie(res, setCookieValue);
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

interface ReviewPostBody {
  results?: unknown;
}

function parseResults(v: unknown): { id: string; correct: boolean }[] | null {
  if (!Array.isArray(v)) return null;
  const out: { id: string; correct: boolean }[] = [];
  for (const e of v) {
    if (e && typeof e === "object") {
      const id = (e as { id?: unknown }).id;
      if (typeof id === "string" && id.length > 0) {
        out.push({ id, correct: (e as { correct?: unknown }).correct === true });
      }
    }
  }
  return out.length ? out : null;
}

export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as ReviewPostBody | null;
    const results = parseResults(body?.results);
    if (!results) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }

    const { student, setCookieValue, user, access } = await getAccessContext(req);

    if (access === "expired") {
      const res = NextResponse.json({
        ok: false,
        reason: "trial_expired",
        access: accessInfoFor(user),
      });
      return withCookie(res, setCookieValue);
    }
    if (user) {
      const profile = await profileContextFor(user, student.id);
      if (profile.profileLocked) {
        const res = NextResponse.json({
          ok: false,
          reason: "profile_locked",
          access: accessInfoFor(user, profile.accessProfile),
        });
        return withCookie(res, setCookieValue);
      }
    }

    const applied = await applyReviewResults(student.id, results);
    const due = await getDueReview(student.id);
    const res = NextResponse.json({ ok: true, ...applied, dueCount: due.dueCount });
    return withCookie(res, setCookieValue);
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

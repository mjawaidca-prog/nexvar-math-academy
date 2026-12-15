import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";
import { buildProgressSummary } from "@/lib/progress";
import { accessInfoFor } from "@/lib/access";
import { profileContextFor, type ProfileContext } from "@/lib/profiles";
import { coversQuiz } from "@/lib/assignments";
import { AttemptConflict, readAttempt, writeProgress } from "@/lib/progress-attempt";


interface QuizBody {
  attemptId?: unknown;
  studentId?: unknown;
  unitSlug?: unknown;
  form?: unknown;
  correct?: unknown;
  total?: unknown;
  passed?: unknown;
}

function asInt(v: unknown): number | null {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : null;
}

/**
 * Records a finished quiz attempt (form "A" or "B") for the cookie student.
 * Responds with the student's full progress summary.
 */
export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as QuizBody | null;
    const unitSlug = typeof body?.unitSlug === "string" ? body.unitSlug : "u04";
    const form = body?.form === "B" ? "B" : body?.form === "A" ? "A" : null;
    const correct = asInt(body?.correct);
    const total = asInt(body?.total);
    const passed = body?.passed === true;
    if (!form || correct === null || total === null || total <= 0) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const attempt = readAttempt(body);
    if (attempt === null) return NextResponse.json({ ok: false, reason: "bad_request" });
    const scorePct = Math.max(0, Math.min(100, Math.round((correct / total) * 100)));

    const { student, setCookieValue, user, access } = await getAccessContext(req);
    if (attempt && attempt.studentId !== student.id) {
      return NextResponse.json({ ok: false, reason: "profile_changed" });
    }


    // Trial-model gate: quizzes are account territory — guests get the
    // taste lessons only, and an expired account locks until it subscribes.
    // Teacher-version override (week 2): an assigned quiz stays open
    // even after the family plan lapses.
    const assigned =
      access === "expired" ? await coversQuiz(student.id, unitSlug, form) : false;
    if ((access === "expired" && !assigned) || access === "guest") {
      const res = NextResponse.json({
        ok: false,
        reason: access === "expired" ? "trial_expired" : "signup_required",
        access: accessInfoFor(user),
      });
      if (setCookieValue) {
        res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
      }
      return res;
    }

    // Child profiles: same recording lock as practice — a profile beyond
    // the plan allowance stays readable but does not record (plan §2/§4).
    // Same week-2 note as practice: the assignment override carries
    // through this check for an expired account (allowance 0).
    let profile: ProfileContext | null = null;
    if (user) {
      profile = await profileContextFor(user, student.id);
      if (profile.profileLocked && !assigned) {
        const res = NextResponse.json({
          ok: false,
          reason: "profile_locked",
          access: accessInfoFor(user, profile.accessProfile),
        });
        if (setCookieValue) {
          res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
        }
        return res;
      }
    }

    await writeProgress(async (tx) => {
      if (attempt) {
        const prior = await tx.quizResult.findUnique({ where: { id: attempt.id } });
        if (prior) {
          if (prior.studentId !== student.id || prior.unitSlug !== unitSlug ||
              prior.form !== form || prior.correct !== correct ||
              prior.total !== total || prior.passed !== passed) {
            throw new AttemptConflict();
          }
          return;
        }
      }
      await tx.quizResult.create({
        data: { id: attempt?.id, studentId: student.id, unitSlug, form, scorePct, correct, total, passed },
      });
    });

    const res = attempt
      ? NextResponse.json({ ok: true, attemptId: attempt.id })
      : NextResponse.json({
          ...await buildProgressSummary(student.id),
          access: accessInfoFor(user, profile?.accessProfile),
        });
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch (error) {
    return NextResponse.json({
      ok: false,
      reason: error instanceof AttemptConflict ? "attempt_conflict" : "db_error",
    });
  }
}

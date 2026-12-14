import { NextResponse, type NextRequest } from "next/server";
import { dbReady } from "@/lib/db";
import { getAccessContext, STUDENT_COOKIE, STUDENT_COOKIE_OPTIONS } from "@/lib/student";
import { buildProgressSummary, nextStreak } from "@/lib/progress";
import { accessInfoFor, isTasteLesson } from "@/lib/access";
import { profileContextFor, type ProfileContext } from "@/lib/profiles";
import { coversPractice } from "@/lib/assignments";
import { captureMissedQuestions } from "@/lib/review";
import { AttemptConflict, readAttempt, writeProgress } from "@/lib/progress-attempt";


interface PracticeBody {
  attemptId?: unknown;
  studentId?: unknown;
  lessonSlug?: unknown;
  unitSlug?: unknown;
  correct?: unknown;
  total?: unknown;
  gatesPassed?: unknown;
  hintsUsed?: unknown;
  perQuestion?: unknown;
}

function asInt(v: unknown): number | null {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : null;
}

/**
 * Spaced Review round capture payload: an optional per-question array
 * ({index, correct} by position in the lesson's item list). Absent or
 * malformed → null, and recording proceeds exactly as before.
 */
function parsePerQuestion(
  v: unknown
): { index: number; correct: boolean }[] | null {
  if (!Array.isArray(v)) return null;
  const out: { index: number; correct: boolean }[] = [];
  for (const e of v.slice(0, 64)) {
    if (e && typeof e === "object") {
      const idx = asInt((e as { index?: unknown }).index);
      if (idx !== null && idx >= 0) {
        out.push({
          index: idx,
          correct: (e as { correct?: unknown }).correct === true,
        });
      }
    }
  }
  return out.length ? out : null;
}

/**
 * Records a finished practice set: stores the session, upserts the lesson's
 * progress (best score kept; mastered = ≥80% AND gates passed), awards XP
 * (10 per correct answer) and advances the daily streak.
 * Responds with the student's full progress summary.
 */
export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  try {
    const body = (await req.json().catch(() => null)) as PracticeBody | null;
    const lessonSlug = typeof body?.lessonSlug === "string" ? body.lessonSlug : null;
    const unitSlug = typeof body?.unitSlug === "string" ? body.unitSlug : "u04";
    const correct = asInt(body?.correct);
    const total = asInt(body?.total);
    const hintsUsed = asInt(body?.hintsUsed) ?? 0;
    const gatesPassed = body?.gatesPassed === true;
    if (!lessonSlug || correct === null || total === null || total <= 0) {
      return NextResponse.json({ ok: false, reason: "bad_request" });
    }
    const attempt = readAttempt(body);
    if (attempt === null) return NextResponse.json({ ok: false, reason: "bad_request" });
    const scorePct = Math.max(0, Math.min(100, Math.round((correct / total) * 100)));
    const masteredNow = scorePct >= 80 && gatesPassed;

    const { student, setCookieValue, user, access } = await getAccessContext(req);
    if (attempt && attempt.studentId !== student.id) {
      return NextResponse.json({ ok: false, reason: "profile_changed" });
    }


    // Trial-model gate: an expired account locks (progress stays readable
    // via GET, nothing is recorded); a guest may only record the taste
    // lessons — everything else needs an account in its free month.
    // Teacher-version override (week 2): work a teacher assigned stays
    // open even after the family plan lapses — a school cannot depend
    // on a tool that locks mid-assignment.
    const assigned =
      access === "expired" ? await coversPractice(student.id, lessonSlug) : false;
    if (
      (access === "expired" && !assigned) ||
      (access === "guest" && !isTasteLesson(lessonSlug))
    ) {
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

    // Child profiles: a profile beyond the plan allowance stays readable
    // but does not record — the earliest profiles keep working, later
    // ones pause (plan §2/§4). An expired account's allowance is 0, so
    // every profile reads as locked; the assignment override above
    // must carry through this check too, or assigned work would open
    // in the UI yet never record (found in week-2 verification).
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

    const inserted = await writeProgress(async (tx) => {
      if (attempt) {
        const prior = await tx.practiceSession.findUnique({ where: { id: attempt.id } });
        if (prior) {
          if (prior.studentId !== student.id || prior.lessonSlug !== lessonSlug ||
              prior.correct !== correct || prior.total !== total ||
              prior.gatesPassed !== gatesPassed || prior.hintsUsed !== hintsUsed) {
            throw new AttemptConflict();
          }
          return false;
        }
      }
      await tx.practiceSession.create({
        data: { id: attempt?.id, studentId: student.id, lessonSlug, scorePct, correct, total, gatesPassed, hintsUsed },
      });

      const existing = await tx.lessonProgress.findUnique({
        where: { studentId_lessonSlug: { studentId: student.id, lessonSlug } },
      });
      const alreadyMastered = existing?.status === "mastered";
      await tx.lessonProgress.upsert({
        where: { studentId_lessonSlug: { studentId: student.id, lessonSlug } },
        create: {
          studentId: student.id,
          lessonSlug,
          unitSlug,
          status: masteredNow ? "mastered" : "in_progress",
          scorePct,
          attempts: 1,
          completedAt: masteredNow ? new Date() : null,
        },
        update: {
          unitSlug,
          // Never demote a mastered lesson on a later weaker attempt.
          status: masteredNow || alreadyMastered ? "mastered" : "in_progress",
          scorePct: Math.max(existing?.scorePct ?? 0, scorePct),
          attempts: { increment: 1 },
          completedAt: masteredNow && !existing?.completedAt ? new Date() : existing?.completedAt ?? null,
        },
      });

      // XP + streak (the date math lives in lib/progress.nextStreak).
      const currentStudent = await tx.student.findUniqueOrThrow({ where: { id: student.id } });
      const { streak, streakLast } = nextStreak(currentStudent);
      await tx.student.update({
        where: { id: student.id },
        data: { xpTotal: { increment: correct * 10 }, streak, streakLast },
      });
      return true;
    });

    // Spaced Review round: file this set's missed questions for
    // later review. Strictly additive and defensive — the payload
    // field is optional, and any failure here (including the
    // review_items table not existing yet) is swallowed so progress
    // recording can never be disturbed by review capture.
    const perQuestion = parsePerQuestion(body?.perQuestion);
    if (inserted && perQuestion) {
      try {
        await captureMissedQuestions({
          studentId: student.id,
          lessonSlug,
          unitSlug,
          perQuestion,
        });
      } catch {
        // Review capture is best-effort only.
      }
    }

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

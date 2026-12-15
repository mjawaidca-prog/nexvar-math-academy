import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { Student } from "@prisma/client";

// For a disposable database only. Clerk and profile-plan setup are stubbed;
// the POST handlers, progress reader, transactions and constraints are real.
const dbUrl = process.env.PROGRESS_TEST_DATABASE_URL;
const state = vi.hoisted(() => ({ student: null as Student | null }));

vi.mock("@/lib/student", () => ({
  getAccessContext: async () => ({ student: state.student, user: null, access: "trial" }),
  STUDENT_COOKIE: "mm_student",
  STUDENT_COOKIE_OPTIONS: {},
}));

describe.skipIf(!dbUrl)("recording progress against PostgreSQL", () => {
  let db: typeof import("@/lib/db")["prisma"];
  let practice: typeof import("@/app/api/progress/practice/route")["POST"];
  let quiz: typeof import("@/app/api/progress/quiz/route")["POST"];
  let summary: typeof import("@/lib/progress")["buildProgressSummary"];
  let originalStudent: Student;
  let otherStudent: Student;

  beforeAll(async () => {
    vi.stubEnv("DATABASE_URL", dbUrl);
    ({ prisma: db } = await import("@/lib/db"));
    ({ POST: practice } = await import("@/app/api/progress/practice/route"));
    ({ POST: quiz } = await import("@/app/api/progress/quiz/route"));
    ({ buildProgressSummary: summary } = await import("@/lib/progress"));
    originalStudent = await db.student.create({ data: {} });
    otherStudent = await db.student.create({ data: {} });
    state.student = originalStudent;
  }, 20_000);

  afterAll(async () => {
    try {
      if (db) {
        await db.student.deleteMany({ where: { id: { in: [originalStudent?.id, otherStudent?.id].filter(Boolean) } } });
        await db.$disconnect();
      }
    } finally {
      vi.unstubAllEnvs();
    }
  });

  function post(handler: typeof practice, path: "practice" | "quiz", body: Record<string, unknown>) {
    return handler(new NextRequest(`http://localhost/api/progress/${path}`, {
      method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" },
    })).then((response) => response.json());
  }

  it("does not duplicate practice, XP, or mastery on concurrent retry", async () => {
    const body = { studentId: originalStudent.id, attemptId: randomUUID(), unitSlug: "g1u01",
      lessonSlug: "g1u01-1", correct: 8, total: 8, gatesPassed: true };
    const receipt = { ok: true, attemptId: body.attemptId };
    expect(await Promise.all([post(practice, "practice", body), post(practice, "practice", body)]))
      .toEqual([receipt, receipt]);
    expect(await db.practiceSession.count({ where: { id: body.attemptId } })).toBe(1);
    const progress = await summary(originalStudent.id);
    expect(progress.student).toMatchObject({ xpTotal: 80, streak: 1 });
    expect(progress.progress[body.lessonSlug]).toMatchObject({ attempts: 1, status: "mastered", scorePct: 100 });
  });

  it("rolls back the attempt if recording XP fails, then allows a retry", async () => {
    await db.student.update({ where: { id: otherStudent.id }, data: { xpTotal: 2_147_483_647 } });
    state.student = otherStudent;
    try {
      const body = { studentId: otherStudent.id, attemptId: randomUUID(), unitSlug: "g1u01",
        lessonSlug: "g1u01-1", correct: 8, total: 8, gatesPassed: true };
      expect(await post(practice, "practice", body)).toEqual({ ok: false, reason: "db_error" });
      expect(await db.practiceSession.count({ where: { id: body.attemptId } })).toBe(0);
      expect((await summary(otherStudent.id)).progress).toEqual({});
      await db.student.update({ where: { id: otherStudent.id }, data: { xpTotal: 0 } });
      expect(await post(practice, "practice", body)).toEqual({ ok: true, attemptId: body.attemptId });
      expect((await summary(otherStudent.id)).student.xpTotal).toBe(80);
    } finally {
      state.student = originalStudent;
    }
  });

  it("rejects quiz saves for a switched profile and deduplicates a valid retry", async () => {
    const body = { studentId: originalStudent.id, attemptId: randomUUID(), unitSlug: "g1u01",
      form: "A", correct: 7, total: 8, passed: true };
    state.student = otherStudent;
    try {
      expect(await post(quiz, "quiz", body)).toEqual({ ok: false, reason: "profile_changed" });
      expect(await db.quizResult.count({ where: { id: body.attemptId } })).toBe(0);
    } finally {
      state.student = originalStudent;
    }
    const receipt = { ok: true, attemptId: body.attemptId };
    expect(await post(quiz, "quiz", body)).toEqual(receipt);
    expect(await post(quiz, "quiz", body)).toEqual(receipt);
    expect(await post(quiz, "quiz", { ...body, correct: 8 })).toEqual({ ok: false, reason: "attempt_conflict" });
    expect(await db.quizResult.count({ where: { studentId: originalStudent.id } })).toBe(1);
    expect((await summary(originalStudent.id)).quiz.g1u01.A).toMatchObject({ correct: 7, passed: true });
  });
});

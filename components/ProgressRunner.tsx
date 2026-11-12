"use client";
import QuestionRunner, {
  type RunnerCompleteResult,
  type RunnerItem,
} from "./QuestionRunner";
import { PracticeGate, QuizGate } from "./AccessGate";

/**
 * Client wrappers around QuestionRunner that persist results to the
 * Milestone 2 progress API. Posts are fire-and-forget (keepalive, failures
 * ignored silently) — with no DATABASE_URL the API returns
 * { ok: false, reason: "db_not_configured" } and the runner is unaffected.
 */

function postProgress(path: string, body: Record<string, unknown>) {
  try {
    void fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never let progress saving disturb the lesson.
  }
}

interface RunnerProps {
  items: RunnerItem[];
  withHints: boolean;
  gateItems: number[];
  minScore: number;
  title: string;
  finishNote: string;
}

/** Grades 1–3 get the read-aloud-friendly fallback feedback wording. */
function bandFor(slug: string): "young" | "standard" {
  return /^g[123]/.test(slug) ? "young" : "standard";
}

export function PracticeRunner({
  lessonSlug,
  unitSlug = "u04",
  ...runner
}: RunnerProps & { lessonSlug: string; unitSlug?: string }) {
  return (
    <PracticeGate lessonSlug={lessonSlug}>
      <QuestionRunner
        {...runner}
        band={bandFor(lessonSlug)}
        onComplete={(r: RunnerCompleteResult) =>
          postProgress("/api/progress/practice", {
            lessonSlug,
            unitSlug,
            correct: r.correct,
            total: r.total,
            gatesPassed: r.gatesPassed,
            hintsUsed: r.hintsUsed,
            // Spaced Review round capture: per-question final results
            // by position in this lesson's item list. Optional and
            // additive — older payloads simply omit it, and the API
            // ignores it when absent.
            perQuestion: runner.items.map((item, index) => ({
              index,
              correct: r.results?.[item.n] === true,
            })),
          })
        }
      />
    </PracticeGate>
  );
}

export function QuizRunner({
  unitSlug = "u04",
  form,
  ...runner
}: RunnerProps & { unitSlug?: string; form: "A" | "B" }) {
  return (
    <QuizGate unitSlug={unitSlug} form={form}>
      <QuestionRunner
        {...runner}
        band={bandFor(unitSlug)}
        onComplete={(r: RunnerCompleteResult) =>
          postProgress("/api/progress/quiz", {
            unitSlug,
            form,
            correct: r.correct,
            total: r.total,
            passed: r.correct >= runner.minScore && r.gatesPassed,
          })
        }
      />
    </QuizGate>
  );
}

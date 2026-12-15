"use client";
import { useRef, useState } from "react";
import QuestionRunner, {
  type RunnerCompleteResult,
  type RunnerItem,
} from "./QuestionRunner";
import { PracticeGate, QuizGate } from "./AccessGate";
import { saveProgress, type ProgressPath, type SaveResult } from "@/lib/save-progress";

interface RunnerProps {
  items: RunnerItem[];
  withHints: boolean;
  gateItems: number[];
  minScore: number;
  title: string;
  finishNote: string;
}

type Attempt = Parameters<typeof saveProgress>[1];
type SaveState = SaveResult | { state: "saving" } | { state: "idle" };

function saveMessage(status: SaveState): string {
  switch (status.state) {
    case "idle": return "Waiting to save your progress…";
    case "saving": return "Saving your progress…";
    case "saved": return "Progress saved.";
    case "failed": {
      switch (status.reason) {
        case "profile_changed": return "Your student profile changed. Switch back to the original profile before retrying.";
        case "no_profile": return "We couldn’t confirm your student profile when this practice or quiz started. Reload the page before starting again.";
        case "signup_required": return "We couldn’t save this result. Check that you’re still signed in.";
        case "trial_expired":
        case "profile_locked": return "We couldn’t save this result because this profile’s access is paused.";
        case "attempt_conflict": return "We couldn’t match this result to the saved attempt. No extra credit was added.";
        default: return "We couldn’t confirm the save. Try saving again before leaving this page.";
      }
    }
  }
}

function SavedRunner({ runner, slug, path, studentId, makePayload }: {
  runner: RunnerProps;
  slug: string;
  path: ProgressPath;
  studentId: string | null;
  makePayload: (r: RunnerCompleteResult) => Record<string, unknown>;
}) {
  const [status, setStatus] = useState<SaveState>({ state: "idle" });
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const sending = useRef(false);

  async function send(pending: Attempt) {
    if (sending.current) return;
    sending.current = true;
    setStatus({ state: "saving" });
    const result = await saveProgress(path, pending);
    sending.current = false;
    setStatus(result);
  }

  function complete(result: RunnerCompleteResult) {
    setAttempt(null);
    if (!studentId || !globalThis.crypto?.randomUUID) {
      setStatus({ state: "failed", reason: "no_profile" });
      return;
    }
    const pending = { attemptId: crypto.randomUUID(), studentId, payload: makePayload(result) };
    setAttempt(pending);
    void send(pending);
  }

  return (
    <QuestionRunner
      {...runner}
      band={/^g[1-3](?!\d)/.test(slug) ? "young" : "standard"}
      onComplete={complete}
      onRetake={() => { setAttempt(null); setStatus({ state: "idle" }); }}
      saving={status.state === "saving" || status.state === "idle"}
      saveUnconfirmed={status.state === "failed"}
      saveStatus={
        <div className="mt-4">
          <p role="status" aria-live="polite" aria-atomic="true" className="text-ink2 font-semibold">
            {saveMessage(status)}
          </p>
          {status.state === "failed" && attempt && status.reason !== "attempt_conflict" && (
            <button type="button" className="mt-2 underline font-bold px-3 py-2" onClick={() => {
              void send(attempt);
            }}>
              Retry save
            </button>
          )}
        </div>
      }
    />
  );
}

export function PracticeRunner({
  lessonSlug,
  unitSlug = "u04",
  ...runner
}: RunnerProps & { lessonSlug: string; unitSlug?: string }) {
  return (
    <PracticeGate lessonSlug={lessonSlug}>
      {(studentId) => <SavedRunner
        key={lessonSlug}
        runner={runner}
        slug={lessonSlug}
        path="/api/progress/practice"
        studentId={studentId}
        makePayload={(r) => ({
          lessonSlug, unitSlug, correct: r.correct, total: r.total,
          gatesPassed: r.gatesPassed, hintsUsed: r.hintsUsed,
          perQuestion: runner.items.map((item, index) => ({
            index, correct: r.results?.[item.n] === true,
          })),
        })}
      />}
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
      {(studentId) => <SavedRunner
        key={`${unitSlug}:${form}`}
        runner={runner}
        slug={unitSlug}
        path="/api/progress/quiz"
        studentId={studentId}
        makePayload={(r) => ({
          unitSlug, form, correct: r.correct, total: r.total,
          passed: r.correct >= runner.minScore && r.gatesPassed,
        })}
      />}
    </QuizGate>
  );
}

"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import QuestionRunner, {
  type RunnerCompleteResult,
  type RunnerItem,
} from "./QuestionRunner";
import { useInAppShell } from "@/lib/useInAppShell";
import type { VisualSpec } from "@/data/visuals";

/**
 * The spaced Review round (improvement plan v2, item 5): questions
 * the student missed in practice come back on a widening schedule
 * (+1 day, +3 days, +7 days, +21 days) until a correct answer at the
 * final stage retires them. The round runs through the ordinary
 * QuestionRunner — same answer checker, same hint ladder — and posts
 * its per-question results to /api/review, which advances the stages.
 */

interface ReviewQuestionPayload {
  question: string;
  choices?: string[];
  answer: string;
  accept?: string[];
  hints?: [string, string, string];
  wrongFeedback?: string;
  visual?: VisualSpec;
}

interface DueItem {
  id: string;
  lessonSlug: string;
  itemIndex: number;
  stage: number;
  lessonCode: string;
  lessonTitle: string;
  question: ReviewQuestionPayload;
}

interface ReviewResponse {
  ok: boolean;
  locked?: string | null;
  items?: DueItem[];
  dueCount?: number;
  totalCount?: number;
  upcomingCount?: number;
  nextDueDate?: string | null;
}

interface SavedSummary {
  advanced: number;
  retired: number;
  reset: number;
}

function LockCard({
  title,
  body,
  cta,
  href,
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="bg-white border border-line rounded-[20px] p-8 max-w-[560px] mx-auto text-center">
      <div className="text-[34px]">🔒</div>
      <h2 className="font-display font-extrabold text-[22px] mt-3">{title}</h2>
      <p className="text-ink2 text-[14.5px] mt-2 leading-relaxed">{body}</p>
      {cta && href ? (
        <Link
          href={href}
          className="inline-block mt-5 bg-maple text-white font-bold px-6 py-3 rounded-[13px]"
        >
          {cta}
        </Link>
      ) : null}
    </section>
  );
}

const EXPIRED = {
  title: "Your free month has ended",
  body: "Everything your child has earned is saved and waiting — nothing is lost, and their review questions keep their place in line. Subscribe to a plan to continue right where they left off.",
  cta: "See plans",
  href: "/#pricing",
};

const EXPIRED_IN_SHELL = {
  title: "Your free month has ended",
  body: "Everything your child has earned is saved and waiting — nothing is lost, and their review questions keep their place in line. Once your plan is active again, they can continue right where they left off.",
};

const PROFILE_LOCKED = {
  title: "This profile is paused on your current plan",
  body: "This child profile is beyond your plan's profile limit, so new work can't be saved for it yet — everything already earned is safe and waiting. Switch to an active profile from the dashboard, or upgrade to the Family plan to unlock up to 4 children.",
  cta: "Switch profile",
  href: "/dashboard",
};

const PROFILE_LOCKED_IN_SHELL = {
  title: "This profile is paused on your current plan",
  body: "This child profile is beyond your plan's profile limit, so new work can't be saved for it yet — everything already earned is safe and waiting. Switch to an active profile from the dashboard to keep learning.",
  cta: "Switch profile",
  href: "/dashboard",
};

function formatDate(key: string): string {
  return new Date(`${key}T00:00:00`).toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function ReviewRound() {
  const inShell = useInAppShell();
  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "unavailable" }
    | { kind: "ready"; data: ReviewResponse }
  >({ kind: "loading" });
  const [saved, setSaved] = useState<SavedSummary | null>(null);
  const postedRef = useRef(false);

  useEffect(() => {
    let live = true;
    fetch("/api/review")
      .then((r) => r.json())
      .then((json: ReviewResponse) => {
        if (!live) return;
        if (json && json.ok === true) setState({ kind: "ready", data: json });
        else setState({ kind: "unavailable" });
      })
      .catch(() => {
        if (live) setState({ kind: "unavailable" });
      });
    return () => {
      live = false;
    };
  }, []);

  if (state.kind === "loading") {
    return (
      <div className="text-center text-ink3 font-semibold text-[14px] py-10">
        Checking your review round…
      </div>
    );
  }

  if (state.kind === "unavailable") {
    return (
      <section className="bg-white border border-line rounded-[20px] p-8 max-w-[560px] mx-auto text-center">
        <div className="text-[34px]">↻</div>
        <h2 className="font-display font-extrabold text-[22px] mt-3">
          Review round isn&apos;t available right now
        </h2>
        <p className="text-ink2 text-[14.5px] mt-2 leading-relaxed">
          Please try again a little later — practice keeps working as usual in
          the meantime.
        </p>
      </section>
    );
  }

  const { data } = state;
  if (data.locked === "trial_expired") {
    return <LockCard {...(inShell ? EXPIRED_IN_SHELL : EXPIRED)} />;
  }
  if (data.locked === "profile_locked") {
    return <LockCard {...(inShell ? PROFILE_LOCKED_IN_SHELL : PROFILE_LOCKED)} />;
  }

  const dueItems = data.items ?? [];
  const totalCount = data.totalCount ?? 0;

  if (dueItems.length === 0) {
    return (
      <section className="bg-white border border-line rounded-[20px] p-8 max-w-[560px] mx-auto text-center">
        <div className="text-[34px]">🎉</div>
        <h2 className="font-display font-extrabold text-[22px] mt-3">
          All caught up — nothing due
        </h2>
        <p className="text-ink2 text-[14.5px] mt-2 leading-relaxed">
          {totalCount > 0 && data.nextDueDate
            ? `Questions your child missed are resting until their next round — the next one is due ${formatDate(data.nextDueDate)}.`
            : "When a practice question is missed, it lands here and comes back tomorrow, then after 3 days, a week, and 3 weeks — until it sticks for good."}
        </p>
        <Link
          href="/grades/1"
          className="inline-block mt-5 bg-maple text-white font-bold px-6 py-3 rounded-[13px]"
        >
          Keep practising
        </Link>
      </section>
    );
  }

  const runnerItems: RunnerItem[] = dueItems.map((d, i) => ({
    n: i + 1,
    question: d.question.question,
    choices: d.question.choices,
    answer: d.question.answer,
    accept: d.question.accept,
    hints: d.question.hints,
    wrongFeedback: d.question.wrongFeedback,
    visual: d.question.visual,
  }));

  function onComplete(r: RunnerCompleteResult) {
    if (postedRef.current) return; // a retake replays locally only
    postedRef.current = true;
    const results = dueItems.map((d, i) => ({
      id: d.id,
      correct: r.results?.[i + 1] === true,
    }));
    fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results }),
      keepalive: true,
    })
      .then((res) => res.json())
      .then((json) => {
        if (json && json.ok === true) {
          setSaved({
            advanced: json.advanced ?? 0,
            retired: json.retired ?? 0,
            reset: json.reset ?? 0,
          });
        }
      })
      .catch(() => {
        // The round itself is done; saving is best-effort like the
        // other progress posts.
      });
  }

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-display font-extrabold text-[24px]">
          Review round — {data.dueCount ?? dueItems.length} question
          {(data.dueCount ?? dueItems.length) === 1 ? "" : "s"} waiting
        </h2>
        <p className="text-ink2 text-[14.5px] mt-1">
          These are questions missed in practice, coming back so they stick.
          Clear one and it rests longer — 3 days, then a week, then 3 weeks —
          before it retires for good. Miss one and it returns tomorrow.
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {dueItems.map((d) => (
            <span
              key={d.id}
              className="bg-mblue-soft text-mblue text-[11.5px] font-bold px-2.5 py-1 rounded-full"
            >
              {d.lessonCode} {d.lessonTitle}
            </span>
          ))}
        </div>
      </div>

      {saved && (
        <div className="bg-mgreen-soft border border-mgreen/30 rounded-[14px] px-5 py-4 mb-5">
          <div className="font-display font-bold text-[16px]">Review saved ✓</div>
          <p className="text-[14px] mt-1">
            {saved.retired > 0 &&
              `${saved.retired} question${saved.retired === 1 ? "" : "s"} retired for good. `}
            {saved.advanced > 0 &&
              `${saved.advanced} moved to a longer rest. `}
            {saved.reset > 0 &&
              `${saved.reset} will come back tomorrow. `}
            {saved.advanced + saved.retired + saved.reset === 0 &&
              "Nothing to file this time."}
          </p>
        </div>
      )}

      <QuestionRunner
        items={runnerItems}
        withHints
        gateItems={[]}
        minScore={runnerItems.length}
        title="Review round"
        finishNote="Every cleared question moves to a longer rest before it returns; anything missed comes back tomorrow. That spacing is what makes it stick."
        onComplete={onComplete}
      />
    </div>
  );
}

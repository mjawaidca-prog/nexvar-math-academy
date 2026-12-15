"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useAccess } from "@/lib/useAccess";
import { useAssignments } from "@/lib/useAssignments";
import { useInAppShell } from "@/lib/useInAppShell";
import { isTasteLesson } from "@/lib/access";

/**
 * Trial-model gates for the practice and quiz runners. The API is the real
 * enforcement (it refuses to record locked work); these screens exist so a
 * child never finishes a set that cannot be saved. When the access check
 * cannot be completed (API unavailable), the runner renders as before.
 */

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
  body: "Everything your child has earned is saved and waiting — nothing is lost. Subscribe to a plan to continue right where they left off.",
  cta: "See plans",
  href: "/#pricing",
};

// Inside the store shell there is no purchase path: the expired card is
// informational only (no plans link, no subscribe wording).
const EXPIRED_IN_SHELL = {
  title: "Your free month has ended",
  body: "Everything your child has earned is saved and waiting — nothing is lost. Once your plan is active again, they can continue right where they left off.",
};

const SIGNUP_PRACTICE = {
  title: "This lesson is part of the full academy",
  body: "Guests can try the first lesson of every grade free. Create a free account to unlock all 604 lessons — your first month is free, no card needed — and your child's progress will be saved to the account on any device.",
  cta: "Start your free month",
  href: "/sign-in",
};

const SIGNUP_QUIZ = {
  title: "Quizzes come with a free account",
  body: "Unit quizzes check mastery and award badges. Create a free account to take them — your first month is free, no card needed.",
  cta: "Start your free month",
  href: "/sign-in",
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

function Checking() {
  return (
    <div className="text-center text-ink3 font-semibold text-[14px] py-10">
      Checking your access…
    </div>
  );
}

export function PracticeGate({
  lessonSlug,
  children,
}: {
  lessonSlug: string;
  children: (studentId: string | null) => ReactNode;
}) {
  const { settled, access, studentId } = useAccess();
  const { settled: aSettled, assignments } = useAssignments();
  const inShell = useInAppShell();
  if (!settled) return <Checking />;
  if (access?.state === "expired") {
    // Teacher-version override (week 2): assigned practice stays open
    // after the family plan lapses; the API enforces the same rule.
    if (!aSettled) return <Checking />;
    if (assignments.some((a) => a.coversLessons.includes(lessonSlug))) {
      return <>{children(studentId)}</>;
    }
    return <LockCard {...(inShell ? EXPIRED_IN_SHELL : EXPIRED)} />;
  }
  if (access?.profileLocked)
    return <LockCard {...(inShell ? PROFILE_LOCKED_IN_SHELL : PROFILE_LOCKED)} />;
  if (access?.state === "guest" && !isTasteLesson(lessonSlug)) {
    return <LockCard {...SIGNUP_PRACTICE} />;
  }
  return <>{children(studentId)}</>;
}

export function QuizGate({
  unitSlug,
  form,
  children,
}: {
  unitSlug?: string;
  form?: string;
  children: (studentId: string | null) => ReactNode;
}) {
  const { settled, access, studentId } = useAccess();
  const { settled: aSettled, assignments } = useAssignments();
  const inShell = useInAppShell();
  if (!settled) return <Checking />;
  if (access?.state === "expired") {
    if (!aSettled) return <Checking />;
    if (
      unitSlug &&
      form &&
      assignments.some((a) => a.coversQuizzes.includes(`${unitSlug}:${form}`))
    ) {
      return <>{children(studentId)}</>;
    }
    return <LockCard {...(inShell ? EXPIRED_IN_SHELL : EXPIRED)} />;
  }
  if (access?.profileLocked)
    return <LockCard {...(inShell ? PROFILE_LOCKED_IN_SHELL : PROFILE_LOCKED)} />;
  if (access?.state === "guest") return <LockCard {...SIGNUP_QUIZ} />;
  return <>{children(studentId)}</>;
}

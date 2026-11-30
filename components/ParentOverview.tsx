"use client";
import Link from "next/link";
import StatTile from "./StatTile";
import ManageBillingButton from "./ManageBillingButton";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";
import { useAccess } from "@/lib/useAccess";
import { useProgress } from "@/lib/useProgress";

/**
 * Parent dashboard body — every figure on it is real account data:
 * child profiles from GET /api/profiles, subscription state from the
 * access block of GET /api/progress, and activity tiles from the
 * active profile's saved progress (the same summary the student
 * dashboard reads). While a source is loading — or when it is
 * unavailable — the page shows neutral placeholders and honest empty
 * states, never sample numbers.
 */
export default function ParentOverview() {
  const { settled: profilesSettled, data: profiles } = useProfiles();
  const { settled: accessSettled, access } = useAccess();
  const progress = useProgress();

  const profileList = profiles?.profiles ?? [];
  const active =
    profileList.find((p) => p.id === profiles?.activeId) ?? profileList[0];

  const entries = progress ? Object.values(progress.progress) : [];
  const lessonsDone = entries.filter(
    (p) => p.status === "mastered" || p.status === "completed"
  ).length;
  const quizResults = progress
    ? Object.values(progress.quiz).flatMap((byForm) => Object.values(byForm))
    : [];
  const avgQuiz =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce((sum, q) => sum + q.scorePct, 0) / quizResults.length
        )
      : null;

  return (
    <div>
      {/* Children — the account's real profiles */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {!profilesSettled ? (
          <span className="text-ink3 font-semibold text-[14px]">Loading your children…</span>
        ) : profileList.length > 0 ? (
          <div className="bg-white border border-line rounded-full p-1 flex flex-wrap">
            {profileList.map((p) => (
              <span
                key={p.id}
                className={
                  active && p.id === active.id
                    ? "bg-maple text-white font-bold text-[13.5px] px-4 py-1.5 rounded-full"
                    : "font-bold text-[13.5px] px-4 py-1.5 text-ink2"
                }
              >
                {profileDisplayName(p)} · Gr {p.grade}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-ink2 font-semibold text-[14px]">
            No child profiles yet — add one from the student dashboard.
          </span>
        )}
        <Link
          href="/dashboard"
          className="ml-auto bg-white border border-line3 font-bold px-5 py-2.5 rounded-[12px] text-[14px]"
        >
          Open the student dashboard →
        </Link>
      </div>

      {/* Activity — the active profile's real saved progress */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatTile
          label="Lessons completed"
          value={progress ? String(lessonsDone) : "—"}
          delta={active ? `${profileDisplayName(active)} · saved progress` : undefined}
        />
        <StatTile
          label="Avg quiz score"
          value={avgQuiz != null ? `${avgQuiz}%` : "—"}
          color="#3FAE6E"
          delta={avgQuiz != null ? "latest form per unit" : "no quizzes yet"}
        />
        <StatTile
          label="XP total"
          value={progress ? String(progress.student.xpTotal) : "—"}
          delta="10 XP per correct answer"
        />
        <StatTile
          label="Day streak"
          value={progress ? String(progress.student.streak) : "—"}
          color="#E0A23C"
          delta={
            progress && progress.student.streak > 0
              ? "keep it going ⚡"
              : "practise today to start one"
          }
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mt-5 items-start">
        {/* Children detail */}
        <section className="bg-white border border-line rounded-[22px] p-6">
          <h3 className="font-display font-bold text-[19px]">Your children</h3>
          {!profilesSettled ? (
            <p className="text-ink2 text-[14px] mt-2">Loading profiles…</p>
          ) : profileList.length === 0 ? (
            <p className="text-ink2 text-[14px] mt-2 leading-relaxed">
              No child profiles are on this account yet. Profiles are created
              and switched from the student dashboard — each child keeps their
              own grade, region and progress.
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {profileList.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line2 pb-3 last:border-0 last:pb-0"
                >
                  <span className="font-bold text-[15px]">
                    {profileDisplayName(p)}
                  </span>
                  <span className="text-ink2 text-[13.5px] font-semibold">
                    Grade {p.grade} · {p.province}
                  </span>
                  <span className="ml-auto text-[13.5px] font-bold text-maple">
                    {p.xp} XP
                  </span>
                  {p.locked && (
                    <span className="text-[12px] font-bold text-ink3">
                      Paused by your plan — progress stays readable
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
          {profiles?.signedIn && profiles.creationCap != null && (
            <p className="text-[13px] text-ink3 font-medium mt-4">
              {profileList.length} of {profiles.creationCap} child profiles in
              use on your plan.
            </p>
          )}
        </section>

        {/* Subscription — the account's real access state */}
        <section className="bg-white border border-line rounded-[22px] p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">
            Subscription
          </div>
          {!accessSettled ? (
            <p className="text-ink2 text-[14px] mt-2">Loading your subscription…</p>
          ) : !access ? (
            <p className="text-ink2 text-[14px] mt-2 leading-relaxed">
              Subscription details could not be loaded right now. Your
              child&rsquo;s progress is saved and unaffected.
            </p>
          ) : access.state === "guest" ? (
            <>
              <div className="font-display font-bold text-[21px] mt-1.5">
                You&rsquo;re browsing as a guest
              </div>
              <p className="text-ink2 text-[14px] mt-1 leading-relaxed">
                Create a free account to start the free month — every lesson
                unlocked, progress saved on any device, and a profile for each
                child.
              </p>
              <Link
                href="/sign-in"
                className="inline-block mt-3.5 font-bold text-mblue text-[14.5px]"
              >
                Start your free month →
              </Link>
            </>
          ) : access.state === "trialing" ? (
            <>
              <div className="font-display font-bold text-[21px] mt-1.5">
                Free trial — {access.daysLeft ?? 0}{" "}
                {access.daysLeft === 1 ? "day" : "days"} left
              </div>
              <p className="text-ink2 text-[14px] mt-1">
                {access.trialEndsAt
                  ? `Ends ${new Date(access.trialEndsAt).toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" })}. `
                  : ""}
                Every lesson is unlocked during the trial.
              </p>
              <Link
                href="/#pricing"
                className="inline-block mt-3.5 font-bold text-mblue text-[14.5px]"
              >
                See plans →
              </Link>
            </>
          ) : access.state === "active" ? (
            <>
              <div className="font-display font-bold text-[21px] mt-1.5">
                {access.plan === "family"
                  ? "Family plan"
                  : access.plan === "student"
                    ? "Student plan"
                    : "Subscription active"}
              </div>
              <p className="text-ink2 text-[14px] mt-1">
                {access.plan === "family"
                  ? "Up to 4 child profiles."
                  : access.plan === "student"
                    ? "1 child profile."
                    : "Your account has full access."}
                {access.hasBilling
                  ? " Billed through Stripe — update your card, download invoices or cancel from the billing portal."
                  : ""}
              </p>
              {access.hasBilling && (
                <div className="mt-3.5">
                  <ManageBillingButton className="font-bold text-mblue text-[14.5px]" />
                </div>
              )}
            </>
          ) : (
            <>
              <div className="font-display font-bold text-[21px] mt-1.5">
                Your free month has ended
              </div>
              <p className="text-ink2 text-[14px] mt-1 leading-relaxed">
                Everything your child earned is saved. Subscribe to a plan to
                continue right where they left off.
              </p>
              <Link
                href="/#pricing"
                className="inline-block mt-3.5 font-bold text-mblue text-[14.5px]"
              >
                See plans →
              </Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

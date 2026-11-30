"use client";
import Link from "next/link";
import { useProgress } from "@/lib/useProgress";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";

/**
 * Dashboard hero card, driven by the active profile's REAL saved
 * progress (GET /api/progress) — never by sample numbers.
 *
 * Fresh accounts (no lesson progress at all) get an honest start
 * state: zero lessons, zero XP, and a link to their grade map /
 * regional catalogue. Accounts with progress see their real counts.
 * While progress loads — or if it cannot load — the card shows a
 * neutral loading line instead of invented figures.
 *
 * The per-lesson "resume" target is deliberately not guessed: the
 * progress API exposes per-lesson status only (no recency), and the
 * lesson catalogues are server-side data, so the card routes to the
 * profile's own map/catalogue where real per-lesson state is shown.
 */
function catalogueFor(province: string, grade: number): { href: string; label: string } {
  switch (province) {
    case "BC":
      return { href: "/bc", label: "Open the BC catalogue" };
    case "United States":
      return { href: "/us", label: "Open the US catalogue" };
    case "Saskatchewan":
      return { href: "/sk", label: "Open the SK catalogue" };
    case "Ontario":
      return { href: "/on", label: "Open the ON catalogue" };
    case "Manitoba":
      return { href: "/mb", label: "Open the MB catalogue" };
    default:
      return { href: `/grades/${grade}`, label: `Open the Grade ${grade} map` };
  }
}

export default function ContinueLearningCard() {
  const progress = useProgress();
  const { data: profilesData } = useProfiles();
  const activeProfile = profilesData?.profiles.find(
    (p) => p.id === profilesData.activeId
  );
  const grade = activeProfile?.grade ?? 6;
  const province = activeProfile?.province ?? "Alberta";
  // Until the active profile is known, never present a guessed grade:
  // the card falls back to the neutral grade picker.
  const catalogue = activeProfile
    ? catalogueFor(province, grade)
    : { href: "/grades", label: "Choose your grade" };
  const firstName = activeProfile ? profileDisplayName(activeProfile) : null;

  if (!progress) {
    return (
      <section className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[24px] p-7 shadow-[0_22px_50px_rgba(200,57,43,0.28)]">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
          Your learning
        </div>
        <h2 className="font-display font-extrabold text-[27px] mt-2 leading-tight">
          Loading your saved progress…
        </h2>
        <p className="text-white/85 text-[14px] mt-2">
          Your lessons, streak and XP appear here as soon as they load.
        </p>
      </section>
    );
  }

  const entries = Object.values(progress.progress);
  const lessonsDone = entries.filter(
    (p) => p.status === "mastered" || p.status === "completed"
  ).length;
  const lessonsStarted = entries.length - lessonsDone;
  const xp = progress.student.xpTotal;
  const fresh = entries.length === 0;

  return (
    <section className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[24px] p-7 shadow-[0_22px_50px_rgba(200,57,43,0.28)]">
      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/75">
        {fresh ? "Start learning" : "Continue learning"}
        {activeProfile ? ` · Grade ${grade} · ${province}` : ""}
      </div>
      <h2 className="font-display font-extrabold text-[27px] mt-2 leading-tight">
        {fresh
          ? "Start your first lesson"
          : `Keep going${firstName && firstName !== "Student" ? `, ${firstName}` : ""}`}
      </h2>
      <p className="text-white/85 text-[14px] mt-2 leading-relaxed">
        {fresh
          ? "No lessons started yet. Pick the first unit on your map — your progress, streak and badges will show up here as you learn."
          : `${lessonsDone} lesson${lessonsDone === 1 ? "" : "s"} done${
              lessonsStarted > 0 ? ` · ${lessonsStarted} in progress` : ""
            } · ${xp} XP saved.`}
      </p>
      <Link
        href={catalogue.href}
        className="inline-block mt-5 bg-white text-maple font-bold px-6 py-3 rounded-[13px]"
      >
        {catalogue.label} →
      </Link>
    </section>
  );
}

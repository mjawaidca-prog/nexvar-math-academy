"use client";
import { useProgress } from "@/lib/useProgress";

/**
 * Dashboard badges, derived from REAL quiz results (GET
 * /api/progress): a unit's badge is earned when any form of that
 * unit's quiz has been passed. Nothing is pre-earned — an account
 * that has passed no unit quiz honestly sees "No badges yet".
 *
 * Badge names for the Alberta Grade 6 units come from each unit's
 * META (data/u01…u10, data/u04 QUIZ_MASTERY); other units fall back
 * to a plain unit label.
 */
const UNIT_BADGES: Record<string, string> = {
  u01: "Integers",
  u02: "Factors & Primes",
  u03: "Decimals",
  u04: "Fractions",
  u05: "Ratios & Percent",
  u06: "Algebra",
  u07: "Geometry",
  u08: "Measurement",
  u09: "Patterns & Functions",
  u10: "Relative Frequency",
};

const COLORS = ["#E0A23C", "#3FAE6E", "#3E7BC9", "#C8392B"];

export default function BadgesCard() {
  const progress = useProgress();

  const earned: string[] = progress
    ? Object.entries(progress.quiz)
        .filter(([, forms]) => Object.values(forms).some((f) => f.passed))
        .map(([slug]) => UNIT_BADGES[slug] ?? `Unit ${slug.toUpperCase()}`)
    : [];

  return (
    <section className="bg-white border border-line rounded-[20px] p-6">
      <h3 className="font-display font-bold text-[17px]">Badges</h3>
      {!progress ? (
        <p className="text-ink2 text-[13.5px] mt-2">Loading your saved progress…</p>
      ) : earned.length === 0 ? (
        <p className="text-ink2 text-[13.5px] mt-2 leading-relaxed">
          No badges yet — pass a unit quiz to earn your first badge. Every
          unit quiz passed earns that unit&rsquo;s badge.
        </p>
      ) : (
        <>
          <div className="flex flex-wrap gap-3 mt-3.5">
            {earned.map((name, i) => {
              const c = COLORS[i % COLORS.length];
              return (
                <div key={name} className="text-center">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-[22px]"
                    style={{ background: `${c}22`, border: `2px solid ${c}` }}
                  >
                    🍁
                  </div>
                  <div className="text-[10.5px] font-bold text-ink2 mt-1.5 leading-tight w-14">
                    {name}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-ink2 text-[13.5px] mt-3">
            Earned by passing the unit quiz. More badges wait in every unit.
          </p>
        </>
      )}
    </section>
  );
}

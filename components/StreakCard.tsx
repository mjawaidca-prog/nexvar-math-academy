"use client";
import { useProgress } from "@/lib/useProgress";

/**
 * Dashboard streak ring, driven by the student's REAL streak from
 * GET /api/progress (consecutive practice days, lib/progress.ts).
 * The ring fills toward a 7-day streak. A fresh account honestly
 * shows 0; while progress loads (or cannot load) the ring stays
 * empty with a dash — never a sample number.
 */
export default function StreakCard() {
  const progress = useProgress();
  const streak = progress?.student.streak;
  const r = 34;
  const c = 2 * Math.PI * r;
  const pct = streak != null ? Math.min(streak, 7) / 7 : 0;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 flex items-center gap-5">
      <div className="relative w-[92px] h-[92px] shrink-0">
        <svg width="92" height="92" className="-rotate-90">
          <circle cx="46" cy="46" r={r} fill="none" stroke="#F0E9E0" strokeWidth="9" />
          <circle
            cx="46"
            cy="46"
            r={r}
            fill="none"
            stroke="#E0A23C"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-extrabold text-[19px]">
            {streak != null ? streak : "—"}
          </span>
          <span className="text-[10px] font-bold text-ink3 uppercase tracking-wide">
            day streak
          </span>
        </div>
      </div>
      <div>
        <h3 className="font-display font-bold text-[17px]">Day streak</h3>
        <p className="text-ink2 text-[13.5px] mt-0.5">
          {streak == null
            ? "Loading your saved progress…"
            : streak === 0
              ? "No streak yet — practise today to start one."
              : streak === 1
                ? "1 day in a row. Practise again today to keep it growing."
                : `${streak} days in a row. Practise today to keep it going.`}
        </p>
      </div>
    </section>
  );
}

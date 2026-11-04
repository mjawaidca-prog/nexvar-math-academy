"use client";
import Link from "next/link";
import type { Lesson } from "@/data/u04";
import { useProgress } from "@/lib/useProgress";

/**
 * Generic per-unit lesson rail for the /learn/[unitId]/[lessonId] pages
 * (ProgressRail.tsx remains the U04-specific original). When saved progress
 * loads, each lesson shows its real status (mastered / in progress + best
 * score); while loading or when the DB is not configured it falls back to
 * the position-based display (earlier lessons ✓, later lessons ○).
 */
export default function UnitProgressRail({
  unitId,
  unitTitle,
  lessons,
  currentId,
  learnBase = "/learn",
}: {
  unitId: string;
  unitTitle: string;
  lessons: Lesson[];
  currentId: string;
  /** Route prefix for lesson links — "/learn" (Grade 6) or "/g7/learn" (Grade 7). */
  learnBase?: string;
}) {
  const data = useProgress();
  const idx = lessons.findIndex((l) => l.id === currentId);

  return (
    <div className="bg-white border border-line rounded-[20px] p-5">
      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">
        {unitId.toUpperCase()} {unitTitle} — progress
      </div>
      <ul className="mt-3 space-y-1">
        {lessons.map((l, i) => {
          const current = l.id === currentId;
          const saved = data?.progress[l.id];
          let marker: string;
          let note = "";
          if (current) {
            marker = "▶";
          } else if (saved?.status === "mastered") {
            marker = "🏅";
            note = saved.scorePct != null ? ` · ${saved.scorePct}%` : "";
          } else if (saved?.status === "completed") {
            marker = "✓";
            note = saved.scorePct != null ? ` · ${saved.scorePct}%` : "";
          } else if (saved?.status === "in_progress") {
            marker = "◐";
            note = saved.scorePct != null ? ` · best ${saved.scorePct}%` : "";
          } else if (data) {
            marker = "○";
          } else {
            marker = i < idx ? "✓" : "○";
          }
          return (
            <li key={l.id}>
              <Link
                href={`${learnBase}/${unitId}/${l.id}`}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-[13.5px] ${
                  current
                    ? "bg-maple-soft font-bold text-maple"
                    : "text-ink2 font-medium hover:bg-line2"
                }`}
              >
                <span>{marker}</span>
                <span>
                  {l.code} · {l.title}
                  {note && <span className="text-ink3 font-semibold">{note}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {data && (
        <p className="text-[12px] text-ink3 font-medium mt-3">
          Saved on this device · ⚡ {data.student.xpTotal} XP · {data.student.streak}-day streak
        </p>
      )}
    </div>
  );
}

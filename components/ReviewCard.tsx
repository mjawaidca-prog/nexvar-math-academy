"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Dashboard card for the spaced Review round. Renders nothing until
 * the active profile actually has tracked review questions (due or
 * scheduled), mirroring AssignmentsCard's render-nothing-when-empty
 * behaviour. The count comes from GET /api/review.
 */
export default function ReviewCard() {
  const [info, setInfo] = useState<{
    dueCount: number;
    totalCount: number;
    nextDueDate: string | null;
  } | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/review")
      .then((r) => r.json())
      .then((json) => {
        if (!live || !json || json.ok !== true) return;
        setInfo({
          dueCount: json.dueCount ?? 0,
          totalCount: json.totalCount ?? 0,
          nextDueDate: json.nextDueDate ?? null,
        });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  if (!info || info.totalCount === 0) return null;

  const nextDate = info.nextDueDate
    ? new Date(`${info.nextDueDate}T00:00:00`).toLocaleDateString("en-CA", {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
      <h3 className="font-display font-bold text-[19px]">↻ Review round</h3>
      <p className="text-ink2 text-[14.5px] mt-2 leading-relaxed">
        {info.dueCount > 0 ? (
          <>
            <strong className="text-ink">
              {info.dueCount} question{info.dueCount === 1 ? "" : "s"} waiting
            </strong>{" "}
            — questions missed in practice, coming back so they stick.
          </>
        ) : (
          <>
            All caught up. Missed questions are resting
            {nextDate ? ` — the next round is due ${nextDate}` : ""}.
          </>
        )}
      </p>
      {info.dueCount > 0 && (
        <Link
          href="/review"
          className="inline-block mt-4 bg-maple hover:bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[12px] text-[14px]"
        >
          Start the round →
        </Link>
      )}
    </section>
  );
}

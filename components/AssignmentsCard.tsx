"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { useAssignments } from "@/lib/useAssignments";

/**
 * "Now" for the overdue check, read as an external value so render
 * stays pure (no Date.now() during render). The snapshot is taken
 * once, when the card first reads it on the client; the server
 * snapshot (0) flags nothing overdue during the first paint.
 */
let nowCache: number | null = null;

function subscribeNoop(): () => void {
  return () => {};
}

function getNowSnapshot(): number {
  if (nowCache === null) nowCache = Date.now();
  return nowCache;
}

function getServerNowSnapshot(): number {
  return 0;
}

/**
 * "From your teacher" — the active profile's assignments on the
 * dashboard (teacher version, week 2). Renders nothing when the child
 * has no assignments. Due dates display in the reader's locale; an
 * overdue, unfinished assignment is flagged plainly.
 */
export default function AssignmentsCard() {
  const { settled, assignments } = useAssignments();
  const now = useSyncExternalStore(subscribeNoop, getNowSnapshot, getServerNowSnapshot);

  if (!settled || assignments.length === 0) return null;
  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
      <h3 className="font-display font-bold text-[19px]">From your teacher</h3>
      <ul className="mt-3 divide-y divide-line">
        {assignments.map((a) => {
          const due = a.dueDate ? new Date(a.dueDate) : null;
          const overdue = !a.done && due !== null && due.getTime() < now;
          return (
            <li key={a.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold text-[14.5px]">{a.label}</div>
                <div className="text-ink3 text-[13px] font-medium">
                  {a.className} · {a.teacherName}
                  {due
                    ? ` · Due ${due.toLocaleDateString("en-CA", { month: "short", day: "numeric" })}`
                    : ""}
                  {overdue ? (
                    <span className="text-maple-deep font-bold"> · Past due</span>
                  ) : null}
                </div>
              </div>
              {a.done ? (
                <span className="bg-mgreen-soft text-mgreen font-bold text-[13px] px-3.5 py-1.5 rounded-full">
                  ✓ Done
                </span>
              ) : (
                <Link
                  href={a.href}
                  className="bg-maple text-white font-bold text-[13.5px] px-4 py-2 rounded-[11px]"
                >
                  Start →
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

interface UnitRow {
  unitSlug: string;
  title: string;
  lessonsDone: number;
  lessonsTotal: number;
  quizA: number | null;
  quizB: number | null;
}
interface StudentReport {
  studentId: string;
  name: string | null;
  grade: number;
  xp: number;
  lessonsMastered: number;
  lessonsCompleted: number;
  quizzesTaken: number;
  quizzesPassed: number;
  lastActiveAt: string | null;
  units: UnitRow[];
}
interface Report {
  className: string;
  grade: number | null;
  code: string;
  students: StudentReport[];
}

function fmtDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function ReportView() {
  const params = useSearchParams();
  const classId = params.get("classId") ?? "";
  const [report, setReport] = useState<Report | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!classId) return;
    fetch(`/api/classes/report?classId=${classId}`)
      .then((r) => r.json())
      .then((json) => {
        if (json?.ok && json.report) setReport(json.report as Report);
        else setFailed(true);
      })
      .catch(() => setFailed(true));
  }, [classId]);

  if (!classId || failed) {
    return (
      <p className="text-ink2 font-semibold">
        This report could not be loaded.{" "}
        <Link href="/teach" className="text-maple-deep underline">
          Back to For Teachers
        </Link>
      </p>
    );
  }
  if (!report) return <p className="text-ink3 font-semibold">Loading report…</p>;

  const cell = "border border-neutral-300 px-3 py-2 text-left text-[13.5px]";
  return (
    <div className="text-neutral-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
            Nexvar Math Academy · Class report
          </div>
          <h1 className="font-display text-[26px] font-extrabold mt-1">
            {report.className}
            {report.grade ? ` · Grade ${report.grade}` : ""}
          </h1>
          <p className="text-[13px] text-neutral-500 font-medium">
            Class code {report.code} · Generated {fmtDate(new Date().toISOString())} ·{" "}
            {report.students.length} student{report.students.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <Link
            href="/teach"
            className="font-bold text-[13.5px] border border-line px-4 py-2 rounded-[10px] bg-white"
          >
            ← For Teachers
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="bg-maple text-white font-bold text-[13.5px] px-4 py-2 rounded-[10px]"
          >
            Print this report
          </button>
        </div>
      </div>

      <table className="w-full border-collapse mt-6 bg-white">
        <thead>
          <tr>
            {["Student", "Grade", "XP", "Lessons done", "Mastered", "Quizzes passed", "Last active"].map(
              (h) => (
                <th key={h} className={cell + " bg-neutral-100 font-bold"}>
                  {h}
                </th>
              )
            )}
          </tr>
        </thead>
        <tbody>
          {report.students.map((s) => (
            <tr key={s.studentId}>
              <td className={cell + " font-semibold"}>{s.name ?? "Student"}</td>
              <td className={cell}>{s.grade}</td>
              <td className={cell}>{s.xp}</td>
              <td className={cell}>{s.lessonsCompleted}</td>
              <td className={cell}>{s.lessonsMastered}</td>
              <td className={cell}>
                {s.quizzesPassed} of {s.quizzesTaken} taken
              </td>
              <td className={cell}>{fmtDate(s.lastActiveAt)}</td>
            </tr>
          ))}
          {report.students.length === 0 ? (
            <tr>
              <td className={cell} colSpan={7}>
                No students have joined this class yet.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>

      {report.students.map((s) => (
        <div key={s.studentId} className="mt-8 break-inside-avoid">
          <h2 className="font-display font-bold text-[18px]">
            {s.name ?? "Student"} · Grade {s.grade}
          </h2>
          {s.units.length === 0 ? (
            <p className="text-[13.5px] text-neutral-500 mt-1">
              No academy work recorded yet.
            </p>
          ) : (
            <table className="w-full border-collapse mt-2 bg-white">
              <thead>
                <tr>
                  {["Unit", "Lessons done", "Quiz A (best)", "Quiz B (best)"].map((h) => (
                    <th key={h} className={cell + " bg-neutral-100 font-bold"}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.units.map((u) => (
                  <tr key={u.unitSlug}>
                    <td className={cell}>
                      {u.unitSlug.toUpperCase()} · {u.title}
                    </td>
                    <td className={cell}>
                      {u.lessonsDone} of {u.lessonsTotal}
                    </td>
                    <td className={cell}>{u.quizA === null ? "—" : `${u.quizA}%`}</td>
                    <td className={cell}>{u.quizB === null ? "—" : `${u.quizB}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ))}

      <p className="text-[12px] text-neutral-500 mt-10">
        Progress is read from each student&rsquo;s own academy record. This
        report lists only students enrolled in this class; parents can leave
        the class at any time, which removes the student from future reports.
      </p>
    </div>
  );
}

export default function TeachReportPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-8">
      <div className="max-w-[900px] mx-auto">
        <Suspense fallback={<p className="text-ink3 font-semibold">Loading report…</p>}>
          <ReportView />
        </Suspense>
      </div>
    </main>
  );
}

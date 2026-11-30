"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

interface RosterEntry {
  studentId: string;
  name: string | null;
  grade: number;
  xp: number;
}
interface TeacherClass {
  id: string;
  name: string;
  grade: number | null;
  code: string;
  students: RosterEntry[];
}
interface ClassesResponse {
  ok?: boolean;
  signedIn?: boolean;
  role?: string;
  teaching?: TeacherClass[];
}
interface TeacherAssignment {
  id: string;
  label: string;
  dueDate: string | null;
  doneCount: number;
  enrolledCount: number;
}
interface CurriculumGrade {
  label: string;
  units: {
    unitId: string;
    title: string;
    lessons: { id: string; code: string; title: string }[];
  }[];
}

/** One read of the teacher's classes payload; { ok: false } on failure. */
async function fetchClasses(): Promise<ClassesResponse> {
  try {
    const res = await fetch("/api/classes");
    return (await res.json()) as ClassesResponse;
  } catch {
    return { ok: false };
  }
}

const inputCls =
  "text-[14.5px] font-semibold text-ink bg-cream border border-line rounded-[10px] px-3 py-2.5";

function AssignForm({
  classId,
  onAssigned,
}: {
  classId: string;
  onAssigned: () => void;
}) {
  const [grades, setGrades] = useState<CurriculumGrade[]>([]);
  const [gradeIdx, setGradeIdx] = useState(3); // Grade 4 default-ish
  const [unitId, setUnitId] = useState("");
  const [kind, setKind] = useState<"unit" | "lesson" | "quiz">("unit");
  const [lessonId, setLessonId] = useState("");
  const [form, setForm] = useState<"A" | "B" | "">("A");
  const [due, setDue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/curriculum")
      .then((r) => r.json())
      .then((json) => {
        if (json?.ok && Array.isArray(json.grades)) {
          setGrades(json.grades as CurriculumGrade[]);
        }
      })
      .catch(() => {});
  }, []);

  const grade = grades[gradeIdx];
  const unit = grade?.units.find((u) => u.unitId === unitId) ?? grade?.units[0];

  async function assign() {
    if (!unit) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId,
          kind,
          unitSlug: unit.unitId,
          lessonSlug: kind === "lesson" ? lessonId || unit.lessons[0]?.id : undefined,
          quizForm: kind === "quiz" ? form || undefined : undefined,
          dueDate: due || undefined,
        }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (json.ok) {
        onAssigned();
      } else {
        setError("That assignment could not be saved — please try again.");
      }
    } catch {
      setError("That assignment could not be saved — please try again.");
    }
    setBusy(false);
  }

  if (grades.length === 0 || !grade || !unit) {
    return <p className="text-ink3 text-[13.5px] font-semibold mt-4">Loading curriculum…</p>;
  }

  return (
    <div className="mt-5 border-t border-line pt-4">
      <h4 className="font-display font-bold text-[16px]">Assign work</h4>
      <div className="flex flex-wrap gap-2.5 mt-3">
        <select
          value={gradeIdx}
          onChange={(e) => {
            setGradeIdx(Number(e.target.value));
            setUnitId("");
            setLessonId("");
          }}
          className={inputCls}
        >
          {grades.map((g, i) => (
            <option key={g.label} value={i}>
              {g.label}
            </option>
          ))}
        </select>
        <select
          value={unit.unitId}
          onChange={(e) => {
            setUnitId(e.target.value);
            setLessonId("");
          }}
          className={inputCls + " max-w-[280px]"}
        >
          {grade.units.map((u) => (
            <option key={u.unitId} value={u.unitId}>
              {u.unitId.toUpperCase()} · {u.title}
            </option>
          ))}
        </select>
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as typeof kind)}
          className={inputCls}
        >
          <option value="unit">Whole unit</option>
          <option value="lesson">One lesson</option>
          <option value="quiz">Quiz</option>
        </select>
        {kind === "lesson" ? (
          <select
            value={lessonId || unit.lessons[0]?.id || ""}
            onChange={(e) => setLessonId(e.target.value)}
            className={inputCls + " max-w-[280px]"}
          >
            {unit.lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.code} · {l.title}
              </option>
            ))}
          </select>
        ) : null}
        {kind === "quiz" ? (
          <select
            value={form}
            onChange={(e) => setForm(e.target.value as typeof form)}
            className={inputCls}
          >
            <option value="A">Quiz A</option>
            <option value="B">Quiz B</option>
            <option value="">Quiz A or B</option>
          </select>
        ) : null}
        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          className={inputCls}
          aria-label="Due date (optional)"
        />
        <button
          type="button"
          onClick={assign}
          disabled={busy}
          className="bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] disabled:opacity-50"
        >
          {busy ? "Assigning…" : "Assign"}
        </button>
      </div>
      {error ? (
        <p className="mt-2.5 text-[13.5px] font-semibold text-maple-deep">{error}</p>
      ) : null}
    </div>
  );
}

interface ReportStudent {
  studentId: string;
  name: string | null;
  grade: number;
  xp: number;
  lessonsMastered: number;
  lessonsCompleted: number;
  quizzesTaken: number;
  quizzesPassed: number;
  lastActiveAt: string | null;
  units: {
    unitSlug: string;
    title: string;
    lessonsDone: number;
    lessonsTotal: number;
    quizA: number | null;
    quizB: number | null;
  }[];
  recent: { kind: string; label: string; scorePct: number; at: string }[];
}

function ClassProgress({ classId }: { classId: string }) {
  const [students, setStudents] = useState<ReportStudent[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    fetch(`/api/classes/report?classId=${classId}`)
      .then((r) => r.json())
      .then((json) => {
        if (live) {
          setStudents(
            json?.ok && json.report ? (json.report.students as ReportStudent[]) : []
          );
        }
      })
      .catch(() => {
        if (live) setStudents([]);
      });
    return () => {
      live = false;
    };
  }, [classId]);

  if (students === null || students.length === 0) return null;

  return (
    <div className="mt-5 border-t border-line pt-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-display font-bold text-[16px]">Class progress</h4>
        <Link
          href={`/teach/report?classId=${classId}`}
          className="font-bold text-[13px] text-maple-deep border border-maple/40 px-3 py-1.5 rounded-[9px]"
        >
          Printable report
        </Link>
      </div>
      <ul className="mt-3 divide-y divide-line">
        {students.map((s) => (
          <li key={s.studentId} className="py-3">
            <button
              type="button"
              onClick={() => setOpen(open === s.studentId ? null : s.studentId)}
              className="w-full flex flex-wrap items-center justify-between gap-2 text-left"
            >
              <span className="font-semibold text-[14.5px]">
                {s.name ?? "Student"} · Grade {s.grade}
                <span className="text-ink3 text-[12.5px] font-bold">
                  {" "}
                  · {open === s.studentId ? "Hide detail ▲" : "Detail ▼"}
                </span>
              </span>
              <span className="text-ink3 text-[13px] font-bold">
                {s.xp} XP · {s.lessonsMastered} mastered · Quizzes{" "}
                {s.quizzesPassed}/{s.quizzesTaken} passed
                {s.lastActiveAt
                  ? ` · Last active ${new Date(s.lastActiveAt).toLocaleDateString("en-CA", { month: "short", day: "numeric" })}`
                  : " · No activity yet"}
              </span>
            </button>
            {open === s.studentId ? (
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink3">
                    Units
                  </div>
                  {s.units.length === 0 ? (
                    <p className="text-ink3 text-[13px] font-medium mt-1.5">
                      No units started yet.
                    </p>
                  ) : (
                    <ul className="mt-1.5 space-y-1.5">
                      {s.units.map((u) => (
                        <li key={u.unitSlug} className="text-[13.5px] font-medium text-ink2">
                          <span className="font-semibold text-ink">
                            {u.unitSlug.toUpperCase()}
                          </span>{" "}
                          {u.title} — {u.lessonsDone}/{u.lessonsTotal} lessons
                          {u.quizA !== null ? ` · Quiz A ${u.quizA}%` : ""}
                          {u.quizB !== null ? ` · Quiz B ${u.quizB}%` : ""}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink3">
                    Recent activity
                  </div>
                  {s.recent.length === 0 ? (
                    <p className="text-ink3 text-[13px] font-medium mt-1.5">
                      Nothing yet.
                    </p>
                  ) : (
                    <ul className="mt-1.5 space-y-1.5">
                      {s.recent.map((r, i) => (
                        <li key={i} className="text-[13.5px] font-medium text-ink2">
                          <span className="font-semibold text-ink">
                            {r.kind === "quiz" ? "Quiz" : "Practice"} · {r.label}
                          </span>{" "}
                          — {r.scorePct}% ·{" "}
                          {new Date(r.at).toLocaleDateString("en-CA", {
                            month: "short",
                            day: "numeric",
                          })}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One read of a class's assignments; [] on any failure. */
async function fetchAssignments(classId: string): Promise<TeacherAssignment[]> {
  try {
    const res = await fetch(`/api/assignments?classId=${classId}`);
    const json = (await res.json()) as {
      ok?: boolean;
      assignments?: TeacherAssignment[];
    };
    return json.ok ? (json.assignments ?? []) : [];
  } catch {
    return [];
  }
}

function ClassAssignments({ classId }: { classId: string }) {
  const [items, setItems] = useState<TeacherAssignment[] | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let live = true;
    fetchAssignments(classId).then((list) => {
      if (live) setItems(list);
    });
    return () => {
      live = false;
    };
  }, [classId, tick]);

  async function remove(id: string) {
    try {
      await fetch("/api/assignments/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignmentId: id }),
      });
    } catch {
      /* reload shows the truth either way */
    }
    setTick((t) => t + 1);
  }

  return (
    <>
      {items && items.length > 0 ? (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {items.map((a) => (
            <li key={a.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[14.5px]">
                {a.label}
                {a.dueDate ? (
                  <span className="text-ink3 text-[13px] font-medium">
                    {" "}
                    · Due{" "}
                    {new Date(a.dueDate).toLocaleDateString("en-CA", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                ) : null}
              </span>
              <span className="flex items-center gap-3">
                <span className="text-ink3 text-[13px] font-bold">
                  {a.doneCount}/{a.enrolledCount} done
                </span>
                <button
                  type="button"
                  onClick={() => remove(a.id)}
                  className="font-bold text-[13px] text-maple-deep border border-maple/40 px-3 py-1 rounded-[9px]"
                >
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <AssignForm classId={classId} onAssigned={() => setTick((t) => t + 1)} />
    </>
  );
}

/**
 * The teacher home (teacher version): become a teacher, create
 * classes, hand out the class code, see who has joined, assign work
 * (week 2) and watch completion counts.
 */
export default function TeacherPanel() {
  const [data, setData] = useState<ClassesResponse | null>(null);
  const [className, setClassName] = useState("");
  const [classGrade, setClassGrade] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setData(await fetchClasses());
  }, []);

  useEffect(() => {
    let live = true;
    fetchClasses().then((d) => {
      if (live) setData(d);
    });
    return () => {
      live = false;
    };
  }, []);

  async function becomeTeacher() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/account/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "teacher" }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (json.ok) await load();
      else setError("That did not work — please try again.");
    } catch {
      setError("That did not work — please try again.");
    }
    setBusy(false);
  }

  async function createClass() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/classes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: className,
          grade: classGrade ? Number(classGrade) : undefined,
        }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (json.ok) {
        setClassName("");
        setClassGrade("");
        await load();
      } else {
        setError("The class could not be created — check the name and try again.");
      }
    } catch {
      setError("The class could not be created — please try again.");
    }
    setBusy(false);
  }

  if (data === null) {
    return <p className="text-ink3 font-semibold text-[14.5px]">Loading…</p>;
  }

  if (!data.signedIn) {
    return (
      <div className="bg-white border border-line rounded-[20px] p-6 max-w-[640px]">
        <h3 className="font-display font-bold text-[19px]">Teach with Nexvar Math Academy</h3>
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
          Create a class, share one short code with your students&rsquo;
          families, assign units, lessons and quizzes, and watch their
          progress in one place — every lesson follows the Alberta
          curriculum. Teacher accounts are free.
        </p>
        <Link
          href="/sign-in"
          className="inline-block mt-4 bg-maple text-white font-bold px-6 py-3 rounded-[13px]"
        >
          Sign in to get started →
        </Link>
      </div>
    );
  }

  if (data.role !== "teacher") {
    return (
      <div className="bg-white border border-line rounded-[20px] p-6 max-w-[640px]">
        <h3 className="font-display font-bold text-[19px]">Start teaching</h3>
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
          Turn this account into a teacher account. Your family profiles,
          progress and subscription stay exactly as they are — the
          teacher tools are added on top, and teacher accounts are free.
        </p>
        {error ? (
          <p className="mt-3 text-[13.5px] font-semibold text-maple-deep">{error}</p>
        ) : null}
        <button
          type="button"
          onClick={becomeTeacher}
          disabled={busy}
          className="mt-4 bg-maple text-white font-bold px-6 py-3 rounded-[13px] disabled:opacity-50"
        >
          {busy ? "Setting up…" : "Create my teacher account"}
        </button>
      </div>
    );
  }

  const classes = data.teaching ?? [];
  return (
    <div className="space-y-5 max-w-[760px]">
      <div className="bg-white border border-line rounded-[20px] p-6">
        <h3 className="font-display font-bold text-[19px]">Create a class</h3>
        <div className="flex flex-wrap gap-3 mt-4">
          <input
            type="text"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder="Class name — e.g. Room 12 Math"
            maxLength={60}
            className="flex-1 min-w-[220px] text-[15px] font-semibold text-ink bg-cream border border-line rounded-[10px] px-3.5 py-2.5"
          />
          <select
            value={classGrade}
            onChange={(e) => setClassGrade(e.target.value)}
            className="text-[15px] font-semibold text-ink bg-cream border border-line rounded-[10px] px-3 py-2.5"
          >
            <option value="">Any grade</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
              <option key={g} value={g}>
                Grade {g}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={createClass}
            disabled={busy || !className.trim()}
            className="bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] disabled:opacity-50"
          >
            {busy ? "Creating…" : "Create class"}
          </button>
        </div>
        {error ? (
          <p className="mt-3 text-[13.5px] font-semibold text-maple-deep">{error}</p>
        ) : null}
        <p className="text-ink3 text-[13px] font-medium mt-3">
          You&rsquo;ll get a short class code. Give it to your students&rsquo;
          parents — they enter it once, from their family account, and
          their child appears on your roster.
        </p>
      </div>

      {classes.map((c) => (
        <div key={c.id} className="bg-white border border-line rounded-[20px] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display font-bold text-[19px]">
              {c.name}
              {c.grade ? (
                <span className="text-ink3 text-[14px] font-bold"> · Grade {c.grade}</span>
              ) : null}
            </h3>
            <div className="text-right">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-ink3">
                Class code
              </div>
              <div className="font-display font-extrabold text-[24px] tracking-[0.18em] text-maple-deep">
                {c.code}
              </div>
            </div>
          </div>
          {c.students.length === 0 ? (
            <p className="text-ink3 text-[14px] font-medium mt-3">
              No students yet — share the code with your class families.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {c.students.map((s) => (
                <li key={s.studentId} className="py-2.5 flex items-center justify-between">
                  <span className="font-semibold text-[14.5px]">
                    {s.name ?? "Student"} · Grade {s.grade}
                  </span>
                  <span className="text-ink3 text-[13px] font-bold">{s.xp} XP</span>
                </li>
              ))}
            </ul>
          )}
          <ClassProgress classId={c.id} />
          <ClassAssignments classId={c.id} />
        </div>
      ))}
    </div>
  );
}

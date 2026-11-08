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

/**
 * The teacher home (teacher version, week 1): become a teacher, create
 * classes, hand out the class code, see who has joined. Assignments
 * and the full teacher dashboard arrive in weeks 2–3.
 */
export default function TeacherPanel() {
  const [data, setData] = useState<ClassesResponse | null>(null);
  const [className, setClassName] = useState("");
  const [classGrade, setClassGrade] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/classes");
      setData((await res.json()) as ClassesResponse);
    } catch {
      setData({ ok: false });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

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
          families, and watch their practice and quiz results in one
          place — every lesson follows the Alberta curriculum. Teacher
          accounts are free.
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
        </div>
      ))}
    </div>
  );
}

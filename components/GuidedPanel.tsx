"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { GUIDED_CLASSES } from "@/lib/guided";

interface Profile {
  id: string;
  displayName: string | null;
  grade: number;
}
interface ProfilesResponse {
  signedIn?: boolean;
  profiles?: Profile[];
  activeId?: string | null;
}

/**
 * The Guided Class join panel on /guided: one row per grade with the
 * class code and a join control. Joining uses the same enrolment API
 * as any class (with the same disclosure shown on the dashboard card:
 * the learning team sees the child's name, grade and progress).
 * Signed-out visitors get the sign-in path instead.
 */
export default function GuidedPanel() {
  const [data, setData] = useState<ProfilesResponse | null>(null);
  const [studentByGrade, setStudentByGrade] = useState<Record<number, string>>({});
  const [joined, setJoined] = useState<Record<number, boolean>>({});
  const [busy, setBusy] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profiles")
      .then((r) => r.json())
      .then((json: ProfilesResponse) => setData(json))
      .catch(() => setData({ signedIn: false }));
  }, []);

  async function join(grade: number, code: string) {
    const profiles = data?.profiles ?? [];
    const studentId =
      studentByGrade[grade] ??
      profiles.find((p) => p.grade === grade)?.id ??
      profiles[0]?.id;
    if (!studentId) return;
    setBusy(grade);
    setError(null);
    try {
      const res = await fetch("/api/classes/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, studentId }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (json.ok) setJoined((j) => ({ ...j, [grade]: true }));
      else setError("That join did not go through — please try again.");
    } catch {
      setError("That join did not go through — please try again.");
    }
    setBusy(null);
  }

  if (data === null) {
    return <p className="text-ink3 font-semibold text-[14.5px]">Loading classes…</p>;
  }

  if (!data.signedIn) {
    return (
      <div className="bg-white border border-line rounded-[20px] p-6 max-w-[680px]">
        <h3 className="font-display font-bold text-[19px]">Joining takes one minute</h3>
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
          Create your free family account first (your first month is
          free, no card needed), then come back to this page and join
          your child&rsquo;s grade class with one tap. You can also join
          later, from your dashboard.
        </p>
        <Link
          href="/sign-in"
          className="inline-block mt-4 bg-maple text-white font-bold px-6 py-3 rounded-[13px]"
        >
          Start your free month →
        </Link>
        <div className="grid gap-2.5 mt-6 sm:grid-cols-2">
          {GUIDED_CLASSES.map((g) => (
            <div key={g.grade} className="bg-cream border border-line rounded-[13px] px-4 py-3">
              <span className="font-display font-bold text-[15px]">{g.name}</span>
              <span className="block text-ink3 text-[12.5px] font-semibold">
                Class code {g.code}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const profiles = data.profiles ?? [];
  return (
    <div className="bg-white border border-line rounded-[20px] p-6 max-w-[680px]">
      <h3 className="font-display font-bold text-[19px]">Choose your child&rsquo;s class</h3>
      <p className="text-ink2 text-[14px] leading-relaxed mt-2">
        When your child joins, the Nexvar learning team can see their
        name, grade and academy progress — never billing information —
        and you can leave the class at any time from your dashboard.
      </p>
      {error ? (
        <p className="mt-3 text-[13.5px] font-semibold text-maple-deep">{error}</p>
      ) : null}
      <ul className="mt-4 divide-y divide-line">
        {GUIDED_CLASSES.map((g) => {
          const candidates = profiles.filter((p) => p.grade === g.grade);
          const list = candidates.length > 0 ? candidates : profiles;
          const selected =
            studentByGrade[g.grade] ?? list.find((p) => p.id === data.activeId)?.id ?? list[0]?.id;
          return (
            <li key={g.grade} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold text-[14.5px]">{g.name}</div>
                <div className="text-ink3 text-[12.5px] font-semibold">Class code {g.code}</div>
              </div>
              {joined[g.grade] ? (
                <span className="bg-mgreen-soft text-mgreen font-bold text-[13px] px-3.5 py-1.5 rounded-full">
                  ✓ Joined — see “From your teacher” on your dashboard
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {list.length > 1 ? (
                    <select
                      value={selected}
                      onChange={(e) =>
                        setStudentByGrade((s) => ({ ...s, [g.grade]: e.target.value }))
                      }
                      className="text-[13.5px] font-semibold text-ink bg-cream border border-line rounded-[10px] px-2.5 py-2"
                    >
                      {list.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.displayName ?? "Student"} · Grade {p.grade}
                        </option>
                      ))}
                    </select>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => join(g.grade, g.code)}
                    disabled={busy === g.grade || !selected}
                    className="bg-maple text-white font-bold text-[13.5px] px-4 py-2 rounded-[11px] disabled:opacity-50"
                  >
                    {busy === g.grade ? "Joining…" : "Join class"}
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

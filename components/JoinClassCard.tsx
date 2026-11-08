"use client";
import { useCallback, useEffect, useState } from "react";

interface Profile {
  id: string;
  name: string | null;
  grade: number;
}
interface Joined {
  classId: string;
  className: string;
  teacherName: string;
  studentId: string;
  studentName: string | null;
}

/**
 * Parent-side class joining (teacher version, week 1). Renders nothing
 * for guests. The disclosure is part of the flow: the parent sees
 * exactly what the teacher will see BEFORE joining, and can leave at
 * any time (leaving deletes the enrollment, which is the teacher's
 * only access path).
 */
export default function JoinClassCard() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [joined, setJoined] = useState<Joined[]>([]);
  const [code, setCode] = useState("");
  const [studentId, setStudentId] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [pRes, cRes] = await Promise.all([
        fetch("/api/profiles"),
        fetch("/api/classes"),
      ]);
      const p = (await pRes.json()) as {
        signedIn?: boolean;
        profiles?: Profile[];
      };
      const c = (await cRes.json()) as { joined?: Joined[] };
      setSignedIn(Boolean(p.signedIn));
      const list = p.profiles ?? [];
      setProfiles(list);
      setJoined(c.joined ?? []);
      if (list.length > 0) {
        setStudentId((prev) => prev || list[0].id);
      }
    } catch {
      setSignedIn(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function join() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/classes/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, studentId }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        reason?: string;
        className?: string;
        teacherName?: string;
        alreadyJoined?: boolean;
      };
      if (json.ok) {
        setMessage(
          json.alreadyJoined
            ? "That profile is already in this class."
            : `Joined ${json.className} — ${json.teacherName} can now see this child's academy progress.`
        );
        setCode("");
        await load();
      } else {
        setMessage(
          json.reason === "class_not_found"
            ? "We could not find a class with that code — check it and try again."
            : "Joining did not work — please try again."
        );
      }
    } catch {
      setMessage("Joining did not work — please try again.");
    }
    setBusy(false);
  }

  async function leave(j: Joined) {
    setBusy(true);
    setMessage(null);
    try {
      await fetch("/api/classes/leave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ classId: j.classId, studentId: j.studentId }),
      });
      await load();
    } catch {
      /* the list reload below still reflects reality */
      await load();
    }
    setBusy(false);
  }

  if (signedIn !== true) return null;

  return (
    <section className="bg-white border border-line rounded-[20px] p-6 mt-6">
      <h3 className="font-display font-bold text-[19px]">Join a class</h3>
      <p className="text-ink2 text-[14px] mt-1.5 max-w-[640px]">
        Has your child&rsquo;s teacher given you a class code? Enter it
        here. The teacher will see <strong>this child&rsquo;s name, grade,
        and their Nexvar Math Academy progress</strong> — nothing else,
        and never your billing. You can leave the class at any time, and
        leaving ends the teacher&rsquo;s access right away.
      </p>
      <div className="flex flex-wrap gap-3 mt-4">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="CLASS CODE"
          maxLength={8}
          className="w-[170px] text-[15px] font-bold tracking-[0.14em] text-ink bg-cream border border-line rounded-[10px] px-3.5 py-2.5 uppercase"
        />
        {profiles.length > 1 ? (
          <select
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="text-[15px] font-semibold text-ink bg-cream border border-line rounded-[10px] px-3 py-2.5"
          >
            {profiles.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name ?? "Student"} · Grade {p.grade}
              </option>
            ))}
          </select>
        ) : null}
        <button
          type="button"
          onClick={join}
          disabled={busy || code.trim().length < 4 || !studentId}
          className="bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] disabled:opacity-50"
        >
          {busy ? "Joining…" : "Join class"}
        </button>
      </div>
      {message ? (
        <p className="mt-3 text-[13.5px] font-semibold text-ink2">{message}</p>
      ) : null}
      {joined.length > 0 ? (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {joined.map((j) => (
            <li
              key={j.classId + j.studentId}
              className="py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <span className="font-semibold text-[14.5px]">
                {j.studentName ?? "Student"} · {j.className} ({j.teacherName})
              </span>
              <button
                type="button"
                onClick={() => leave(j)}
                disabled={busy}
                className="font-bold text-[13.5px] text-maple-deep border border-maple/40 px-3.5 py-1.5 rounded-[10px] disabled:opacity-50"
              >
                Leave class
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

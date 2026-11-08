"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { guidedClassForGrade } from "@/lib/guided";

interface ClassesResponse {
  ok?: boolean;
  signedIn?: boolean;
  joined?: { classId: string; className: string; studentId: string }[];
}
interface ProfilesResponse {
  signedIn?: boolean;
  profiles?: { id: string; displayName: string | null; grade: number }[];
  activeId?: string | null;
}

const DISMISS_KEY = "nma_guided_dismissed";

/**
 * The one-time learning-path choice on the dashboard (Nov 2026):
 * "How would you like to learn?" — explore on our own (dismisses the
 * card) or join the free Guided Class for the active profile's grade
 * (one tap through the ordinary class-join API). Hidden for guests,
 * once dismissed, and when the active profile is already in its
 * Guided Class.
 */
export default function GuidedClassCard() {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);
  const [grade, setGrade] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        if (window.localStorage.getItem(DISMISS_KEY)) return;
        const [pRes, cRes] = await Promise.all([
          fetch("/api/profiles").then((r) => r.json()),
          fetch("/api/classes").then((r) => r.json()),
        ]);
        if (!live) return;
        const profiles = (pRes as ProfilesResponse) ?? {};
        const classes = (cRes as ClassesResponse) ?? {};
        if (!profiles.signedIn) return;
        const active =
          profiles.profiles?.find((p) => p.id === profiles.activeId) ??
          profiles.profiles?.[0];
        if (!active) return;
        const guided = guidedClassForGrade(active.grade);
        if (!guided) return;
        const already = (classes.joined ?? []).some(
          (j) => j.studentId === active.id && j.className === guided.name
        );
        if (already) return;
        setGrade(active.grade);
        setShow(true);
      } catch {
        /* the card is an invitation, never a blocker */
      } finally {
        if (live) setReady(true);
      }
    })();
    return () => {
      live = false;
    };
  }, []);

  async function join() {
    if (grade === null) return;
    const guided = guidedClassForGrade(grade);
    if (!guided) return;
    setBusy(true);
    try {
      const pRes = (await fetch("/api/profiles").then((r) => r.json())) as ProfilesResponse;
      const active =
        pRes.profiles?.find((p) => p.id === pRes.activeId) ?? pRes.profiles?.[0];
      if (!active) return;
      const res = await fetch("/api/classes/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: guided.code, studentId: active.id }),
      });
      const json = (await res.json()) as { ok?: boolean };
      if (json.ok) setJoined(true);
    } catch {
      /* leave the card as-is on failure */
    }
    setBusy(false);
  }

  function dismiss() {
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* private mode — the card simply returns next visit */
    }
    setShow(false);
  }

  if (!ready || !show || grade === null) return null;
  const guided = guidedClassForGrade(grade);
  if (!guided) return null;

  return (
    <section className="bg-white border-2 border-maple/50 rounded-[20px] p-6 mt-6">
      <h3 className="font-display font-bold text-[19px]">How would you like to learn?</h3>
      {joined ? (
        <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
          You&rsquo;re in — welcome to <strong>{guided.name}</strong>. This
          week&rsquo;s work will appear under “From your teacher” on this
          dashboard. Your full self-paced access stays on, too.
        </p>
      ) : (
        <>
          <p className="text-ink2 text-[14.5px] leading-relaxed mt-2">
            Explore the academy at your own pace — or join the free{" "}
            <strong>Guided Class</strong> for Grade {grade}: a weekly plan
            set and monitored by our learning team, led by Maple. It&rsquo;s
            included with your account, and you can leave anytime.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <button
              type="button"
              onClick={join}
              disabled={busy}
              className="bg-maple text-white font-bold px-5 py-2.5 rounded-[12px] disabled:opacity-50"
            >
              {busy ? "Joining…" : `Join ${guided.name}`}
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="font-bold px-5 py-2.5 rounded-[12px] border border-line text-ink2"
            >
              We&rsquo;ll explore on our own
            </button>
            <Link
              href="/guided"
              className="font-bold px-2 py-2.5 text-maple-deep hover:underline text-[14.5px]"
            >
              Compare the two paths →
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useProfiles, profileDisplayName } from "@/lib/useProfiles";
import { useInAppShell } from "@/lib/useInAppShell";
import { bcOpenForGrade, isProvince, mbOpenForGrade, onOpenForGrade, skOpenForGrade, usOpenForGrade, type Province } from "@/lib/provinces";

/**
 * Dashboard child-profile switcher (plan §5). A profile is a child; the
 * account's plan decides how many may record (Student 1, Family up to 4).
 * Switching repoints the device cookie via POST /api/profiles/switch and
 * reloads so every stat on the page follows the newly active child.
 * Profiles beyond the allowance stay listed with their progress — they
 * are paused, never deleted.
 *
 * Renders nothing for guests and while the API is unreachable: profiles
 * are an account feature, and the dashboard must never block on it.
 */
export default function ProfileSwitcher() {
  const { settled, data } = useProfiles();
  const inShell = useInAppShell();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [grade, setGrade] = useState(6);
  const [province, setProvince] = useState<Province>("Alberta");
  const [changingProvince, setChangingProvince] = useState(false);

  if (!settled || !data || !data.signedIn) return null;

  const { profiles, activeId, creationCap, plan } = data;
  const canAdd = creationCap !== null && profiles.length < creationCap;
  const atCap = creationCap !== null && profiles.length >= creationCap;
  const anyLocked = profiles.some((p) => p.locked);
  const activeProfile = profiles.find((p) => p.id === activeId) ?? null;

  async function changeProvince(next: string) {
    if (!activeProfile || changingProvince) return;
    if (!isProvince(next)) return;
    if (next === activeProfile.province) return;
    setChangingProvince(true);
    setError(null);
    try {
      const r = await fetch("/api/profiles", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: activeProfile.id, province: next }),
      });
      const json = await r.json();
      if (json && json.ok === true) {
        window.location.reload();
        return;
      }
      setError(
        json?.reason === "province_coming_soon"
          ? next === "United States"
            ? "The United States is coming soon for this grade band — it opens once its lessons pass the same checks as the Canadian catalogues."
            : next === "Saskatchewan"
              ? "Saskatchewan is coming soon for this grade band — it opens once its lessons pass the same checks as Alberta's."
              : next === "Ontario"
                ? "Ontario is coming soon for this grade band — it opens once its lessons pass the same checks as Alberta's."
                : next === "Manitoba"
                  ? "Manitoba is coming soon for this grade band — it opens once its lessons pass the same checks as Alberta's."
                  : "British Columbia is coming soon for this grade band — it opens once its lessons pass the same checks as Alberta's."
          : "That province change could not be saved. Please try again."
      );
    } catch {
      setError("That province change could not be saved. Please try again.");
    }
    setChangingProvince(false);
  }

  async function switchTo(id: string) {
    if (id === activeId || busyId) return;
    setBusyId(id);
    setError(null);
    try {
      const r = await fetch("/api/profiles/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: id }),
      });
      const json = await r.json();
      if (json && json.ok === true) {
        window.location.reload();
        return;
      }
      setError("That profile could not be opened. Please try again.");
    } catch {
      setError("That profile could not be opened. Please try again.");
    }
    setBusyId(null);
  }

  async function addChild(e: FormEvent) {
    e.preventDefault();
    if (adding) return;
    setAdding(true);
    setError(null);
    try {
      const r = await fetch("/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          grade,
          // A gated region is only sent when its band is open for the
          // chosen grade; the API enforces the same gate server-side.
          province:
            province === "BC" && bcOpenForGrade(grade)
              ? "BC"
              : province === "United States" && usOpenForGrade(grade)
                ? "United States"
                : province === "Saskatchewan" && skOpenForGrade(grade)
                  ? "Saskatchewan"
                  : province === "Ontario" && onOpenForGrade(grade)
                    ? "Ontario"
                    : province === "Manitoba" && mbOpenForGrade(grade)
                      ? "Manitoba"
                      : "Alberta",
        }),
      });
      const json = await r.json();
      if (json && json.ok === true) {
        // The new profile is active (the API repointed the cookie).
        window.location.reload();
        return;
      }
      setError(
        json?.reason === "profile_limit"
          ? "Your plan's profile limit has been reached."
          : "That profile could not be added. Please check the name and grade."
      );
    } catch {
      setError("That profile could not be added. Please try again.");
    }
    setAdding(false);
  }

  return (
    <section id="profile-switcher" className="bg-white border border-line rounded-[20px] p-6 mb-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display font-bold text-[19px]">Who&apos;s learning?</h3>
        <span className="text-[12.5px] font-semibold text-ink3">
          {profiles.length} of {creationCap ?? profiles.length}{" "}
          {creationCap === 1 ? "profile" : "profiles"} on your plan
        </span>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-4">
        {profiles.map((p) => {
          const display = profileDisplayName(p);
          const isActive = p.id === activeId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => switchTo(p.id)}
              disabled={isActive || busyId !== null}
              className={`text-left border rounded-[16px] p-4 transition ${
                isActive
                  ? "border-maple bg-maple-soft/50 cursor-default"
                  : "border-line hover:border-maple/50 hover:bg-cream"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-maple text-white font-display font-bold flex items-center justify-center shrink-0">
                  {display.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-[15px] leading-tight truncate">{display}</div>
                  <div className="text-[12.5px] text-ink2 font-semibold">
                    Grade {p.grade} · {p.province} · {p.xp} XP
                  </div>
                </div>
              </div>
              <div className="mt-3">
                {isActive ? (
                  <>
                    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-maple">
                      ● Learning now
                    </span>
                    {p.locked && (
                      <span className="block mt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink3">
                        🔒 Paused on your plan
                      </span>
                    )}
                  </>
                ) : p.locked ? (
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink3">
                    🔒 Paused on your plan
                  </span>
                ) : (
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-mblue">
                    {busyId === p.id ? "Switching…" : "Tap to switch"}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {activeProfile && (
        <div className="flex flex-wrap items-center gap-3 mt-5 pt-5 border-t border-line">
          <label className="flex items-center gap-2.5">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink3">
              Province for {profileDisplayName(activeProfile)}
            </span>
            <select
              value={activeProfile.province}
              onChange={(e) => changeProvince(e.target.value)}
              disabled={changingProvince}
              className="border border-line rounded-[11px] px-3.5 py-2.5 text-[14.5px] font-semibold bg-cream/60 focus:outline-none focus:border-maple"
            >
              <option value="Alberta">Alberta</option>
              <option value="BC" disabled={!bcOpenForGrade(activeProfile.grade)}>
                {bcOpenForGrade(activeProfile.grade)
                  ? "British Columbia"
                  : "British Columbia — coming soon"}
              </option>
              <option value="United States" disabled={!usOpenForGrade(activeProfile.grade)}>
                {usOpenForGrade(activeProfile.grade)
                  ? "United States"
                  : "United States — coming soon"}
              </option>
              <option value="Saskatchewan" disabled={!skOpenForGrade(activeProfile.grade)}>
                {skOpenForGrade(activeProfile.grade)
                  ? "Saskatchewan"
                  : "Saskatchewan — coming soon"}
              </option>
              <option value="Ontario" disabled={!onOpenForGrade(activeProfile.grade)}>
                {onOpenForGrade(activeProfile.grade)
                  ? "Ontario"
                  : "Ontario — coming soon"}
              </option>
              <option value="Manitoba" disabled={!mbOpenForGrade(activeProfile.grade)}>
                {mbOpenForGrade(activeProfile.grade)
                  ? "Manitoba"
                  : "Manitoba — coming soon"}
              </option>
            </select>
          </label>
          <span className="text-[13px] text-ink2 font-medium">
            Province changes the catalogue order only — progress and XP carry over.
          </span>
          {activeProfile.province === "BC" && (
            <Link href="/bc" className="font-bold text-maple text-[14px]">
              Open the BC catalogue →
            </Link>
          )}
          {activeProfile.province === "United States" && (
            <Link href="/us" className="font-bold text-maple text-[14px]">
              Open the US catalogue →
            </Link>
          )}
          {activeProfile.province === "Saskatchewan" && (
            <Link href="/sk" className="font-bold text-maple text-[14px]">
              Open the SK catalogue →
            </Link>
          )}
          {activeProfile.province === "Ontario" && (
            <Link href="/on" className="font-bold text-maple text-[14px]">
              Open the ON catalogue →
            </Link>
          )}
          {activeProfile.province === "Manitoba" && (
            <Link href="/mb" className="font-bold text-maple text-[14px]">
              Open the MB catalogue →
            </Link>
          )}
        </div>
      )}

      {anyLocked && (
        <p className="text-[13px] text-ink2 mt-3">
          Paused profiles keep all their progress — it stays saved and readable, and
          recording resumes if your plan grows.
        </p>
      )}
      {error && <p className="text-[13.5px] font-semibold text-maple mt-3">{error}</p>}

      {canAdd && (
        <form onSubmit={addChild} className="flex flex-wrap items-end gap-3 mt-5 pt-5 border-t border-line">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink3">
              Child&apos;s name
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={40}
              placeholder="e.g. Inaya"
              className="border border-line rounded-[11px] px-3.5 py-2.5 text-[14.5px] font-semibold bg-cream/60 focus:outline-none focus:border-maple"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink3">
              Grade
            </span>
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="border border-line rounded-[11px] px-3.5 py-2.5 text-[14.5px] font-semibold bg-cream/60 focus:outline-none focus:border-maple"
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((g) => (
                <option key={g} value={g}>
                  Grade {g}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-ink3">
              Province
            </span>
            <select
              value={
                (province === "BC" && !bcOpenForGrade(grade)) ||
                (province === "United States" && !usOpenForGrade(grade)) ||
                (province === "Saskatchewan" && !skOpenForGrade(grade)) ||
                (province === "Ontario" && !onOpenForGrade(grade)) ||
                (province === "Manitoba" && !mbOpenForGrade(grade))
                  ? "Alberta"
                  : province
              }
              onChange={(e) => setProvince(isProvince(e.target.value) ? e.target.value : "Alberta")}
              className="border border-line rounded-[11px] px-3.5 py-2.5 text-[14.5px] font-semibold bg-cream/60 focus:outline-none focus:border-maple"
            >
              <option value="Alberta">Alberta</option>
              <option value="BC" disabled={!bcOpenForGrade(grade)}>
                {bcOpenForGrade(grade)
                  ? "British Columbia"
                  : "British Columbia — coming soon"}
              </option>
              <option value="United States" disabled={!usOpenForGrade(grade)}>
                {usOpenForGrade(grade)
                  ? "United States"
                  : "United States — coming soon"}
              </option>
              <option value="Saskatchewan" disabled={!skOpenForGrade(grade)}>
                {skOpenForGrade(grade)
                  ? "Saskatchewan"
                  : "Saskatchewan — coming soon"}
              </option>
              <option value="Ontario" disabled={!onOpenForGrade(grade)}>
                {onOpenForGrade(grade)
                  ? "Ontario"
                  : "Ontario — coming soon"}
              </option>
              <option value="Manitoba" disabled={!mbOpenForGrade(grade)}>
                {mbOpenForGrade(grade)
                  ? "Manitoba"
                  : "Manitoba — coming soon"}
              </option>
            </select>
          </label>
          <button
            type="submit"
            disabled={adding || !name.trim()}
            className="bg-maple text-white font-bold px-5 py-2.5 rounded-[11px] text-[14px] disabled:opacity-50"
          >
            {adding ? "Adding…" : "Add a child"}
          </button>
        </form>
      )}

      {atCap && plan === "student" && (
        <div className="flex flex-wrap items-center gap-3 justify-between mt-5 pt-5 border-t border-line">
          <p className="text-[14px] font-semibold">
            Your Student plan covers 1 child profile.
            <span className="text-ink2 font-medium">
              {" "}
              The Family plan covers up to 4 children for $34/mo.
            </span>
          </p>
          {inShell ? null : (
            <Link href="/#pricing" className="font-bold text-maple text-[14px]">
              Upgrade to Family →
            </Link>
          )}
        </div>
      )}
      {atCap && plan === "family" && (
        <p className="text-[13.5px] text-ink2 font-medium mt-5 pt-5 border-t border-line">
          Your Family plan is at its 4-profile maximum.
        </p>
      )}
    </section>
  );
}

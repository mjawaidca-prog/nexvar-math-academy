"use client";
import { useState } from "react";

/**
 * Self-serve account deletion (App Store Guideline 5.1.1(v)). Shown on
 * the dashboard for every signed-in account — including inside the
 * native app shell, where deletion must remain available even though
 * billing controls are hidden there.
 *
 * Flow: button → warning panel (what is deleted, subscription note)
 * → type DELETE → POST /api/account/delete → sign out → home.
 */
export default function DeleteAccountButton() {
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function deleteAccount() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/account/delete", { method: "POST" });
      const json = (await res.json()) as { ok?: boolean; reason?: string };
      if (json.ok) {
        // The Clerk identity is gone, so the session is invalid: a full
        // reload lands on the home page signed out. (No useClerk here —
        // this component also renders in build-time prerender passes
        // where no ClerkProvider is mounted.)
        window.location.assign("/");
        return;
      }
      setError(
        json.reason === "billing_cancel_failed"
          ? "We could not cancel your subscription automatically. Please cancel it from “Manage subscription” first, then delete the account."
          : "Deletion did not complete. Please try again, or email hello@nexvarlab.com and we will delete the account for you."
      );
      setBusy(false);
    } catch {
      setError(
        "Deletion did not complete. Please try again, or email hello@nexvarlab.com and we will delete the account for you."
      );
      setBusy(false);
    }
  }

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="font-bold text-[14.5px] text-maple-deep border border-maple/40 px-5 py-2.5 rounded-[12px] hover:bg-maple-soft transition-colors"
      >
        Delete account
      </button>
    );
  }

  return (
    <div className="border border-maple/40 bg-maple-soft/50 rounded-[16px] p-5 max-w-[560px]">
      <h4 className="font-display font-bold text-[16.5px] text-ink">
        Permanently delete this account?
      </h4>
      <p className="text-ink2 text-[14px] leading-relaxed mt-2">
        This removes your sign-in, <strong>all child profiles</strong>, and{" "}
        <strong>all learning progress</strong> — for every child on the
        account. It cannot be undone. If you have an active subscription,
        it will be cancelled immediately as part of the deletion, and no
        further charges will be made.
      </p>
      <label className="block mt-4 text-[13px] font-bold text-ink3 uppercase tracking-wide">
        Type DELETE to confirm
        <input
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          autoComplete="off"
          className="mt-1.5 block w-full max-w-[260px] normal-case tracking-normal text-[15px] font-semibold text-ink bg-white border border-line rounded-[10px] px-3.5 py-2.5"
          placeholder="DELETE"
        />
      </label>
      {error ? (
        <p className="mt-3 text-[13.5px] font-semibold text-maple-deep">{error}</p>
      ) : null}
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          type="button"
          onClick={deleteAccount}
          disabled={busy || typed.trim() !== "DELETE"}
          className="bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[12px] disabled:opacity-45"
        >
          {busy ? "Deleting…" : "Yes, delete my account"}
        </button>
        <button
          type="button"
          onClick={() => {
            setConfirming(false);
            setTyped("");
            setError(null);
          }}
          disabled={busy}
          className="font-bold px-5 py-2.5 rounded-[12px] border border-line bg-white"
        >
          Keep my account
        </button>
      </div>
    </div>
  );
}

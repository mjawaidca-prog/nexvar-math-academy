"use client";
import { useState } from "react";
import { useInAppShell } from "@/lib/useInAppShell";

/**
 * Opens the hosted Stripe Customer Portal for a subscribed account —
 * update card, download invoices, or cancel (effective at period end).
 */
export default function ManageBillingButton({
  className,
}: {
  className?: string;
}) {
  const inShell = useInAppShell();
  const [busy, setBusy] = useState(false);

  // Billing is managed on the web; the store shell shows no billing path.
  if (inShell) return null;
  const [error, setError] = useState(false);

  async function open() {
    setBusy(true);
    setError(false);
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const json = (await res.json()) as { ok?: boolean; url?: string };
      if (json.ok && json.url) {
        window.location.href = json.url;
        return;
      }
      setError(true);
      setBusy(false);
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <span className="inline-block">
      <button type="button" onClick={open} disabled={busy} className={className}>
        {busy ? "Opening billing…" : "Manage subscription"}
      </button>
      {error ? (
        <span className="block mt-2 text-[13px] font-semibold">
          Billing could not open — please try again in a moment.
        </span>
      ) : null}
    </span>
  );
}

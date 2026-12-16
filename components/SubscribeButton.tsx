"use client";
import Link from "next/link";
import { useState } from "react";
import { useAccess } from "@/lib/useAccess";
import { useInAppShell } from "@/lib/useInAppShell";
import type { BillingPeriod, PlanKey } from "@/lib/stripe";

/**
 * The pricing call-to-action, aware of the visitor's access state:
 * - guests start with the free month (sign-up, no card) — the trial is
 *   ours, so Stripe only appears once an account exists;
 * - trialing and expired accounts go straight to hosted Checkout
 *   (mid-trial subscribers keep their remaining free days — the
 *   checkout route sets the subscription's trial end);
 * - subscribed accounts go to their dashboard instead.
 * While the access state is unknown it renders the guest link, which is
 * the right default for the home page.
 */
export default function SubscribeButton({
  plan,
  period = "monthly",
  className,
}: {
  plan: PlanKey;
  period?: BillingPeriod;
  className?: string;
}) {
  const { settled, access } = useAccess();
  const inShell = useInAppShell();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const state = settled && access ? access.state : "guest";

  // Inside the store shell there is no purchase path at all (sign-in only):
  // trialing/expired accounts see no subscribe button here.
  if (inShell && (state === "trialing" || state === "expired")) return null;

  if (state === "active") {
    return (
      <Link href="/dashboard" className={className}>
        Go to your dashboard
      </Link>
    );
  }
  if (state === "guest") {
    return (
      <Link href="/sign-in" className={className}>
        Start free month
      </Link>
    );
  }

  const label =
    state === "trialing" ? "Subscribe now" : "Subscribe to continue";

  async function subscribe() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, period }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        message?: string;
      };
      if (json.ok && json.url) {
        window.location.href = json.url;
        return;
      }
      // The checkout route sends parent-readable copy for refusals it
      // can explain (e.g. subscription managed through the App Store);
      // anything else gets the generic retry line.
      setError(
        json.message ?? "Checkout could not open — please try again in a moment."
      );
      setBusy(false);
    } catch {
      setError("Checkout could not open — please try again in a moment.");
      setBusy(false);
    }
  }

  return (
    <span className="inline-block">
      <button
        type="button"
        onClick={subscribe}
        disabled={busy}
        className={className}
      >
        {busy ? "Opening checkout…" : label}
      </button>
      {error ? (
        <span className="block mt-2 text-[13px] font-semibold text-maple-deep">
          {error}
        </span>
      ) : null}
    </span>
  );
}

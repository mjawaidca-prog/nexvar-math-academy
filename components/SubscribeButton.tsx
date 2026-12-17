"use client";
import Link from "next/link";
import { useState } from "react";
import { useAccess } from "@/lib/useAccess";
import { useInAppShell } from "@/lib/useInAppShell";
import {
  manageSubscriptionMessage,
  openPaywallMessage,
  postIapBridgeMessage,
} from "@/lib/iapBridge";
import type { BillingPeriod, PlanKey } from "@/lib/stripe";

/**
 * The pricing call-to-action, aware of the visitor's access state:
 * - guests start with the free month (sign-up, no card) — the trial is
 *   ours, so Stripe only appears once an account exists;
 * - trialing and expired accounts go straight to hosted Checkout
 *   (mid-trial subscribers keep their remaining free days — the
 *   checkout route sets the subscription's trial end);
 * - inside the iOS store shell, trialing/expired accounts instead open
 *   the native in-app-purchase paywall through the WebView bridge
 *   (lib/iapBridge.ts), but only when the access block's iap.offer is
 *   "show" — Stripe-active/comped accounts are never offered IAP
 *   (double-billing guard), and Apple-managed accounts get a Manage
 *   subscription button rather than a buy-again paywall;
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

  // Inside the iOS store shell, purchases happen through the native
  // in-app-purchase paywall, never Stripe Checkout. Trialing/expired
  // accounts get a Subscribe button that asks the shell to open that
  // paywall — but only when the server-side access block allows the
  // offer (iap.offer === "show"); "hide" (Stripe-active/comped) renders
  // no purchase button at all, and "manage" (Apple-managed) renders a
  // Manage subscription button instead.
  if (inShell && (state === "trialing" || state === "expired")) {
    const offer = access?.iap.offer;
    if (offer === "manage") {
      return (
        <span className="inline-block">
          <button
            type="button"
            onClick={() => {
              if (!postIapBridgeMessage(manageSubscriptionMessage())) {
                setError(
                  "Subscription settings could not open — please try again in a moment."
                );
              }
            }}
            className={className}
          >
            Manage subscription
          </button>
          {error ? (
            <span className="block mt-2 text-[13px] font-semibold text-maple-deep">
              {error}
            </span>
          ) : null}
        </span>
      );
    }
    if (offer !== "show") return null;
    const shellLabel =
      state === "trialing" ? "Subscribe now" : "Subscribe to continue";
    return (
      <span className="inline-block">
        <button
          type="button"
          onClick={() => {
            const sent = postIapBridgeMessage(
              openPaywallMessage(
                access?.userId ?? null,
                state === "trialing" ? "trial" : "expired"
              )
            );
            if (!sent) {
              setError(
                "Subscription could not open — please try again in a moment."
              );
            }
          }}
          className={className}
        >
          {shellLabel}
        </button>
        {error ? (
          <span className="block mt-2 text-[13px] font-semibold text-maple-deep">
            {error}
          </span>
        ) : null}
      </span>
    );
  }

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

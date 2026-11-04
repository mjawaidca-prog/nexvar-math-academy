// Stripe server client (payment layer for the trial model — see
// lib/access.ts). The app owns trials and the access gate; Stripe only
// collects payment. Card data never touches our servers: subscribing goes
// through hosted Checkout and plan management through the hosted Customer
// Portal. The webhook (app/api/stripe/webhook) writes the subscription
// fields on the user row that the access logic already reads.
//
// Returns null when Stripe is not configured, so the app keeps working
// (with manual activation as the bridge) until the keys are set.

import Stripe from "stripe";

let cached: Stripe | null = null;

export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  if (!cached) cached = new Stripe(key);
  return cached;
}

export type PlanKey = "student" | "family";

/** The configured Stripe price id for a plan, or null when unset. */
export function priceIdFor(plan: PlanKey): string | null {
  const id =
    plan === "student"
      ? process.env.STRIPE_PRICE_STUDENT
      : process.env.STRIPE_PRICE_FAMILY;
  return id && id.trim() ? id.trim() : null;
}

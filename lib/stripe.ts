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

export type BillingPeriod = "monthly" | "annual";

/** The configured Stripe price id for a plan + period, or null when unset. */
export function priceIdFor(
  plan: PlanKey,
  period: BillingPeriod = "monthly",
): string | null {
  const id =
    period === "annual"
      ? plan === "student"
        ? process.env.STRIPE_PRICE_STUDENT_ANNUAL
        : process.env.STRIPE_PRICE_FAMILY_ANNUAL
      : plan === "student"
        ? process.env.STRIPE_PRICE_STUDENT
        : process.env.STRIPE_PRICE_FAMILY;
  return id && id.trim() ? id.trim() : null;
}

/**
 * Reverse lookup: which plan a Stripe price id belongs to, across BOTH
 * billing periods (monthly and annual prices map to the same plan).
 * Returns null for any other price — including prices of other products
 * on the shared Stripe account — so callers can leave the stored plan
 * untouched when a subscription is not one of ours.
 */
export function planForPriceId(
  priceId: string | null | undefined,
): PlanKey | null {
  if (!priceId) return null;
  if (
    priceId === priceIdFor("student") ||
    priceId === priceIdFor("student", "annual")
  ) {
    return "student";
  }
  if (
    priceId === priceIdFor("family") ||
    priceId === priceIdFor("family", "annual")
  ) {
    return "family";
  }
  return null;
}

/** The plan a subscription bought, from its first item's price. */
export function planForSubscription(sub: Stripe.Subscription): PlanKey | null {
  return planForPriceId(sub.items?.data?.[0]?.price?.id);
}

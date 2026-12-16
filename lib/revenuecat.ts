// RevenueCat in-app-purchase entitlement mapping (iOS IAP, 2026-12-16).
//
// Apple rejected the login-only shell under Guideline 3.1.1, so the iOS
// app sells the same Student/Family plans through StoreKit, with
// RevenueCat verifying receipts and sending webhooks to
// app/api/iap/revenuecat. This module is the PURE half of that webhook:
// product-id → plan mapping and event → user-row update decisions, with
// no database, network, or env access, so tests/revenuecat.test.ts can
// pin every lifecycle transition. The route owns auth, user lookup, and
// the actual Prisma write.
//
// Identity contract with the shell: RevenueCat's app_user_id IS the
// Academy users.id (the shell logs in to RevenueCat with it over the web
// bridge). No anonymous RevenueCat purchases — an unbound purchase could
// not be attached to an account here.
//
// Entitlement stays in the fields lib/access.ts already reads
// (subscriptionStatus / plan / currentPeriodEnd); Apple events also stamp
// entitlementSource = "apple" so the double-billing guards can tell an
// App Store subscription from a Stripe one. Nothing here ever touches a
// comped account, and a Stripe-active account is never overwritten by an
// Apple event either (the paywall hides IAP for them; if an event still
// arrives — e.g. bought on a second account — support sorts it out
// rather than the webhook silently double-billing state).

import { timingSafeEqual } from "node:crypto";
import type { Plan } from "./access";

/** The four App Store Connect subscription product ids. */
export const APPLE_PRODUCT_IDS = {
  studentMonthly: "com.nexvarlab.mathacademy.student.monthly",
  studentAnnual: "com.nexvarlab.mathacademy.student.annual",
  familyMonthly: "com.nexvarlab.mathacademy.family.monthly",
  familyAnnual: "com.nexvarlab.mathacademy.family.annual",
} as const;

/** Which plan an Apple product id confers, or null for anything else
 *  (another app's product on a shared RevenueCat project must not invent
 *  a plan here — mirrors planForPriceId in lib/stripe.ts). */
export function planForAppleProductId(
  productId: string | null | undefined
): Plan | null {
  switch (productId) {
    case APPLE_PRODUCT_IDS.studentMonthly:
    case APPLE_PRODUCT_IDS.studentAnnual:
      return "student";
    case APPLE_PRODUCT_IDS.familyMonthly:
    case APPLE_PRODUCT_IDS.familyAnnual:
      return "family";
    default:
      return null;
  }
}

/**
 * The subset of a RevenueCat webhook event we act on. Field names are
 * RevenueCat's (docs: integrations/webhooks/event-types-and-fields).
 * Everything is optional/unknown-tolerant: RevenueCat adds fields over
 * time and a parser that breaks on novelty would drop entitlement.
 */
export interface RevenueCatEvent {
  /** Unique event id — retries reuse it. */
  id?: string;
  type?: string;
  app_user_id?: string;
  original_app_user_id?: string;
  aliases?: string[];
  product_id?: string;
  /** PRODUCT_CHANGE only: the product switched TO (product_id is FROM). */
  new_product_id?: string;
  expiration_at_ms?: number | null;
  grace_period_expiration_at_ms?: number | null;
  purchased_at_ms?: number | null;
  event_timestamp_ms?: number | null;
  original_transaction_id?: string;
  transaction_id?: string;
  store?: string;
  environment?: string;
  period_type?: string;
  /** CANCELLATION only: UNSUBSCRIBE | BILLING_ERROR |
   *  DEVELOPER_INITIATED | PRICE_INCREASE | CUSTOMER_SUPPORT (a refund)
   *  | UNKNOWN. */
  cancel_reason?: string;
  expiration_reason?: string;
}

/** The user-row fields an Apple event may write. Undefined = leave as-is. */
export interface EntitlementUpdate {
  subscriptionStatus?: "active" | "expired";
  plan?: Plan | null;
  currentPeriodEnd?: Date | null;
  entitlementSource?: "apple";
  appleOriginalTransactionId?: string;
  revenuecatAppUserId?: string;
  /** Set on BILLING_ISSUE, cleared when payment recovers or access ends. */
  iapBillingIssueAt?: Date | null;
}

export type RevenueCatDecision =
  | { action: "apply"; update: EntitlementUpdate; note: string }
  | { action: "ignore"; note: string };

/** The slice of the current user row the decision needs. */
export interface EntitlementSnapshot {
  subscriptionStatus: string;
  plan: string | null;
  entitlementSource: string | null;
  currentPeriodEnd: Date | null;
  stripeSubscriptionId: string | null;
}

function dateFromMs(ms: number | null | undefined): Date | null {
  return typeof ms === "number" && Number.isFinite(ms) && ms > 0
    ? new Date(ms)
    : null;
}

/**
 * True when this event describes a period that has already been
 * superseded on the user row (a retried EXPIRATION/REFUND arriving after
 * the parent resubscribed). Revoking then would kill paid access, so
 * stale revocations are ignored. A one-minute tolerance absorbs clock
 * and rounding differences between events for the same period.
 */
function isStaleRevocation(
  event: RevenueCatEvent,
  user: EntitlementSnapshot
): boolean {
  const eventEnd = dateFromMs(event.expiration_at_ms);
  if (!eventEnd || !user.currentPeriodEnd) return false;
  if (user.subscriptionStatus !== "active") return false;
  return user.currentPeriodEnd.getTime() > eventEnd.getTime() + 60_000;
}

/**
 * Decide what one RevenueCat event does to one user row.
 *
 * Lifecycle semantics (RevenueCat + App Store):
 * - INITIAL_PURCHASE / RENEWAL / UNCANCELLATION / REFUND_REVERSED:
 *   access is (back) on until expiration_at_ms.
 * - CANCELLATION: auto-renew was turned OFF. Access continues to the
 *   period end — never expire here. The one exception is a refund,
 *   which RevenueCat reports as CANCELLATION with
 *   cancel_reason=CUSTOMER_SUPPORT (the legacy REFUND type is handled
 *   the same way): that revokes immediately.
 * - EXPIRATION: the paid period ended; access ends, plan clears.
 * - BILLING_ISSUE: the renewal charge failed. Apple keeps access during
 *   the grace period, so keep access and flag it; EXPIRATION follows if
 *   recovery fails.
 * - PRODUCT_CHANGE: plan switch. Upgrades (Student→Family) take effect
 *   immediately on the App Store; downgrades take effect at the next
 *   renewal, and that RENEWAL carries the new product_id — so a
 *   downgrade is deliberately NOT applied here, or the family's extra
 *   child profiles would pause mid-period they already paid for.
 * - Anything else (TEST, TRANSFER, SUBSCRIPTION_PAUSED, future types):
 *   acknowledged no-op.
 *
 * Idempotent by construction: applying the same event twice writes the
 * same values, so RevenueCat retries are harmless without an event log.
 */
export function decideRevenueCatEvent(
  event: RevenueCatEvent,
  user: EntitlementSnapshot,
  now: Date = new Date()
): RevenueCatDecision {
  // Comped accounts are granted by hand (demo, staff, goodwill). An Apple
  // event must never overwrite or expire them.
  if (user.subscriptionStatus === "comped") {
    return { action: "ignore", note: "comped account untouched" };
  }

  const type = event.type ?? "";
  const productId =
    type === "PRODUCT_CHANGE" ? event.new_product_id : event.product_id;
  const plan = planForAppleProductId(productId);
  const periodEnd = dateFromMs(event.expiration_at_ms);

  const identity: EntitlementUpdate = {
    entitlementSource: "apple",
    ...(event.original_transaction_id
      ? { appleOriginalTransactionId: event.original_transaction_id }
      : {}),
    ...(event.app_user_id
      ? { revenuecatAppUserId: event.app_user_id }
      : {}),
  };

  // A live Stripe subscription wins: the shell paywall hides IAP for
  // Stripe-active accounts, so an Apple grant arriving anyway means a
  // second purchase somewhere. Refuse to clobber the Stripe state; the
  // route logs it for support instead of double-billing silently.
  const stripeActive =
    user.subscriptionStatus === "active" &&
    user.entitlementSource !== "apple" &&
    Boolean(user.stripeSubscriptionId);
  const grantsAccess =
    type === "INITIAL_PURCHASE" ||
    type === "RENEWAL" ||
    type === "UNCANCELLATION" ||
    type === "REFUND_REVERSED" ||
    type === "PRODUCT_CHANGE";
  if (stripeActive && grantsAccess) {
    return {
      action: "ignore",
      note: "stripe-active account; apple grant not applied",
    };
  }

  switch (type) {
    case "INITIAL_PURCHASE":
    case "RENEWAL":
    case "UNCANCELLATION":
    case "REFUND_REVERSED": {
      if (!plan) {
        return { action: "ignore", note: `unknown product ${productId ?? ""}` };
      }
      return {
        action: "apply",
        note: `${type.toLowerCase()} grants ${plan}`,
        update: {
          ...identity,
          subscriptionStatus: "active",
          plan,
          currentPeriodEnd: periodEnd,
          iapBillingIssueAt: null,
        },
      };
    }

    case "PRODUCT_CHANGE": {
      if (!plan) {
        return { action: "ignore", note: `unknown product ${productId ?? ""}` };
      }
      if (plan === "student" && user.plan === "family") {
        // Downgrade: paid Family access runs to the period end; the
        // renewal event will carry the Student product and apply then.
        return {
          action: "apply",
          note: "downgrade deferred to renewal",
          update: { ...identity },
        };
      }
      return {
        action: "apply",
        note: `plan switch to ${plan}`,
        update: {
          ...identity,
          subscriptionStatus: "active",
          plan,
          ...(periodEnd ? { currentPeriodEnd: periodEnd } : {}),
        },
      };
    }

    case "CANCELLATION": {
      if (event.cancel_reason === "CUSTOMER_SUPPORT") {
        // A refund. Access ends now (see REFUND below).
        if (isStaleRevocation(event, user)) {
          return { action: "ignore", note: "stale refund after resubscribe" };
        }
        return {
          action: "apply",
          note: "refund revokes access",
          update: {
            ...identity,
            subscriptionStatus: "expired",
            plan: null,
            currentPeriodEnd: periodEnd,
            iapBillingIssueAt: null,
          },
        };
      }
      // Auto-renew off (or billing error / price increase): the paid
      // period still runs. Record identity + period end only — status
      // and plan stay exactly as they are until EXPIRATION.
      return {
        action: "apply",
        note: "auto-renew off; access continues to period end",
        update: {
          ...identity,
          ...(periodEnd ? { currentPeriodEnd: periodEnd } : {}),
        },
      };
    }

    case "REFUND": {
      // Legacy event type; current RevenueCat projects report refunds
      // as CANCELLATION/CUSTOMER_SUPPORT above. Handle both.
      if (isStaleRevocation(event, user)) {
        return { action: "ignore", note: "stale refund after resubscribe" };
      }
      return {
        action: "apply",
        note: "refund revokes access",
        update: {
          ...identity,
          subscriptionStatus: "expired",
          plan: null,
          currentPeriodEnd: periodEnd,
          iapBillingIssueAt: null,
        },
      };
    }

    case "EXPIRATION": {
      if (isStaleRevocation(event, user)) {
        return { action: "ignore", note: "stale expiration after resubscribe" };
      }
      // Only an Apple-sourced (or source-less, never-subscribed) row can
      // be expired by an Apple event; a Stripe row expiring is the
      // Stripe webhook's call.
      if (
        user.entitlementSource !== "apple" &&
        user.subscriptionStatus === "active"
      ) {
        return { action: "ignore", note: "active non-apple account" };
      }
      return {
        action: "apply",
        note: "subscription expired",
        update: {
          ...identity,
          subscriptionStatus: "expired",
          plan: null,
          currentPeriodEnd: periodEnd,
          iapBillingIssueAt: null,
        },
      };
    }

    case "BILLING_ISSUE": {
      // Grace period: access continues. Flag it so the shell/dashboard
      // can prompt the parent to fix their App Store payment method.
      return {
        action: "apply",
        note: "billing issue; grace period, access kept",
        update: {
          ...identity,
          iapBillingIssueAt: now,
          ...(dateFromMs(event.grace_period_expiration_at_ms)
            ? {
                currentPeriodEnd: dateFromMs(
                  event.grace_period_expiration_at_ms
                ),
              }
            : {}),
        },
      };
    }

    default:
      return { action: "ignore", note: `unhandled event type ${type || "(none)"}` };
  }
}

/**
 * Constant-time check of the webhook Authorization header against the
 * configured shared secret. RevenueCat sends the header value exactly
 * as configured in its dashboard; we configure it to the same value as
 * REVENUECAT_WEBHOOK_SECRET in Vercel. Returns false when either side
 * is missing — an unconfigured secret must never authenticate anyone.
 */
export function revenueCatAuthMatches(
  headerValue: string | null | undefined,
  secret: string | null | undefined
): boolean {
  if (!headerValue || !secret) return false;
  const a = Buffer.from(headerValue);
  const b = Buffer.from(secret);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Double-billing guard for the Stripe checkout route: an account whose
 * live subscription is managed by the App Store must not also start a
 * Stripe subscription. (The reverse guard — hiding the IAP paywall for
 * Stripe-active accounts — is iapOfferFor in lib/access.ts.)
 */
export function appleManagedBlock(
  user: Pick<EntitlementSnapshot, "subscriptionStatus" | "entitlementSource">
): { reason: "apple_managed"; message: string } | null {
  if (
    user.subscriptionStatus === "active" &&
    user.entitlementSource === "apple"
  ) {
    return {
      reason: "apple_managed",
      message:
        "Your subscription is managed through the App Store. You can review or cancel it in your App Store account settings.",
    };
  }
  return null;
}

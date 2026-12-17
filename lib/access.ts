// Trial & subscription access rules (trial model, decided 2026-11-03).
//
// Model: trying the academy requires an account. Every new account gets a
// free trial of TRIAL_DAYS from sign-up, no card upfront. When the trial
// ends, full access requires an active subscription (or a manual "comped"
// activation). Progress data is never deleted — an expired account can
// still sign in and see everything the child earned; only new practice and
// quizzes lock. Guests (no account) get a taste: the first lesson of each
// grade, with progress saved on the device as before.

import type { User } from "@prisma/client";

export const TRIAL_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

export function trialEndFromNow(from: Date = new Date()): Date {
  return new Date(from.getTime() + TRIAL_DAYS * DAY_MS);
}

export type AccessState = "trialing" | "active" | "expired";

/** Effective access state for an account, from its stored status + trial end. */
export function accessStateFor(
  user: Pick<User, "subscriptionStatus" | "trialEndsAt">,
  now: Date = new Date()
): AccessState {
  if (user.subscriptionStatus === "active" || user.subscriptionStatus === "comped") {
    return "active";
  }
  if (user.trialEndsAt && user.trialEndsAt.getTime() > now.getTime()) {
    return "trialing";
  }
  return "expired";
}

/** Whole days left in the trial, or null when not trialing. */
export function trialDaysLeft(
  user: Pick<User, "subscriptionStatus" | "trialEndsAt">,
  now: Date = new Date()
): number | null {
  if (accessStateFor(user, now) !== "trialing" || !user.trialEndsAt) return null;
  return Math.max(0, Math.ceil((user.trialEndsAt.getTime() - now.getTime()) / DAY_MS));
}

/**
 * Guest taste lessons: the first lesson of each grade's first unit
 * (slugs like g1u01-1 … g10u01-1). Everything else needs an account.
 */
export function isTasteLesson(lessonSlug: string): boolean {
  return /^g\d{1,2}u01-1$/.test(lessonSlug);
}

export type Plan = "student" | "family";

/** The plan stored on a user row, normalized (anything unexpected → null). */
export function planOf(user: Pick<User, "plan">): Plan | null {
  return user.plan === "student" || user.plan === "family" ? user.plan : null;
}

/** Most child profiles any account can ever use (the Family plan cap). */
export const MAX_PROFILES = 4;

/**
 * How many of the account's child profiles may RECORD new practice and
 * quizzes — profiles are counted in createdAt order, so the earliest
 * profiles stay usable and later ones pause (plan §2). Profiles beyond
 * the allowance stay visible with progress readable; only recording locks.
 *
 *   trialing          → 4 (the trial is the full academy)
 *   expired           → 0 (the account lock covers everyone anyway)
 *   comped            → 4
 *   active + student  → 1
 *   active + family   → 4
 *   active + no plan  → 4 (manually activated before plans existed, or a
 *                         subscription whose price the webhook has not
 *                         classified yet — never lock a paying account on
 *                         missing bookkeeping; the webhook self-heals)
 */
export function profileAllowanceFor(
  user: Pick<User, "subscriptionStatus" | "trialEndsAt" | "plan">,
  now: Date = new Date()
): number {
  const state = accessStateFor(user, now);
  if (state === "trialing") return MAX_PROFILES;
  if (state === "expired") return 0;
  if (user.subscriptionStatus === "comped") return MAX_PROFILES;
  return planOf(user) === "student" ? 1 : MAX_PROFILES;
}

/**
 * How many profiles the account may CREATE in total. Unlike the recording
 * allowance this ignores expiry — an expired Family account keeps its 4
 * slots — but a Student-plan account can never stockpile profiles beyond
 * the 1 it can use.
 */
export function profileCreationCapFor(
  user: Pick<User, "subscriptionStatus" | "trialEndsAt" | "plan">,
  now: Date = new Date()
): number {
  if (accessStateFor(user, now) === "trialing") return MAX_PROFILES;
  if (user.subscriptionStatus === "comped") return MAX_PROFILES;
  return planOf(user) === "student" ? 1 : MAX_PROFILES;
}

/**
 * Which channel owns the account's subscription (iOS IAP, 2026-12-16):
 * 'stripe' (web checkout), 'apple' (App Store via RevenueCat), 'comped'
 * (granted by hand), or null (trial / never subscribed). Stored on
 * users.entitlement_source by the two webhooks; rows that predate the
 * column are inferred from the fields that already exist so the
 * double-billing guards work before any backfill.
 */
export type EntitlementSource = "stripe" | "apple" | "comped";

export function entitlementSourceOf(
  user: Pick<
    User,
    "subscriptionStatus" | "entitlementSource" | "stripeSubscriptionId"
  >
): EntitlementSource | null {
  if (
    user.entitlementSource === "stripe" ||
    user.entitlementSource === "apple" ||
    user.entitlementSource === "comped"
  ) {
    return user.entitlementSource;
  }
  if (user.subscriptionStatus === "comped") return "comped";
  if (user.stripeSubscriptionId) return "stripe";
  return null;
}

/**
 * What the iOS shell should do about the in-app purchase paywall for
 * this account — the contract the mobile shell reads from the access
 * block (GET /api/progress → access.iap.offer):
 *
 *   "show"   offer the IAP paywall (guest, trialing, expired). Guests
 *            must sign in / create the account first: the purchase
 *            binds to the Academy user id as RevenueCat app_user_id.
 *   "hide"   never offer IAP — the account already subscribes through
 *            Stripe or is comped; selling IAP would double-bill.
 *            The shell shows no purchase path and no steering copy
 *            (Canada storefront, Guideline 3.1.1).
 *   "manage" the live subscription is Apple's — show "Manage
 *            subscription" (App Store account settings), not a paywall.
 *
 * An active account with no recorded source (manually activated before
 * sources existed) is "hide": never sell a second subscription on
 * missing bookkeeping.
 */
export type IapOffer = "show" | "hide" | "manage";

export function iapOfferFor(
  user:
    | Pick<
        User,
        | "subscriptionStatus"
        | "trialEndsAt"
        | "entitlementSource"
        | "stripeSubscriptionId"
      >
    | null,
  now: Date = new Date()
): IapOffer {
  if (!user) return "show";
  if (user.subscriptionStatus === "comped") return "hide";
  if (accessStateFor(user, now) === "active") {
    return entitlementSourceOf(user) === "apple" ? "manage" : "hide";
  }
  return "show";
}

/** The access block the progress API returns so the UI can render
 *  trial banners and paywalls without guessing. */
export interface AccessInfo {
  signedIn: boolean;
  /** The Academy user id (users.id), or null for guests. The iOS shell
   *  uses it as the RevenueCat app_user_id when opening the IAP paywall
   *  (see lib/iapBridge.ts), so the purchase binds to this account. */
  userId: string | null;
  state: AccessState | "guest";
  trialEndsAt: string | null;
  daysLeft: number | null;
  /** True when the account has a Stripe customer on file (paid plans can
   *  open the billing portal; manually activated accounts cannot). */
  hasBilling: boolean;
  /** The account's plan ('student' | 'family'), or null when it has no
   *  subscription on file (trial / comped / guest). */
  plan: Plan | null;
  /** True when the ACTIVE child profile is beyond the account's plan
   *  allowance: its progress stays readable but new practice and quizzes
   *  do not record. Only meaningful when the caller passes profile data. */
  profileLocked: boolean;
  /** Profiles the account may record on (see profileAllowanceFor), and
   *  how many profiles it has — for switcher/upsell display. Null when
   *  the caller did not compute them (or for guests). */
  profileAllowance: number | null;
  profileCount: number | null;
  /** Which channel owns the subscription ('stripe' | 'apple' |
   *  'comped'), or null for trial/never-subscribed. Lets the UI send
   *  billing management to the right place (Stripe portal vs App
   *  Store settings) without guessing. */
  entitlementSource: EntitlementSource | null;
  /** In-app-purchase contract for the iOS shell (see iapOfferFor):
   *  whether to offer the paywall, hide it, or show subscription
   *  management; billingIssue flags an Apple renewal in its grace
   *  period so the shell can prompt for a payment-method fix. */
  iap: {
    offer: IapOffer;
    billingIssue: boolean;
  };
}

export function accessInfoFor(
  user: User | null,
  profile?: { locked: boolean; allowance: number; count: number }
): AccessInfo {
  if (!user) {
    return {
      signedIn: false,
      userId: null,
      state: "guest",
      trialEndsAt: null,
      daysLeft: null,
      hasBilling: false,
      plan: null,
      profileLocked: false,
      profileAllowance: null,
      profileCount: null,
      entitlementSource: null,
      iap: { offer: iapOfferFor(null), billingIssue: false },
    };
  }
  return {
    signedIn: true,
    userId: user.id,
    state: accessStateFor(user),
    trialEndsAt: user.trialEndsAt ? user.trialEndsAt.toISOString() : null,
    daysLeft: trialDaysLeft(user),
    hasBilling: Boolean(user.stripeCustomerId),
    plan: planOf(user),
    profileLocked: profile?.locked ?? false,
    profileAllowance: profile?.allowance ?? null,
    profileCount: profile?.count ?? null,
    entitlementSource: entitlementSourceOf(user),
    iap: {
      offer: iapOfferFor(user),
      billingIssue: Boolean(user.iapBillingIssueAt),
    },
  };
}

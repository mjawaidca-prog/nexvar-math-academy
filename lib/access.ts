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

/** The access block the progress API returns so the UI can render
 *  trial banners and paywalls without guessing. */
export interface AccessInfo {
  signedIn: boolean;
  state: AccessState | "guest";
  trialEndsAt: string | null;
  daysLeft: number | null;
  /** True when the account has a Stripe customer on file (paid plans can
   *  open the billing portal; manually activated accounts cannot). */
  hasBilling: boolean;
}

export function accessInfoFor(user: User | null): AccessInfo {
  if (!user) {
    return {
      signedIn: false,
      state: "guest",
      trialEndsAt: null,
      daysLeft: null,
      hasBilling: false,
    };
  }
  return {
    signedIn: true,
    state: accessStateFor(user),
    trialEndsAt: user.trialEndsAt ? user.trialEndsAt.toISOString() : null,
    daysLeft: trialDaysLeft(user),
    hasBilling: Boolean(user.stripeCustomerId),
  };
}

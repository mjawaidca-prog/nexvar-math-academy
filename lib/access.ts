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
}

export function accessInfoFor(
  user: User | null,
  profile?: { locked: boolean; allowance: number; count: number }
): AccessInfo {
  if (!user) {
    return {
      signedIn: false,
      state: "guest",
      trialEndsAt: null,
      daysLeft: null,
      hasBilling: false,
      plan: null,
      profileLocked: false,
      profileAllowance: null,
      profileCount: null,
    };
  }
  return {
    signedIn: true,
    state: accessStateFor(user),
    trialEndsAt: user.trialEndsAt ? user.trialEndsAt.toISOString() : null,
    daysLeft: trialDaysLeft(user),
    hasBilling: Boolean(user.stripeCustomerId),
    plan: planOf(user),
    profileLocked: profile?.locked ?? false,
    profileAllowance: profile?.allowance ?? null,
    profileCount: profile?.count ?? null,
  };
}

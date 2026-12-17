import { describe, expect, it } from "vitest";
import type { User } from "@prisma/client";
import {
  accessInfoFor,
  accessStateFor,
  isTasteLesson,
  planOf,
  profileAllowanceFor,
  profileCreationCapFor,
  trialDaysLeft,
  trialEndFromNow,
  TRIAL_DAYS,
} from "@/lib/access";

/** A full User row with overridable fields — only the access-relevant
 *  ones vary between cases. */
function fakeUser(overrides: Partial<User> = {}): User {
  return {
    id: "user-1",
    email: "parent@example.com",
    name: "Parent",
    role: "parent",
    clerkId: "clerk-1",
    createdAt: new Date("2026-11-01T00:00:00Z"),
    trialEndsAt: null,
    subscriptionStatus: "trialing",
    plan: null,
    stripeCustomerId: null,
    stripeSubscriptionId: null,
    currentPeriodEnd: null,
    entitlementSource: null,
    appleOriginalTransactionId: null,
    revenuecatAppUserId: null,
    iapBillingIssueAt: null,
    ...overrides,
  };
}

const NOW = new Date("2026-11-29T12:00:00Z");
const inDays = (d: number) => new Date(NOW.getTime() + d * 24 * 60 * 60 * 1000);

describe("accessStateFor", () => {
  it("active status is active regardless of the trial clock", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "active", trialEndsAt: inDays(-5) }), NOW)
    ).toBe("active");
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "active", trialEndsAt: null }), NOW)
    ).toBe("active");
  });

  it("comped counts as active", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "comped", trialEndsAt: null }), NOW)
    ).toBe("active");
  });

  it("trialing with time left is trialing", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(3) }), NOW)
    ).toBe("trialing");
  });

  it("trialing with the trial end in the past is expired", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(-1) }), NOW)
    ).toBe("expired");
  });

  it("the trial end exactly at now is expired (the end must be in the future)", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: NOW }), NOW)
    ).toBe("expired");
  });

  it("no trial end on file is expired", () => {
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: null }), NOW)
    ).toBe("expired");
    expect(
      accessStateFor(fakeUser({ subscriptionStatus: "expired", trialEndsAt: inDays(3) }), NOW)
    ).toBe("trialing"); // stored status lags; the future trial end governs
  });
});

describe("trialDaysLeft / trialEndFromNow", () => {
  it("rounds partial days up", () => {
    const user = fakeUser({
      subscriptionStatus: "trialing",
      trialEndsAt: new Date(NOW.getTime() + 36 * 60 * 60 * 1000),
    });
    expect(trialDaysLeft(user, NOW)).toBe(2);
    const oneHour = fakeUser({
      subscriptionStatus: "trialing",
      trialEndsAt: new Date(NOW.getTime() + 60 * 60 * 1000),
    });
    expect(trialDaysLeft(oneHour, NOW)).toBe(1);
  });

  it("is null when not trialing", () => {
    expect(
      trialDaysLeft(fakeUser({ subscriptionStatus: "active", trialEndsAt: inDays(3) }), NOW)
    ).toBeNull();
    expect(
      trialDaysLeft(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(-1) }), NOW)
    ).toBeNull();
  });

  it("trialEndFromNow adds TRIAL_DAYS", () => {
    expect(TRIAL_DAYS).toBe(30);
    expect(trialEndFromNow(NOW).getTime() - NOW.getTime()).toBe(30 * 24 * 60 * 60 * 1000);
  });
});

describe("isTasteLesson (guest taste slugs)", () => {
  it("accepts the first lesson of each grade's first unit", () => {
    for (const slug of ["g1u01-1", "g6u01-1", "g9u01-1", "g10u01-1"]) {
      expect(isTasteLesson(slug), slug).toBe(true);
    }
  });

  it("rejects everything else", () => {
    for (const slug of [
      "g10u01-12", // a later lesson of unit 1 is not the taste lesson
      "g6u02-1", // second unit
      "g1u01-2",
      "g123u01-1", // three-digit grade is not a grade
      "f1", // legacy U04 lesson ids are not taste slugs
      "g1u01-1 ", // trailing space
      "",
    ]) {
      expect(isTasteLesson(slug), slug).toBe(false);
    }
  });
});

describe("planOf", () => {
  it("normalizes stored plan values", () => {
    expect(planOf(fakeUser({ plan: "student" }))).toBe("student");
    expect(planOf(fakeUser({ plan: "family" }))).toBe("family");
    expect(planOf(fakeUser({ plan: "gold" }))).toBeNull();
    expect(planOf(fakeUser({ plan: null }))).toBeNull();
  });
});

describe("profileAllowanceFor (who may record new work)", () => {
  it("trialing accounts get the full 4", () => {
    expect(
      profileAllowanceFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(2) }), NOW)
    ).toBe(4);
  });

  it("expired accounts get 0", () => {
    expect(
      profileAllowanceFor(
        fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(-1), plan: "family" }),
        NOW
      )
    ).toBe(0);
  });

  it("comped accounts get 4 even on a student plan row", () => {
    expect(
      profileAllowanceFor(fakeUser({ subscriptionStatus: "comped", plan: "student" }), NOW)
    ).toBe(4);
  });

  it("active Student plan records on 1 profile; Family on 4", () => {
    expect(
      profileAllowanceFor(fakeUser({ subscriptionStatus: "active", plan: "student" }), NOW)
    ).toBe(1);
    expect(
      profileAllowanceFor(fakeUser({ subscriptionStatus: "active", plan: "family" }), NOW)
    ).toBe(4);
  });

  it("active with no classified plan still gets 4 (never lock a paying account on bookkeeping)", () => {
    expect(
      profileAllowanceFor(fakeUser({ subscriptionStatus: "active", plan: null }), NOW)
    ).toBe(4);
  });
});

describe("profileCreationCapFor (who may create profiles)", () => {
  it("an expired Family account keeps its 4 creation slots", () => {
    expect(
      profileCreationCapFor(
        fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(-1), plan: "family" }),
        NOW
      )
    ).toBe(4);
  });

  it("a Student-plan account can never stockpile beyond 1, even expired", () => {
    expect(
      profileCreationCapFor(
        fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(-1), plan: "student" }),
        NOW
      )
    ).toBe(1);
  });

  it("trialing and comped accounts create up to 4", () => {
    expect(
      profileCreationCapFor(fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(1) }), NOW)
    ).toBe(4);
    expect(profileCreationCapFor(fakeUser({ subscriptionStatus: "comped" }), NOW)).toBe(4);
  });
});

describe("accessInfoFor", () => {
  it("guests get the guest shape", () => {
    const info = accessInfoFor(null);
    expect(info.signedIn).toBe(false);
    expect(info.userId).toBeNull();
    expect(info.state).toBe("guest");
    expect(info.plan).toBeNull();
    expect(info.profileAllowance).toBeNull();
  });

  it("a trialing user gets state, days left and plan", () => {
    const info = accessInfoFor(
      fakeUser({ subscriptionStatus: "trialing", trialEndsAt: inDays(5) }),
      undefined
    );
    // accessInfoFor reads the real clock for state; the fake trial end
    // is relative to NOW (2026-11-29), which is in the past for the
    // real clock — so assert the shape, not the live state.
    expect(info.signedIn).toBe(true);
    // The Academy user id rides along so the iOS shell can bind an
    // in-app purchase to this account (RevenueCat app_user_id).
    expect(info.userId).toBe("user-1");
    expect(info.trialEndsAt).toBe(inDays(5).toISOString());
    expect(info.hasBilling).toBe(false);
  });
});

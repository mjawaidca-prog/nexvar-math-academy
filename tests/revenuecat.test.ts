import { describe, expect, it } from "vitest";
import { accessInfoFor, entitlementSourceOf, iapOfferFor } from "@/lib/access";
import {
  APPLE_PRODUCT_IDS,
  appleManagedBlock,
  decideRevenueCatEvent,
  planForAppleProductId,
  revenueCatAuthMatches,
  type EntitlementSnapshot,
  type RevenueCatEvent,
} from "@/lib/revenuecat";

// RevenueCat webhook mapping + double-billing guards (iOS IAP,
// 2026-12-16). Pure logic only — no DB, no network.

const NOW = new Date("2026-12-16T12:00:00Z");
const DAY = 24 * 60 * 60 * 1000;
const inDays = (d: number) => new Date(NOW.getTime() + d * DAY);

function snapshot(
  overrides: Partial<EntitlementSnapshot> = {}
): EntitlementSnapshot {
  return {
    subscriptionStatus: "trialing",
    plan: null,
    entitlementSource: null,
    currentPeriodEnd: null,
    stripeSubscriptionId: null,
    ...overrides,
  };
}

const appleActive = (overrides: Partial<EntitlementSnapshot> = {}) =>
  snapshot({
    subscriptionStatus: "active",
    plan: "student",
    entitlementSource: "apple",
    currentPeriodEnd: inDays(20),
    ...overrides,
  });

function event(overrides: Partial<RevenueCatEvent> = {}): RevenueCatEvent {
  return {
    id: "evt-1",
    type: "INITIAL_PURCHASE",
    app_user_id: "user-1",
    product_id: APPLE_PRODUCT_IDS.studentMonthly,
    expiration_at_ms: inDays(30).getTime(),
    original_transaction_id: "1000000000000001",
    store: "APP_STORE",
    environment: "PRODUCTION",
    ...overrides,
  };
}

describe("planForAppleProductId", () => {
  it("maps all four products to their plan", () => {
    expect(planForAppleProductId(APPLE_PRODUCT_IDS.studentMonthly)).toBe("student");
    expect(planForAppleProductId(APPLE_PRODUCT_IDS.studentAnnual)).toBe("student");
    expect(planForAppleProductId(APPLE_PRODUCT_IDS.familyMonthly)).toBe("family");
    expect(planForAppleProductId(APPLE_PRODUCT_IDS.familyAnnual)).toBe("family");
  });

  it("returns null for anything else", () => {
    expect(planForAppleProductId("com.example.other.monthly")).toBeNull();
    expect(planForAppleProductId(null)).toBeNull();
    expect(planForAppleProductId(undefined)).toBeNull();
    expect(planForAppleProductId("")).toBeNull();
  });
});

describe("decideRevenueCatEvent — grants", () => {
  it("INITIAL_PURCHASE activates with plan, period end and apple source", () => {
    const d = decideRevenueCatEvent(event(), snapshot(), NOW);
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("active");
    expect(d.update.plan).toBe("student");
    expect(d.update.entitlementSource).toBe("apple");
    expect(d.update.currentPeriodEnd).toEqual(inDays(30));
    expect(d.update.appleOriginalTransactionId).toBe("1000000000000001");
    expect(d.update.revenuecatAppUserId).toBe("user-1");
    expect(d.update.iapBillingIssueAt).toBeNull();
  });

  it("INITIAL_PURCHASE during the free trial ends trial state", () => {
    const d = decideRevenueCatEvent(
      event({ product_id: APPLE_PRODUCT_IDS.familyAnnual }),
      snapshot(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("active");
    expect(d.update.plan).toBe("family");
  });

  it("RENEWAL extends the period end and clears a billing-issue flag", () => {
    const d = decideRevenueCatEvent(
      event({ type: "RENEWAL", expiration_at_ms: inDays(50).getTime() }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("active");
    expect(d.update.currentPeriodEnd).toEqual(inDays(50));
    expect(d.update.iapBillingIssueAt).toBeNull();
  });

  it("UNCANCELLATION keeps access on", () => {
    const d = decideRevenueCatEvent(
      event({ type: "UNCANCELLATION" }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("active");
  });

  it("an unknown product never grants", () => {
    const d = decideRevenueCatEvent(
      event({ product_id: "com.example.other.monthly" }),
      snapshot(),
      NOW
    );
    expect(d.action).toBe("ignore");
  });

  it("applying the same event twice is idempotent", () => {
    const first = decideRevenueCatEvent(event(), snapshot(), NOW);
    const second = decideRevenueCatEvent(event(), appleActive(), NOW);
    expect(first).toEqual(second);
  });
});

describe("decideRevenueCatEvent — cancellation, refund, expiration", () => {
  it("CANCELLATION (auto-renew off) keeps access to period end", () => {
    const d = decideRevenueCatEvent(
      event({ type: "CANCELLATION", cancel_reason: "UNSUBSCRIBE" }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    // Status and plan are untouched — only identity/period sync.
    expect(d.update.subscriptionStatus).toBeUndefined();
    expect(d.update.plan).toBeUndefined();
    expect(d.update.currentPeriodEnd).toEqual(inDays(30));
  });

  it("CANCELLATION with CUSTOMER_SUPPORT is a refund and revokes", () => {
    const d = decideRevenueCatEvent(
      event({ type: "CANCELLATION", cancel_reason: "CUSTOMER_SUPPORT" }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("expired");
    expect(d.update.plan).toBeNull();
  });

  it("legacy REFUND revokes", () => {
    const d = decideRevenueCatEvent(event({ type: "REFUND" }), appleActive(), NOW);
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("expired");
    expect(d.update.plan).toBeNull();
  });

  it("EXPIRATION ends access and clears the plan", () => {
    const d = decideRevenueCatEvent(
      event({ type: "EXPIRATION", expiration_at_ms: inDays(20).getTime() }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBe("expired");
    expect(d.update.plan).toBeNull();
    expect(d.update.currentPeriodEnd).toEqual(inDays(20));
  });

  it("a stale EXPIRATION after resubscribing does not revoke", () => {
    // Row already renewed to +50d; a retried expiration for the old
    // period (+20d) must not kill the new paid period.
    const d = decideRevenueCatEvent(
      event({ type: "EXPIRATION", expiration_at_ms: inDays(20).getTime() }),
      appleActive({ currentPeriodEnd: inDays(50) }),
      NOW
    );
    expect(d.action).toBe("ignore");
  });

  it("EXPIRATION never expires a Stripe-active account", () => {
    const d = decideRevenueCatEvent(
      event({ type: "EXPIRATION" }),
      snapshot({
        subscriptionStatus: "active",
        plan: "family",
        entitlementSource: "stripe",
        stripeSubscriptionId: "sub_123",
        currentPeriodEnd: inDays(10),
      }),
      NOW
    );
    expect(d.action).toBe("ignore");
  });
});

describe("decideRevenueCatEvent — billing issue and product change", () => {
  it("BILLING_ISSUE keeps access and flags the grace period", () => {
    const d = decideRevenueCatEvent(
      event({
        type: "BILLING_ISSUE",
        grace_period_expiration_at_ms: inDays(36).getTime(),
      }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.subscriptionStatus).toBeUndefined();
    expect(d.update.plan).toBeUndefined();
    expect(d.update.iapBillingIssueAt).toEqual(NOW);
    expect(d.update.currentPeriodEnd).toEqual(inDays(36));
  });

  it("PRODUCT_CHANGE upgrade Student→Family applies immediately", () => {
    const d = decideRevenueCatEvent(
      event({
        type: "PRODUCT_CHANGE",
        product_id: APPLE_PRODUCT_IDS.studentMonthly,
        new_product_id: APPLE_PRODUCT_IDS.familyMonthly,
      }),
      appleActive(),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.plan).toBe("family");
    expect(d.update.subscriptionStatus).toBe("active");
  });

  it("PRODUCT_CHANGE downgrade Family→Student defers to renewal", () => {
    const d = decideRevenueCatEvent(
      event({
        type: "PRODUCT_CHANGE",
        product_id: APPLE_PRODUCT_IDS.familyMonthly,
        new_product_id: APPLE_PRODUCT_IDS.studentMonthly,
      }),
      appleActive({ plan: "family" }),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    // Paid Family access runs to period end; the RENEWAL event carries
    // the Student product and applies the switch then.
    expect(d.update.plan).toBeUndefined();
    expect(d.update.subscriptionStatus).toBeUndefined();
  });

  it("the renewal after a downgrade applies the Student plan", () => {
    const d = decideRevenueCatEvent(
      event({ type: "RENEWAL", product_id: APPLE_PRODUCT_IDS.studentMonthly }),
      appleActive({ plan: "family" }),
      NOW
    );
    expect(d.action).toBe("apply");
    if (d.action !== "apply") return;
    expect(d.update.plan).toBe("student");
  });
});

describe("decideRevenueCatEvent — protected accounts and unknowns", () => {
  it("never overwrites a comped account, whatever the event", () => {
    for (const type of [
      "INITIAL_PURCHASE",
      "RENEWAL",
      "EXPIRATION",
      "REFUND",
      "CANCELLATION",
      "BILLING_ISSUE",
      "PRODUCT_CHANGE",
    ]) {
      const d = decideRevenueCatEvent(
        event({ type, cancel_reason: "CUSTOMER_SUPPORT" }),
        snapshot({ subscriptionStatus: "comped", entitlementSource: "comped" }),
        NOW
      );
      expect(d.action).toBe("ignore");
    }
  });

  it("an Apple grant does not clobber a Stripe-active account", () => {
    const d = decideRevenueCatEvent(
      event(),
      snapshot({
        subscriptionStatus: "active",
        plan: "family",
        entitlementSource: "stripe",
        stripeSubscriptionId: "sub_123",
      }),
      NOW
    );
    expect(d.action).toBe("ignore");
  });

  it("unknown and future event types are safe no-ops", () => {
    for (const type of ["TEST", "TRANSFER", "SUBSCRIPTION_PAUSED", "SOMETHING_NEW"]) {
      const d = decideRevenueCatEvent(event({ type }), appleActive(), NOW);
      expect(d.action).toBe("ignore");
    }
    expect(decideRevenueCatEvent({}, appleActive(), NOW).action).toBe("ignore");
  });
});

describe("revenueCatAuthMatches", () => {
  it("accepts only the exact secret", () => {
    expect(revenueCatAuthMatches("s3cret-value", "s3cret-value")).toBe(true);
    expect(revenueCatAuthMatches("s3cret-valuf", "s3cret-value")).toBe(false);
    expect(revenueCatAuthMatches("short", "s3cret-value")).toBe(false);
  });

  it("fails closed when header or secret is missing", () => {
    expect(revenueCatAuthMatches(null, "s3cret-value")).toBe(false);
    expect(revenueCatAuthMatches("s3cret-value", undefined)).toBe(false);
    expect(revenueCatAuthMatches("", "")).toBe(false);
  });
});

describe("double-billing guards", () => {
  const user = (overrides: Record<string, unknown> = {}) =>
    ({
      subscriptionStatus: "trialing",
      trialEndsAt: inDays(10),
      entitlementSource: null,
      stripeSubscriptionId: null,
      ...overrides,
    }) as Parameters<typeof iapOfferFor>[0];

  it("iapOfferFor: guest, trialing and expired may be offered IAP", () => {
    expect(iapOfferFor(null, NOW)).toBe("show");
    expect(iapOfferFor(user(), NOW)).toBe("show");
    expect(
      iapOfferFor(
        user({ subscriptionStatus: "expired", trialEndsAt: inDays(-1) }),
        NOW
      )
    ).toBe("show");
    // Expired Apple subscription: resubscribing in-app is fine.
    expect(
      iapOfferFor(
        user({
          subscriptionStatus: "expired",
          entitlementSource: "apple",
          trialEndsAt: inDays(-40),
        }),
        NOW
      )
    ).toBe("show");
  });

  it("iapOfferFor: Stripe-active and comped hide the paywall", () => {
    expect(
      iapOfferFor(
        user({
          subscriptionStatus: "active",
          entitlementSource: "stripe",
          stripeSubscriptionId: "sub_123",
        }),
        NOW
      )
    ).toBe("hide");
    // Pre-column Stripe row: inferred from the subscription id.
    expect(
      iapOfferFor(
        user({ subscriptionStatus: "active", stripeSubscriptionId: "sub_123" }),
        NOW
      )
    ).toBe("hide");
    expect(
      iapOfferFor(user({ subscriptionStatus: "comped" }), NOW)
    ).toBe("hide");
    // Active with no source at all: never sell a second subscription.
    expect(
      iapOfferFor(user({ subscriptionStatus: "active" }), NOW)
    ).toBe("hide");
  });

  it("iapOfferFor: Apple-active gets manage, not a paywall", () => {
    expect(
      iapOfferFor(
        user({ subscriptionStatus: "active", entitlementSource: "apple" }),
        NOW
      )
    ).toBe("manage");
  });

  it("appleManagedBlock: Apple-active blocks Stripe checkout with neutral copy", () => {
    const block = appleManagedBlock({
      subscriptionStatus: "active",
      entitlementSource: "apple",
    });
    expect(block?.reason).toBe("apple_managed");
    expect(block?.message).toContain("managed through the App Store");
  });

  it("appleManagedBlock: expired Apple, Stripe, trial and comped do not block", () => {
    expect(
      appleManagedBlock({ subscriptionStatus: "expired", entitlementSource: "apple" })
    ).toBeNull();
    expect(
      appleManagedBlock({ subscriptionStatus: "active", entitlementSource: "stripe" })
    ).toBeNull();
    expect(
      appleManagedBlock({ subscriptionStatus: "trialing", entitlementSource: null })
    ).toBeNull();
    expect(
      appleManagedBlock({ subscriptionStatus: "comped", entitlementSource: "comped" })
    ).toBeNull();
  });

  it("entitlementSourceOf infers pre-column rows", () => {
    expect(
      entitlementSourceOf({
        subscriptionStatus: "active",
        entitlementSource: null,
        stripeSubscriptionId: "sub_123",
      })
    ).toBe("stripe");
    expect(
      entitlementSourceOf({
        subscriptionStatus: "comped",
        entitlementSource: null,
        stripeSubscriptionId: null,
      })
    ).toBe("comped");
    expect(
      entitlementSourceOf({
        subscriptionStatus: "trialing",
        entitlementSource: null,
        stripeSubscriptionId: null,
      })
    ).toBeNull();
    // A stored source always wins over inference (switched channels).
    expect(
      entitlementSourceOf({
        subscriptionStatus: "active",
        entitlementSource: "apple",
        stripeSubscriptionId: "sub_old",
      })
    ).toBe("apple");
  });

  it("accessInfoFor exposes the iap contract for guest and Apple user", () => {
    const guest = accessInfoFor(null);
    expect(guest.userId).toBeNull();
    expect(guest.entitlementSource).toBeNull();
    expect(guest.iap).toEqual({ offer: "show", billingIssue: false });

    const appleUser = {
      id: "user-1",
      email: "parent@example.com",
      name: "Parent",
      role: "parent",
      clerkId: "clerk-1",
      createdAt: NOW,
      trialEndsAt: null,
      subscriptionStatus: "active",
      plan: "family",
      stripeCustomerId: null,
      stripeSubscriptionId: null,
      currentPeriodEnd: inDays(20),
      entitlementSource: "apple",
      appleOriginalTransactionId: "1000000000000001",
      revenuecatAppUserId: "user-1",
      iapBillingIssueAt: NOW,
    };
    const info = accessInfoFor(appleUser);
    expect(info.userId).toBe("user-1");
    expect(info.entitlementSource).toBe("apple");
    expect(info.iap).toEqual({ offer: "manage", billingIssue: true });
  });
});

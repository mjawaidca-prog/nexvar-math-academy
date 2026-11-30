import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type Stripe from "stripe";
import { planForPriceId, planForSubscription, priceIdFor } from "@/lib/stripe";

// The live price ids (STRIPE-NOTES.md). The two CAD annual env values
// are not recorded in the repo, so those two use clearly-marked
// stand-ins — the mapping logic under test does not care whether an
// id is real, only that it round-trips through the env configuration.
const IDS = {
  studentCad: "price_1UY9kLE9VCMHIzEgWp92nIiU",
  familyCad: "price_1UY9kPE9VCMHIzEg6wyOyXoi",
  studentCadAnnual: "price_standin_student_annual_cad",
  familyCadAnnual: "price_standin_family_annual_cad",
  studentUsd: "price_1UhDRJE9VCMHIzEgKa7CKxyD",
  familyUsd: "price_1UhDRQE9VCMHIzEgfrjKMeBO",
  studentUsdAnnual: "price_1UhDRPE9VCMHIzEgTYusruL2",
  familyUsdAnnual: "price_1UhDRRE9VCMHIzEgSOZrGbGX",
};

function stubAllPrices() {
  vi.stubEnv("STRIPE_PRICE_STUDENT", IDS.studentCad);
  vi.stubEnv("STRIPE_PRICE_FAMILY", IDS.familyCad);
  vi.stubEnv("STRIPE_PRICE_STUDENT_ANNUAL", IDS.studentCadAnnual);
  vi.stubEnv("STRIPE_PRICE_FAMILY_ANNUAL", IDS.familyCadAnnual);
  vi.stubEnv("STRIPE_PRICE_STUDENT_USD", IDS.studentUsd);
  vi.stubEnv("STRIPE_PRICE_FAMILY_USD", IDS.familyUsd);
  vi.stubEnv("STRIPE_PRICE_STUDENT_ANNUAL_USD", IDS.studentUsdAnnual);
  vi.stubEnv("STRIPE_PRICE_FAMILY_ANNUAL_USD", IDS.familyUsdAnnual);
}

beforeEach(stubAllPrices);
afterEach(() => vi.unstubAllEnvs());

describe("priceIdFor", () => {
  it("defaults to the CAD monthly price", () => {
    expect(priceIdFor("student")).toBe(IDS.studentCad);
    expect(priceIdFor("family")).toBe(IDS.familyCad);
  });

  it("selects annual prices by period", () => {
    expect(priceIdFor("student", "annual")).toBe(IDS.studentCadAnnual);
    expect(priceIdFor("family", "annual")).toBe(IDS.familyCadAnnual);
  });

  it("selects USD prices only for the United States region", () => {
    expect(priceIdFor("student", "monthly", "United States")).toBe(IDS.studentUsd);
    expect(priceIdFor("family", "annual", "United States")).toBe(IDS.familyUsdAnnual);
    expect(priceIdFor("student", "monthly", "Alberta")).toBe(IDS.studentCad);
    expect(priceIdFor("student", "monthly", "BC")).toBe(IDS.studentCad);
  });

  it("returns null when a price is not configured (US checkout fails clean, never charges CAD)", () => {
    vi.stubEnv("STRIPE_PRICE_STUDENT_USD", "");
    expect(priceIdFor("student", "monthly", "United States")).toBeNull();
    expect(priceIdFor("student")).toBe(IDS.studentCad);
  });
});

describe("planForPriceId", () => {
  it("maps every configured price to its plan, across periods and currencies", () => {
    expect(planForPriceId(IDS.studentCad)).toBe("student");
    expect(planForPriceId(IDS.studentCadAnnual)).toBe("student");
    expect(planForPriceId(IDS.studentUsd)).toBe("student");
    expect(planForPriceId(IDS.studentUsdAnnual)).toBe("student");
    expect(planForPriceId(IDS.familyCad)).toBe("family");
    expect(planForPriceId(IDS.familyCadAnnual)).toBe("family");
    expect(planForPriceId(IDS.familyUsd)).toBe("family");
    expect(planForPriceId(IDS.familyUsdAnnual)).toBe("family");
  });

  it("returns null for prices that are not ours", () => {
    // e.g. LedgerPro / Nexvar Pay prices on the shared Stripe account
    expect(planForPriceId("price_1SomeOtherProductPrice")).toBeNull();
    expect(planForPriceId("")).toBeNull();
    expect(planForPriceId(null)).toBeNull();
    expect(planForPriceId(undefined)).toBeNull();
  });
});

describe("planForSubscription", () => {
  const subWithPrice = (priceId: string | null) =>
    ({
      items: { data: priceId ? [{ price: { id: priceId } }] : [] },
    }) as unknown as Stripe.Subscription;

  it("derives the plan from the subscription's first item price", () => {
    expect(planForSubscription(subWithPrice(IDS.familyUsd))).toBe("family");
    expect(planForSubscription(subWithPrice(IDS.studentCad))).toBe("student");
  });

  it("returns null for an unknown price — the webhook must leave the stored plan untouched", () => {
    expect(planForSubscription(subWithPrice("price_1UnknownToUs"))).toBeNull();
    expect(planForSubscription(subWithPrice(null))).toBeNull();
  });
});

"use client";

import { useState } from "react";
import SubscribeButton from "@/components/SubscribeButton";
import type { BillingPeriod, PlanKey } from "@/lib/stripe";

/**
 * Home-page pricing with a Monthly / Annual toggle. Annual prices are
 * real Stripe prices ($169 Student / $299 Family per year, CAD,
 * GST-inclusive) created 2026-11-06; the checkout route resolves the
 * price id from the period the visitor picked. The 30-day free trial
 * applies identically to both periods — mid-trial subscribers keep
 * their remaining free days (the checkout route sets trial_end).
 */
const plans: {
  key: PlanKey;
  name: string;
  monthly: number;
  annual: number;
  features: string[];
  popular: boolean;
}[] = [
  {
    key: "student",
    name: "Student",
    monthly: 19,
    annual: 169,
    features: [
      "1 child",
      "All 604 lessons & practice",
      "Quizzes & badges",
      "Free Guided Class — a weekly plan set & monitored for your child",
      "Hint ladders — help, never answers",
      "Progress saved on any device",
    ],
    popular: false,
  },
  {
    key: "family",
    name: "Family",
    monthly: 34,
    annual: 299,
    features: [
      "Up to 4 children",
      "Everything in Student",
      "Free Guided Class for every child",
      "Parent dashboard",
      "XP, streaks & mastery tracking",
    ],
    popular: true,
  },
];

export default function PricingSection() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const annual = period === "annual";

  return (
    <section id="pricing" className="max-w-[1240px] mx-auto px-5 pb-16">
      <h2 className="font-display font-extrabold text-[36px] tracking-tight">
        Simple Canadian pricing
      </h2>
      <p className="text-ink2 mt-2">
        Every plan starts with a 30-day free trial — no card needed. Prices in
        CAD, {annual ? "billed yearly" : "per month"}.
      </p>

      <div
        className="inline-flex items-center gap-1 mt-6 bg-white border border-line rounded-full p-1"
        role="group"
        aria-label="Billing period"
      >
        <button
          type="button"
          onClick={() => setPeriod("monthly")}
          aria-pressed={!annual}
          className={`px-4 py-1.5 rounded-full text-[14px] font-bold ${!annual ? "bg-maple text-white" : "text-ink2"}`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setPeriod("annual")}
          aria-pressed={annual}
          className={`px-4 py-1.5 rounded-full text-[14px] font-bold ${annual ? "bg-maple text-white" : "text-ink2"}`}
        >
          Annual · save up to 27%
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-7 items-stretch max-w-[860px]">
        {plans.map((p) => {
          const price = annual ? p.annual : p.monthly;
          const perMonth = (p.annual / 12).toFixed(2);
          const saving = p.monthly * 12 - p.annual;
          return (
            <div
              key={p.name}
              className={
                p.popular
                  ? "bg-gradient-to-b from-maple to-maple-deep text-white rounded-[22px] p-7 shadow-[0_22px_50px_rgba(200,57,43,0.32)] relative"
                  : "bg-white border border-line rounded-[22px] p-7"
              }
            >
              <div className="font-display font-bold text-[20px]">{p.name}</div>
              <div className="font-display font-extrabold text-[42px] mt-2">
                ${price}
                <span
                  className={`text-[15px] font-sans font-semibold ${p.popular ? "text-white/75" : "text-ink2"}`}
                >
                  /{annual ? "yr" : "mo"} CAD
                </span>
              </div>
              {annual ? (
                <p
                  className={`text-[13.5px] font-semibold ${p.popular ? "text-white/85" : "text-ink2"}`}
                >
                  ≈ ${perMonth}/mo · save ${saving} vs monthly
                </p>
              ) : null}
              <ul
                className={`mt-4 space-y-2 text-[14.5px] font-medium ${p.popular ? "text-white/90" : "text-ink2"}`}
              >
                {p.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
              <SubscribeButton
                plan={p.key}
                period={period}
                className={`inline-block mt-6 font-bold px-5 py-2.5 rounded-[12px] text-[14.5px] ${p.popular ? "bg-white text-maple" : "bg-cream border border-line3 text-ink"}`}
              />
            </div>
          );
        })}
      </div>
      <p className="mt-5 font-semibold text-mblue">
        Live classes are planned for a later phase — they are not on sale.
      </p>
    </section>
  );
}

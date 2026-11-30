"use client";
import Link from "next/link";
import { useAccess } from "@/lib/useAccess";
import ManageBillingButton from "@/components/ManageBillingButton";

/**
 * Dashboard banner for the trial model. Renders nothing while the access
 * state is unknown, for subscribed accounts, or when the API is away —
 * the banner informs; it never blocks the dashboard itself, so a family
 * whose trial ended can always see the progress their child earned.
 */
export default function TrialBanner() {
  const { settled, access } = useAccess();
  if (!settled || !access) return null;

  if (access.state === "active") {
    // Subscribed via Stripe: a slim billing row. Accounts activated
    // manually have no Stripe customer and see nothing here.
    if (!access.hasBilling) return null;
    return (
      <section className="bg-white border border-line rounded-[20px] px-6 py-4 mb-6 flex flex-wrap items-center gap-3 justify-between">
        <p className="text-[14.5px] font-semibold">
          🍁 Your subscription is active
          <span className="text-ink2 font-medium"> · billed monthly in CAD</span>
        </p>
        <ManageBillingButton className="font-bold text-mblue text-[14px]" />
      </section>
    );
  }

  if (access.state === "guest") {
    return (
      <section className="bg-mblue-soft border border-mblue/30 rounded-[20px] p-6 mb-6 flex flex-wrap items-center gap-4 justify-between">
        <div>
          <h3 className="font-display font-bold text-[17px]">You&rsquo;re browsing as a guest</h3>
          <p className="text-ink2 text-[14px] mt-1">
            The first lesson of every grade is free to try. Create a free account to start your
            free month — every lesson unlocked, and progress saved on any device.
          </p>
        </div>
        <Link href="/sign-in" className="bg-mblue text-white font-bold px-5 py-2.5 rounded-[12px] text-[14px]">
          Start your free month
        </Link>
      </section>
    );
  }

  if (access.state === "trialing") {
    const ends = access.trialEndsAt
      ? new Date(access.trialEndsAt).toLocaleDateString("en-CA", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : null;
    return (
      <section className="bg-mgreen-soft border border-mgreen/30 rounded-[20px] px-6 py-4 mb-6 flex flex-wrap items-center gap-3 justify-between">
        <p className="text-[14.5px] font-semibold">
          🍁 Free trial: {access.daysLeft ?? 0} {access.daysLeft === 1 ? "day" : "days"} left
          {ends ? <span className="text-ink2 font-medium"> · ends {ends}</span> : null}
        </p>
        <Link href="/#pricing" className="font-bold text-mgreen text-[14px]">
          See plans from $19/mo →
        </Link>
      </section>
    );
  }

  // expired
  return (
    <section className="bg-gradient-to-br from-maple to-maple-deep text-white rounded-[20px] p-6 mb-6 flex flex-wrap items-center gap-4 justify-between">
      <div>
        <h3 className="font-display font-bold text-[18px]">Your free month has ended</h3>
        <p className="text-white/85 text-[14px] mt-1">
          Everything your child earned below is saved. Subscribe to a plan to continue right
          where they left off.
        </p>
      </div>
      <Link href="/#pricing" className="bg-white text-maple font-bold px-5 py-2.5 rounded-[12px] text-[14px]">
        See plans
      </Link>
    </section>
  );
}

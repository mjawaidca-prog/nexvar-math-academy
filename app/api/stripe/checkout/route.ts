import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import {
  getAccessContext,
  STUDENT_COOKIE,
  STUDENT_COOKIE_OPTIONS,
} from "@/lib/student";
import {
  getStripe,
  priceIdFor,
  type BillingPeriod,
  type PlanKey,
} from "@/lib/stripe";
import { appleManagedBlock } from "@/lib/revenuecat";

/**
 * Starts a hosted Stripe Checkout for a plan and returns its URL.
 * Accounts only — guests are sent to sign up first (their free month
 * starts there, no card needed). A parent who subscribes mid-trial keeps
 * their remaining free days: the subscription's trial_end is set to the
 * account's trial end, so the first charge lands when the free month
 * ends. House style: HTTP 200 with an ok flag, never a crash.
 */
export async function POST(req: NextRequest) {
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, reason: "stripe_unconfigured" });
  }

  let plan: PlanKey;
  let period: BillingPeriod = "monthly";
  try {
    const body = (await req.json()) as { plan?: string; period?: string };
    if (body.plan !== "student" && body.plan !== "family") {
      return NextResponse.json({ ok: false, reason: "bad_plan" });
    }
    plan = body.plan;
    if (body.period === "annual") period = "annual";
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" });
  }
  try {
    const { user, student, setCookieValue } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    // Double-billing guard (iOS IAP): an account whose live subscription
    // is managed through the App Store must not also start a Stripe
    // subscription. Checked before the generic already-subscribed
    // refusal so the parent gets copy that points at the right place.
    // An EXPIRED Apple subscription does not block — switching to web
    // billing after the App Store period ends is legitimate.
    const appleBlock = appleManagedBlock(user);
    if (appleBlock) {
      return NextResponse.json({ ok: false, ...appleBlock });
    }
    if (user.subscriptionStatus === "active" || user.subscriptionStatus === "comped") {
      return NextResponse.json({ ok: false, reason: "already_subscribed" });
    }

    // Province-aware price: the active profile's province picks the
    // currency — United States profiles check out on the USD prices,
    // everyone else on the CAD prices exactly as before.
    const price = priceIdFor(plan, period, student.province);
    if (!price) {
      return NextResponse.json({ ok: false, reason: "stripe_unconfigured" });
    }

    // One Stripe customer per account, created on first checkout.
    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email ?? undefined,
        metadata: { userId: user.id },
      });
      customerId = customer.id;
      await prisma.user.update({
        where: { id: user.id },
        data: { stripeCustomerId: customerId },
      });
    }

    const origin = new URL(req.url).origin;
    const trialEnd =
      user.trialEndsAt && user.trialEndsAt.getTime() > Date.now()
        ? Math.floor(user.trialEndsAt.getTime() / 1000)
        : undefined;

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [{ price, quantity: 1 }],
      client_reference_id: user.id,
      metadata: { userId: user.id },
      subscription_data: {
        metadata: { userId: user.id },
        ...(trialEnd ? { trial_end: trialEnd } : {}),
      },
      allow_promotion_codes: true,
      success_url: `${origin}/dashboard?subscribed=1`,
      cancel_url: `${origin}/#pricing`,
    });

    const res = NextResponse.json({ ok: true, url: session.url });
    if (setCookieValue) {
      res.cookies.set(STUDENT_COOKIE, setCookieValue, STUDENT_COOKIE_OPTIONS);
    }
    return res;
  } catch {
    return NextResponse.json({ ok: false, reason: "stripe_error" });
  }
}

import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import {
  getAccessContext,
  STUDENT_COOKIE,
  STUDENT_COOKIE_OPTIONS,
} from "@/lib/student";
import { getStripe } from "@/lib/stripe";

/**
 * Opens the hosted Stripe Customer Portal (update card, invoices, cancel)
 * for a subscribed account and returns its URL. Cancellation there takes
 * effect at period end; the subscription.deleted webhook then flips the
 * account to expired, so access matches what Stripe says.
 */
export async function POST(req: NextRequest) {
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ ok: false, reason: "stripe_unconfigured" });
  }
  try {
    const { user, setCookieValue } = await getAccessContext(req);
    if (!user) {
      return NextResponse.json({ ok: false, reason: "signup_required" });
    }
    if (!user.stripeCustomerId) {
      return NextResponse.json({ ok: false, reason: "no_subscription" });
    }
    const origin = new URL(req.url).origin;
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${origin}/dashboard`,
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

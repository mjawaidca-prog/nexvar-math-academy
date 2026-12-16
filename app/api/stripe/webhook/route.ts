import { NextResponse, type NextRequest } from "next/server";
import type Stripe from "stripe";
import { dbReady, prisma } from "@/lib/db";
import { getStripe, planForSubscription } from "@/lib/stripe";

/**
 * Stripe webhook — the one writer of subscription truth on the user row.
 * Signature-verified against STRIPE_WEBHOOK_SECRET; anything unverifiable
 * is refused with 400 so Stripe retries/alerts instead of us guessing.
 *
 * Events handled:
 * - checkout.session.completed — link the subscription to the account
 * - customer.subscription.created / updated — status, period end, and the
 *   child-profiles plan derived from the price (users.plan)
 * - customer.subscription.deleted — access ends (status → expired, plan
 *   cleared)
 * Failed payments surface as subscription "past_due" on the updated
 * event; past_due keeps access (short grace while Stripe retries the
 * card) and only a cancellation or final failure locks the account.
 */

type SubStatus = "active" | "expired" | null;

function mapStatus(stripeStatus: string): SubStatus {
  switch (stripeStatus) {
    case "active":
    case "trialing":
    case "past_due":
      return "active";
    case "canceled":
    case "unpaid":
    case "incomplete_expired":
      return "expired";
    default:
      return null; // e.g. "incomplete" — checkout not finished; no change
  }
}

function periodEndOf(sub: Stripe.Subscription): Date | null {
  const anySub = sub as unknown as {
    current_period_end?: number;
    items?: { data?: Array<{ current_period_end?: number }> };
  };
  const secs =
    anySub.items?.data?.[0]?.current_period_end ?? anySub.current_period_end;
  return typeof secs === "number" ? new Date(secs * 1000) : null;
}

async function applySubscription(
  userId: string | null,
  sub: Stripe.Subscription
): Promise<void> {
  const status = mapStatus(sub.status);
  if (!status) return;
  const customerId = typeof sub.customer === "string" ? sub.customer : null;
  // Child profiles: record which plan was bought, derived from the
  // subscription's price (monthly and annual prices map to the same
  // plan). Only overwrite when the price is one of ours — a subscription
  // for another product on the shared Stripe account must not clear or
  // invent a plan here.
  const plan = planForSubscription(sub);
  const data = {
    ...(customerId ? { stripeCustomerId: customerId } : {}),
    ...(plan ? { plan } : {}),
    stripeSubscriptionId: sub.id,
    subscriptionStatus: status,
    currentPeriodEnd: periodEndOf(sub),
    // Entitlement source (iOS IAP double-billing guards): a Stripe
    // subscription owns the account while it is live — including when
    // the parent switched here after an App Store period expired, so a
    // stale 'apple' source never points billing management at the
    // wrong store. When Stripe reports the subscription ended, the
    // source clears with it.
    entitlementSource: status === "active" ? "stripe" : null,
    ...(status === "active" ? { iapBillingIssueAt: null } : {}),
  };
  if (userId) {
    await prisma.user.update({ where: { id: userId }, data });
    return;
  }
  if (customerId) {
    await prisma.user.updateMany({
      where: { stripeCustomerId: customerId },
      data,
    });
  }
}

async function userIdForSubscription(
  sub: Stripe.Subscription
): Promise<string | null> {
  const fromMeta = sub.metadata?.userId;
  if (fromMeta) return fromMeta;
  const customerId = typeof sub.customer === "string" ? sub.customer : null;
  if (!customerId) return null;
  const user = await prisma.user.findFirst({
    where: { stripeCustomerId: customerId },
    select: { id: true },
  });
  return user?.id ?? null;
}

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret || !dbReady) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  const signature = req.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const raw = await req.text();
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId =
          session.metadata?.userId ?? session.client_reference_id ?? null;
        if (userId && typeof session.customer === "string") {
          await prisma.user.update({
            where: { id: userId },
            data: { stripeCustomerId: session.customer },
          });
        }
        if (userId && typeof session.subscription === "string") {
          const sub = await stripe.subscriptions.retrieve(session.subscription);
          await applySubscription(userId, sub);
        }
        break;
      }
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        const userId = await userIdForSubscription(sub);
        if (event.type === "customer.subscription.deleted") {
          const data = {
            subscriptionStatus: "expired",
            currentPeriodEnd: periodEndOf(sub),
            // The subscription is gone, so the plan it conferred is too.
            plan: null,
            entitlementSource: null,
          };
          // Never expire an account whose live subscription is Apple's:
          // a late Stripe deletion (the parent switched channels) must
          // not lock out App Store access. The RevenueCat webhook owns
          // expiry for those rows.
          const notAppleActive = {
            NOT: {
              entitlementSource: "apple",
              subscriptionStatus: "active",
            },
          };
          if (userId) {
            await prisma.user.updateMany({
              where: { id: userId, ...notAppleActive },
              data,
            });
          } else if (typeof sub.customer === "string") {
            await prisma.user.updateMany({
              where: { stripeCustomerId: sub.customer, ...notAppleActive },
              data,
            });
          }
        } else {
          await applySubscription(userId, sub);
        }
        break;
      }
      default:
        break; // everything else: acknowledged, not ours to act on
    }
  } catch {
    // A handler error returns 500 so Stripe retries with backoff.
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}

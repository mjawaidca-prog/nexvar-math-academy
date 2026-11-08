import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { dbReady, prisma } from "@/lib/db";
import { getStripe } from "@/lib/stripe";

/**
 * Account deletion (App Store Guideline 5.1.1(v): apps that support
 * account creation must let users delete the account from inside the
 * app; also the self-serve path our privacy policy promises).
 *
 * POST — permanently deletes the signed-in account:
 *   1. cancels the account's Stripe subscription first (so billing can
 *      never outlive the account); if that cancel fails we stop and ask
 *      the user to cancel via Manage subscription, then retry — the
 *      account is NOT deleted while billing might continue;
 *   2. deletes every child profile (Student rows cascade to progress,
 *      practice, quiz and tutor-usage rows) and the users row;
 *   3. deletes the Clerk identity.
 * The client signs the session out afterwards.
 */
export async function POST(req: NextRequest) {
  await headers();
  void req;
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }

  let clerkId: string | null = null;
  try {
    const session = await auth();
    clerkId = session.userId;
  } catch {
    clerkId = null;
  }
  if (!clerkId) {
    return NextResponse.json({ ok: false, reason: "not_signed_in" });
  }

  const user = await prisma.user.findUnique({ where: { clerkId } });

  // 1) Billing first: never leave a live subscription behind a deleted
  // account.
  if (user?.stripeSubscriptionId && user.subscriptionStatus === "active") {
    const stripe = getStripe();
    if (!stripe) {
      return NextResponse.json({ ok: false, reason: "billing_unavailable" });
    }
    try {
      await stripe.subscriptions.cancel(user.stripeSubscriptionId);
    } catch {
      return NextResponse.json({ ok: false, reason: "billing_cancel_failed" });
    }
  }

  // 2) Our data: profiles (both relations) cascade to all learning rows.
  try {
    await prisma.$transaction(async (tx) => {
      if (user) {
        await tx.student.deleteMany({
          where: { OR: [{ userId: user.id }, { parentId: user.id }] },
        });
        await tx.user.delete({ where: { id: user.id } });
      }
    });
  } catch {
    return NextResponse.json({ ok: false, reason: "delete_failed" });
  }

  // 3) The Clerk identity itself.
  try {
    const client = await clerkClient();
    await client.users.deleteUser(clerkId);
  } catch {
    // The academy's data is already gone; if the identity delete failed
    // the user can still sign in to an empty account and retry, or reach
    // us at hello@nexvarlab.com. Report honestly rather than claim done.
    return NextResponse.json({ ok: false, reason: "identity_delete_failed" });
  }

  return NextResponse.json({ ok: true });
}

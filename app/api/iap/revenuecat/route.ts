import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import {
  decideRevenueCatEvent,
  revenueCatAuthMatches,
  type RevenueCatEvent,
} from "@/lib/revenuecat";

/**
 * RevenueCat webhook — the Apple-side writer of subscription truth on
 * the user row, mirroring app/api/stripe/webhook for Stripe.
 *
 * RevenueCat verifies App Store receipts and posts lifecycle events
 * here (INITIAL_PURCHASE, RENEWAL, CANCELLATION, EXPIRATION,
 * BILLING_ISSUE, PRODUCT_CHANGE, …). The mapping from event to user-row
 * update is pure and unit-tested in lib/revenuecat.ts; this route owns
 * authentication, user lookup, and the write.
 *
 * Authentication: RevenueCat sends an Authorization header whose value
 * is configured in its dashboard; it must equal REVENUECAT_WEBHOOK_SECRET
 * (set in Vercel + the RevenueCat dashboard, never in code). Compared in
 * constant time. When the secret is unset the endpoint refuses
 * everything — in production that is a misconfiguration to fix, not a
 * state to accept events in.
 *
 * Identity: the shell logs in to RevenueCat with the Academy users.id as
 * app_user_id, so lookup is by primary key (with original_app_user_id /
 * aliases as fallbacks for RevenueCat-side merges). An event for an
 * unknown user is acknowledged with 200 and logged: RevenueCat retries
 * non-200s, and retrying an event we can never attach only buries the
 * ones we can. Genuine handler failures (DB down) return 500 so
 * RevenueCat retries with backoff. Handling is idempotent — the same
 * event applied twice writes the same values.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.REVENUECAT_WEBHOOK_SECRET;
  if (!secret) {
    // Fail closed. 503 (not 200) so RevenueCat keeps retrying while the
    // env var is fixed, instead of the event being dropped as delivered.
    console.error(
      "[revenuecat] REVENUECAT_WEBHOOK_SECRET is not set; refusing webhook"
    );
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  if (!revenueCatAuthMatches(req.headers.get("authorization"), secret)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!dbReady) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  let event: RevenueCatEvent;
  try {
    const body = (await req.json()) as { event?: RevenueCatEvent };
    if (!body.event || typeof body.event.type !== "string") {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    event = body.event;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Dashboard test events carry a sample payload for a user that does
  // not exist; acknowledge without touching the database.
  if (event.type === "TEST") {
    return NextResponse.json({ received: true, test: true });
  }

  try {
    const candidateIds = [
      event.app_user_id,
      event.original_app_user_id,
      ...(event.aliases ?? []),
    ].filter((id): id is string => typeof id === "string" && id.length > 0);

    let user = null;
    for (const id of candidateIds) {
      user = await prisma.user.findUnique({ where: { id } });
      if (user) break;
    }
    if (!user) {
      // Also try the stored RevenueCat id, in case the shell ever binds
      // a different id than the Academy user id.
      user = candidateIds.length
        ? await prisma.user.findFirst({
            where: { revenuecatAppUserId: { in: candidateIds } },
          })
        : null;
    }
    if (!user) {
      console.warn(
        `[revenuecat] ${event.type} for unknown app_user_id ` +
          `${event.app_user_id ?? "(none)"} (event ${event.id ?? "?"}); ` +
          `acknowledging without applying`
      );
      return NextResponse.json({ received: true, applied: false });
    }

    const decision = decideRevenueCatEvent(event, user);
    if (decision.action === "apply") {
      await prisma.user.update({
        where: { id: user.id },
        data: decision.update,
      });
    }
    console.info(
      `[revenuecat] ${event.type} user=${user.id} ` +
        `${decision.action}: ${decision.note}`
    );
    return NextResponse.json({
      received: true,
      applied: decision.action === "apply",
    });
  } catch (err) {
    // A handler error returns 500 so RevenueCat retries with backoff.
    console.error("[revenuecat] handler error", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

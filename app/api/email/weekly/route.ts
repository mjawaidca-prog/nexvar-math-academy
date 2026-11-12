import { headers } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { dbReady, prisma } from "@/lib/db";
import {
  buildWeeklyDigest,
  findCandidateParents,
} from "@/lib/email/digest";
import { isOptedOut, sendWeeklyEmail } from "@/lib/email/send";
import { digestSubject, renderDigestHtml } from "@/lib/email/template";

/**
 * Weekly parent progress email trigger (2026-11-11).
 *
 * Contract (called once a week by an external scheduler):
 *   GET|POST /api/email/weekly
 *   Auth: header `x-cron-secret: <CRON_SECRET>` (or ?secret=).
 *   - If CRON_SECRET is set and the caller doesn't present it → 401.
 *   - If CRON_SECRET is NOT set, the route runs in DRY-RUN ONLY:
 *     it builds and "sends" everything but delivers nothing.
 *   Real delivery additionally requires BREVO_API_KEY; without it
 *   every send is a dry-run. ?dry=1 forces dry-run even when both
 *   keys are configured.
 *
 *   Proof / single-account mode: ?email=<address> builds the digest
 *   for just that account, including children with no activity this
 *   week (forced), and — in dry-run — returns the rendered subject
 *   and HTML in the JSON as `preview`.
 *
 * Response summary: { ok, dryRun, candidates, sent, skipped }.
 * `sent` counts real sends, or would-be sends when dryRun is true.
 *
 * Idempotency: there is deliberately no sent-log table in v1 — the
 * scheduler fires this route exactly once per week, and a re-fire
 * within the same week would re-send. If a second trigger source is
 * ever added, add the sent-log first (noted in the build report).
 */

const MAX_SENDS_PER_RUN = 250; // Brevo free tier is 300/day; stay under it.

async function handle(req: NextRequest) {
  // Keeps the handler request-time (never prerendered).
  await headers();
  if (!dbReady) {
    return NextResponse.json({ ok: false, reason: "db_not_configured" });
  }

  const url = new URL(req.url);
  const cronSecret = process.env.CRON_SECRET;
  const provided =
    req.headers.get("x-cron-secret") ?? url.searchParams.get("secret");
  if (cronSecret && provided !== cronSecret) {
    return NextResponse.json(
      { ok: false, reason: "unauthorized" },
      { status: 401 },
    );
  }

  const dryRun =
    url.searchParams.get("dry") === "1" ||
    !cronSecret ||
    !process.env.BREVO_API_KEY;

  try {
    const singleEmail = url.searchParams.get("email");
    if (singleEmail) {
      const user = await prisma.user.findFirst({
        where: { email: { equals: singleEmail, mode: "insensitive" } },
        select: { id: true },
      });
      if (!user) {
        return NextResponse.json(
          { ok: false, reason: "user_not_found" },
          { status: 404 },
        );
      }
      const digest = await buildWeeklyDigest(user.id, {
        includeQuietChildren: true,
      });
      if (!digest || digest.children.length === 0) {
        return NextResponse.json({
          ok: true,
          dryRun,
          candidates: 1,
          sent: 0,
          skipped: 1,
          reason: "no_children",
        });
      }
      if (await isOptedOut(digest.email)) {
        return NextResponse.json({
          ok: true,
          dryRun,
          candidates: 1,
          sent: 0,
          skipped: 1,
          reason: "opted_out",
        });
      }
      const outcome = await sendWeeklyEmail(digest, { forceDryRun: dryRun });
      return NextResponse.json({
        ok: true,
        dryRun,
        candidates: 1,
        sent: outcome.sent || outcome.dryRun ? 1 : 0,
        skipped: outcome.sent || outcome.dryRun ? 0 : 1,
        ...(outcome.error ? { error: outcome.error } : {}),
        ...(dryRun
          ? {
              preview: {
                to: digest.email,
                subject: digestSubject(digest),
                html: renderDigestHtml(digest),
              },
            }
          : {}),
      });
    }

    // Batch mode: every parent with activity in the last 7 days.
    const candidates = await findCandidateParents();
    let sent = 0;
    let skipped = 0;
    for (const candidate of candidates) {
      if (sent >= MAX_SENDS_PER_RUN) {
        skipped++;
        continue;
      }
      if (await isOptedOut(candidate.email)) {
        skipped++;
        continue;
      }
      const digest = await buildWeeklyDigest(candidate.id);
      if (!digest || !digest.hasActivity || digest.children.length === 0) {
        skipped++;
        continue;
      }
      const outcome = await sendWeeklyEmail(digest, { forceDryRun: dryRun });
      if (outcome.sent || outcome.dryRun) sent++;
      else skipped++;
    }
    return NextResponse.json({
      ok: true,
      dryRun,
      candidates: candidates.length,
      sent,
      skipped,
    });
  } catch {
    return NextResponse.json({ ok: false, reason: "db_error" });
  }
}

export async function GET(req: NextRequest) {
  return handle(req);
}

export async function POST(req: NextRequest) {
  return handle(req);
}

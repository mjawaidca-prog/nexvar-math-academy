import type { WeeklyDigest } from "./digest";
import {
  digestSubject,
  renderDigestHtml,
  renderDigestText,
} from "./template";

/**
 * Sending for the weekly parent progress email (2026-11-11).
 *
 * Delivery is Brevo's transactional HTTPS API, sent from
 * hello@nexvarlab.com (nexvarlab.com is authenticated in Brevo).
 * The key comes from process.env.BREVO_API_KEY (set in Vercel by
 * Muhammad — never in code). When the key is absent the sender is
 * in DRY-RUN: it renders everything, logs, and makes NO network
 * call, so the whole pipeline can be proven safely before go-live.
 */

const BREVO_URL = "https://api.brevo.com/v3/smtp/email";
const SENDER = { name: "Nexvar Math Academy", email: "hello@nexvarlab.com" };

export interface SendOutcome {
  dryRun: boolean;
  sent: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Opt-out check — v1 placeholder. The footer tells parents to reply
 * to hello@nexvarlab.com to stop these updates (that inbox is
 * monitored via forwarding, and replies are honoured manually).
 * When an opt-out table lands, check it here: the route already
 * calls this for every recipient and counts a true result as
 * "skipped", so no other code changes will be needed.
 */
export async function isOptedOut(_email: string): Promise<boolean> {
  return false;
}

export async function sendWeeklyEmail(
  digest: WeeklyDigest,
  opts: { forceDryRun?: boolean } = {},
): Promise<SendOutcome> {
  const subject = digestSubject(digest);
  const html = renderDigestHtml(digest);
  const text = renderDigestText(digest);

  const apiKey = process.env.BREVO_API_KEY;
  if (opts.forceDryRun || !apiKey) {
    console.log(
      `[weekly-email] dry-run → ${digest.email} · "${subject}" · ${digest.children.length} child section(s)`,
    );
    return { dryRun: true, sent: false };
  }

  try {
    const res = await fetch(BREVO_URL, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: SENDER,
        to: [{ email: digest.email, name: digest.parentName }],
        replyTo: SENDER,
        subject,
        htmlContent: html,
        textContent: text,
      }),
    });
    if (!res.ok) {
      console.error(
        `[weekly-email] Brevo send to ${digest.email} failed: HTTP ${res.status}`,
      );
      return { dryRun: false, sent: false, error: `brevo_http_${res.status}` };
    }
    const json = (await res.json().catch(() => ({}))) as {
      messageId?: string;
    };
    return { dryRun: false, sent: true, messageId: json.messageId };
  } catch {
    console.error(`[weekly-email] Brevo send to ${digest.email} threw`);
    return { dryRun: false, sent: false, error: "brevo_network_error" };
  }
}

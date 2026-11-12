import type { ChildDigest, WeeklyDigest } from "./digest";
import { SITE_URL } from "./digest";

/**
 * Rendering for the weekly parent progress email (2026-11-11).
 * Table-based HTML with inline styles (the layout email clients
 * actually honour), academy branding (#C8392B maple band, cream
 * background), Canadian English, and a plain-text twin.
 */

const RED = "#C8392B";
const CREAM = "#FBF7F1";
const INK = "#2B2118";
const MUTED = "#7A6A5C";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

function weekLabel(digest: WeeklyDigest): string {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    month: "short",
    day: "numeric",
  });
  const start = fmt.format(new Date(digest.weekStart));
  const end = fmt.format(new Date(digest.weekEnd));
  return `${start} – ${end}`;
}

/** The child with the most activity this week (first child on ties). */
function leadChild(digest: WeeklyDigest): ChildDigest | null {
  let best: ChildDigest | null = null;
  let bestScore = -1;
  for (const c of digest.children) {
    const score =
      c.completedThisWeek + c.masteredThisWeek + c.quizzesPassedThisWeek;
    if (score > bestScore) {
      best = c;
      bestScore = score;
    }
  }
  return best;
}

export function digestSubject(digest: WeeklyDigest): string {
  const lead = leadChild(digest);
  if (!lead) return "Your family's math week";
  if (digest.children.length > 1) {
    const done = digest.children.reduce((n, c) => n + c.completedThisWeek, 0);
    const mastered = digest.children.reduce(
      (n, c) => n + c.masteredThisWeek,
      0,
    );
    return mastered > 0
      ? `Your family's math week: ${plural(done, "lesson")} done, ${plural(mastered, "lesson")} mastered`
      : `Your family's math week: ${plural(done, "lesson")} done`;
  }
  const name = lead.name;
  if (lead.masteredThisWeek > 0) {
    return `${name}'s math week: ${plural(lead.completedThisWeek, "lesson")} done, ${plural(lead.masteredThisWeek, "lesson")} mastered`;
  }
  if (lead.completedThisWeek > 0) {
    return `${name}'s math week: ${plural(lead.completedThisWeek, "lesson")} done`;
  }
  if (lead.quizzesPassedThisWeek > 0) {
    return `${name}'s math week: ${plural(lead.quizzesPassedThisWeek, "quiz")} passed`;
  }
  return `${name}'s math week`;
}

function statLine(label: string, value: string): string {
  return `<tr>
    <td style="padding:3px 0;color:${MUTED};font-size:14px;">${esc(label)}</td>
    <td style="padding:3px 0;color:${INK};font-size:14px;font-weight:600;text-align:right;">${esc(value)}</td>
  </tr>`;
}

function childSectionHtml(child: ChildDigest): string {
  const titles =
    child.completedTitles.length > 0
      ? `<p style="margin:8px 0 0 0;color:${INK};font-size:14px;line-height:1.5;">Finished this week: ${child.completedTitles
          .map((t) => esc(t))
          .join(" · ")}</p>`
      : "";
  const next = child.nextStep
    ? `<p style="margin:10px 0 0 0;font-size:14px;line-height:1.5;color:${INK};">Suggested next step: <a href="${esc(child.nextStep.url)}" style="color:${RED};font-weight:600;text-decoration:none;">${esc(child.nextStep.title)}</a></p>`
    : "";
  return `<tr><td style="padding:0 24px 16px 24px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid #EFE6DA;border-radius:10px;">
      <tr><td style="padding:18px 20px 14px 20px;">
        <p style="margin:0;color:${INK};font-size:17px;font-weight:700;">${esc(child.name)} <span style="color:${MUTED};font-size:13px;font-weight:400;">· ${esc(child.gradeLabel)}</span></p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;">
          ${statLine("Lessons finished this week", String(child.completedThisWeek))}
          ${statLine("Lessons mastered this week", String(child.masteredThisWeek))}
          ${statLine("Quizzes passed this week", String(child.quizzesPassedThisWeek))}
          ${statLine("Lessons mastered in total", String(child.totalMastered))}
          ${statLine("XP (all time)", String(child.xpTotal))}
        </table>
        ${titles}
        ${next}
      </td></tr>
    </table>
  </td></tr>`;
}

export function renderDigestHtml(digest: WeeklyDigest): string {
  const firstName = esc(digest.parentName.split(" ")[0] || "there");
  const sections = digest.children.map(childSectionHtml).join("\n");
  return `<!DOCTYPE html>
<html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;padding:0;background:${CREAM};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CREAM};padding:24px 0;">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
      <tr><td style="background:${RED};border-radius:10px 10px 0 0;padding:20px 24px;">
        <p style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">Nexvar Math Academy</p>
        <p style="margin:4px 0 0 0;color:#F6D9D3;font-size:13px;">Weekly progress · ${esc(weekLabel(digest))}</p>
      </td></tr>
      <tr><td style="padding:20px 24px 4px 24px;">
        <p style="margin:0;color:${INK};font-size:15px;line-height:1.55;">Hi ${firstName} — here's what your family accomplished in math this week.</p>
      </td></tr>
      ${sections}
      <tr><td align="center" style="padding:4px 24px 8px 24px;">
        <a href="${SITE_URL}/dashboard" style="display:inline-block;background:${RED};color:#ffffff;font-size:15px;font-weight:600;text-decoration:none;padding:12px 26px;border-radius:8px;">See the full report</a>
      </td></tr>
      <tr><td style="padding:12px 24px 24px 24px;">
        <p style="margin:0;color:${MUTED};font-size:12px;line-height:1.6;text-align:center;">You're receiving this because you have a Nexvar Math Academy account.<br>
        Nexvar Lab Inc., Calgary, Alberta<br>
        Reply to this email to stop these updates.</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

function childSectionText(child: ChildDigest): string {
  const lines = [
    `${child.name} · ${child.gradeLabel}`,
    `  Lessons finished this week: ${child.completedThisWeek}`,
    `  Lessons mastered this week: ${child.masteredThisWeek}`,
    `  Quizzes passed this week: ${child.quizzesPassedThisWeek}`,
    `  Lessons mastered in total: ${child.totalMastered}`,
    `  XP (all time): ${child.xpTotal}`,
  ];
  if (child.completedTitles.length > 0) {
    lines.push(`  Finished this week: ${child.completedTitles.join(" · ")}`);
  }
  if (child.nextStep) {
    lines.push(`  Suggested next step: ${child.nextStep.title} — ${child.nextStep.url}`);
  }
  return lines.join("\n");
}

export function renderDigestText(digest: WeeklyDigest): string {
  const firstName = digest.parentName.split(" ")[0] || "there";
  return [
    `Nexvar Math Academy — Weekly progress (${weekLabel(digest)})`,
    ``,
    `Hi ${firstName} — here's what your family accomplished in math this week.`,
    ``,
    digest.children.map(childSectionText).join("\n\n"),
    ``,
    `See the full report: ${SITE_URL}/dashboard`,
    ``,
    `You're receiving this because you have a Nexvar Math Academy account.`,
    `Nexvar Lab Inc., Calgary, Alberta`,
    `Reply to this email to stop these updates.`,
  ].join("\n");
}

import { prisma } from "@/lib/db";
import { gradeLabelOfUnit, unitOf } from "@/lib/curriculum";

/**
 * Mastery certificates (upgrade plan follow-on, 2026-11-11).
 *
 * EARNING RULE: a unit certificate is earned when the student has a
 * PASSING quiz result for that unit — Quiz A or Quiz B, passed = true.
 * The quiz pass is the academy's unit-completion signal: the quiz POST
 * route is account-gated and records `passed`, and the teacher report
 * (lib/report.ts) counts passed quiz rows the same way. The
 * certificate's date is the FIRST passing result's date.
 *
 * Why not buildProgressSummary (GET /api/progress)? That summary is a
 * dashboard display shape: it collapses quiz results to the LATEST
 * attempt per (unit, form). It cannot answer "was this unit ever
 * passed, and when first" — a later failed retake would hide an earned
 * pass, and the first-pass date is lost. So this module reads
 * quiz_results directly (the same table the summary is built from),
 * taking the earliest passing row per unit.
 */
export interface EarnedCertificate {
  unitSlug: string;
  unitTitle: string;
  gradeLabel: string;
  outcome: string;
  badge: string;
  form: string;
  scorePct: number;
  /** ISO timestamp of the first passing quiz result for the unit. */
  earnedAt: string;
}

/** Every certificate the student has earned, most recently earned first. */
export async function certificatesForStudent(
  studentId: string
): Promise<EarnedCertificate[]> {
  const rows = await prisma.quizResult.findMany({
    where: { studentId, passed: true },
    orderBy: { createdAt: "asc" },
  });
  const byUnit = new Map<string, EarnedCertificate>();
  for (const row of rows) {
    if (byUnit.has(row.unitSlug)) continue; // earliest pass wins
    const unit = unitOf(row.unitSlug);
    if (!unit) continue; // a quiz for a unit no longer in the registry
    byUnit.set(row.unitSlug, {
      unitSlug: row.unitSlug,
      unitTitle: unit.title,
      gradeLabel: gradeLabelOfUnit(row.unitSlug) ?? "",
      outcome: unit.outcome,
      badge: unit.badge,
      form: row.form,
      scorePct: row.scorePct,
      earnedAt: row.createdAt.toISOString(),
    });
  }
  return [...byUnit.values()].sort((a, b) =>
    b.earnedAt.localeCompare(a.earnedAt)
  );
}

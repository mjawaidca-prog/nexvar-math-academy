import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import { CURRICULUM } from "@/lib/curriculum";
import { worksheetSummaries } from "@/lib/worksheets";

export const metadata: Metadata = {
  title: "Printable Worksheets — Nexvar Math Academy",
  description:
    "One printable worksheet per unit — 123 worksheets across Grades 1–10, built from each unit's own practice questions, with an answer key for parents and teachers.",
};

/**
 * Printable worksheets index (upgrade plan v2, item 2): every unit in
 * the registry, grouped by grade, each with its worksheet print page.
 * The list itself is public (like the curriculum map); printing a
 * worksheet is gated to signed-in accounts on the print page.
 */
export default function WorksheetsIndexPage() {
  const summaries = new Map(
    worksheetSummaries().map((s) => [s.unitId, s.questionCount])
  );
  const totalUnits = CURRICULUM.reduce((n, g) => n + g.units.length, 0);

  return (
    <AppShell title="Printable Worksheets">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          A printable worksheet for every unit
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {totalUnits} worksheets across Grades 1–10 — one per unit, built
          from the same practice questions your child sees online, drawn
          evenly from every lesson in the unit. Each printout ends with an
          answer key for parents and teachers. Browsing the list is open to
          everyone; printing a worksheet needs a free account — your first
          month is free, no card needed.
        </p>
      </div>

      <div className="space-y-10">
        {CURRICULUM.map((grade) => (
          <section key={grade.label}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length} units
              </span>
            </h3>
            <div className="grid gap-3.5 mt-3.5 md:grid-cols-2">
              {grade.units.map((unit) => (
                <div
                  key={unit.unitId}
                  className="bg-white border border-line rounded-[16px] px-5 py-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="font-display font-bold text-[16px]">
                      {unit.unitId.toUpperCase()} · {unit.title}
                    </div>
                    <div className="text-ink3 text-[13px] font-semibold mt-0.5">
                      Outcome {unit.outcome} · {unit.lessons.length} lessons ·{" "}
                      {summaries.get(unit.unitId) ?? 0} questions + answer key
                    </div>
                  </div>
                  <Link
                    href={`/worksheets/${unit.unitId}`}
                    className="shrink-0 bg-maple-soft text-maple font-bold text-[13.5px] px-3.5 py-2 rounded-[10px]"
                  >
                    Print →
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Worksheets print the academy&rsquo;s questions exactly as they
        appear in online practice — nothing retyped, nothing changed — so
        paper homework and on-screen practice always match.
      </p>
    </AppShell>
  );
}

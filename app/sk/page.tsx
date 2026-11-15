import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import SkProfileNote from "@/components/SkProfileNote";
import { SK_CATALOGUE, skOutcomeDisplayText } from "@/lib/sk";

export const metadata: Metadata = {
  title: "Saskatchewan Catalogue — Nexvar Math Academy",
  description:
    "The Nexvar Math Academy catalogue in Saskatchewan order: lessons grouped by SK outcome strand for Grades 1–9, plus the Foundations of Mathematics and Pre-calculus 10 and Workplace and Apprenticeship Mathematics 10 pathways.",
};

/**
 * Profile-facing SK catalogue (SK-0 machinery): grades/pathways →
 * outcome strands (Grades 1–9) or outcomes (Grade 10 pathways) →
 * lessons. Lessons open on the /sk routes; progress is keyed by
 * lesson id, so a child who switches provinces keeps every bit of
 * progress. Saskatchewan opens band by band — see lib/provinces.ts.
 */
export default function SKCataloguePage() {
  const total = SK_CATALOGUE.reduce((n, g) => n + g.lessonCount, 0);
  return (
    <AppShell title="Saskatchewan Catalogue">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Mathematics in Saskatchewan order
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {total} lessons organised the way Saskatchewan teaches them —
          mapped to Saskatchewan&rsquo;s own math outcomes, grouped by
          outcome strand, with Grade 10 organised as the two courses
          SK schools run: Foundations of Mathematics and Pre-calculus
          10, and Workplace and Apprenticeship Mathematics 10. Where
          the curricula agree, the lesson is the same lesson, so a
          child who switches provinces keeps every bit of progress.
        </p>
      </div>

      <SkProfileNote />

      <div className="space-y-10">
        {SK_CATALOGUE.map((grade) => (
          <section key={grade.grade}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length}{" "}
                {grade.grade.startsWith("10-") ? "outcomes" : "strands"} ·{" "}
                {grade.lessonCount} lessons
              </span>
            </h3>
            <div className="grid gap-3.5 mt-3.5 md:grid-cols-2">
              {grade.units.map((unit) => (
                <details
                  key={unit.group}
                  className="bg-white border border-line rounded-[16px] px-5 py-4"
                >
                  <summary className="cursor-pointer">
                    <span className="font-display font-bold text-[16px]">
                      {unit.title}
                    </span>
                    <span className="block text-ink3 text-[13px] font-semibold mt-0.5">
                      {unit.outcomeText
                        ? `${skOutcomeDisplayText(unit.outcomeText)} · `
                        : ""}
                      {unit.lessons.length} lessons
                    </span>
                  </summary>
                  <ol className="mt-3 space-y-1.5">
                    {unit.lessons.map((lesson) => (
                      <li key={lesson.id} className="text-[13.5px]">
                        <Link
                          href={lesson.href}
                          className="font-semibold text-maple-deep hover:underline"
                        >
                          {lesson.code}
                        </Link>{" "}
                        <span className="text-ink2 font-medium">{lesson.title}</span>
                        <span className="text-ink3 font-medium">
                          {" "}
                          · SK {lesson.codes.join(", ")} · from {lesson.sourceGrade}
                        </span>
                        {lesson.skOnly && (
                          <span className="text-mblue font-semibold"> · SK lesson</span>
                        )}
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Looking for the public, outcome-by-outcome map?{" "}
        <Link href="/curriculum/sk" className="text-maple-deep font-bold hover:underline">
          See the SK Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

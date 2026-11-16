import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import MbProfileNote from "@/components/MbProfileNote";
import { MB_CATALOGUE } from "@/lib/mb";

export const metadata: Metadata = {
  title: "Manitoba Catalogue — Nexvar Math Academy",
  description:
    "The Nexvar Math Academy catalogue in Manitoba order: lessons grouped by strand for Grades 1–9 (Grade 9 is Mathematics 10F), plus the two Grade 10 courses, Essential Mathematics (20S) and Introduction to Applied and Pre-Calculus Mathematics (20S).",
};

/**
 * Profile-facing MB catalogue (MB-0 machinery): grades/courses →
 * strands → lessons. Lessons open on the /mb routes; progress is
 * keyed by lesson id, so a child who switches provinces keeps every
 * bit of progress. Manitoba opens band by band — see
 * lib/provinces.ts.
 */
export default function MBCataloguePage() {
  const total = MB_CATALOGUE.reduce((n, g) => n + g.lessonCount, 0);
  return (
    <AppShell title="Manitoba Catalogue">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Mathematics in Manitoba order
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {total} lessons organised the way Manitoba teaches them —
          mapped to Manitoba&rsquo;s own outcomes, grouped by
          strand, with Grade 9 as the single compulsory course
          (Mathematics 10F) and Grade 10 organised as the two
          courses Manitoba schools run: Essential Mathematics (20S)
          and Introduction to Applied and Pre-Calculus Mathematics
          (20S). Where the curricula agree, the lesson is the same
          lesson, so a child who switches provinces keeps every bit
          of progress.
        </p>
      </div>

      <MbProfileNote />

      <div className="space-y-10">
        {MB_CATALOGUE.map((grade) => (
          <section key={grade.grade}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length}{" "}
                {grade.units.length === 1 ? "strand" : "strands"} ·{" "}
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
                          · MB {lesson.codes.join(", ")} · from {lesson.sourceGrade}
                        </span>
                        {lesson.mbOnly && (
                          <span className="text-mblue font-semibold"> · MB lesson</span>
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
        <Link href="/curriculum/mb" className="text-maple-deep font-bold hover:underline">
          See the MB Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

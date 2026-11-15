import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import BcProfileNote from "@/components/BcProfileNote";
import { BC_CATALOGUE } from "@/lib/bc";

export const metadata: Metadata = {
  title: "British Columbia Catalogue — Nexvar Math Academy",
  description:
    "The Nexvar Math Academy catalogue in BC order: lessons grouped by BC Content statement for Grades 1–10, including Foundations of Mathematics and Pre-Calculus 10 and Workplace Mathematics 10.",
};

/**
 * Profile-facing BC catalogue (BC-0 machinery): grades → BC units
 * (Content statements) → lessons. Shared lessons link to their
 * canonical lesson pages (one lesson, one progress record); BC-only
 * lessons link to the generic /bc routes and show their unit quiz.
 */
export default function BCataloguePage() {
  const total = BC_CATALOGUE.reduce((n, g) => n + g.lessonCount, 0);
  return (
    <AppShell title="British Columbia Catalogue">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Mathematics in BC order
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {total} lessons organised the way British Columbia teaches
          them — grouped under the BC Content statement each one serves.
          Where Alberta and BC agree, the lesson is the same lesson, so
          a child who switches provinces keeps every bit of progress.
        </p>
      </div>

      <BcProfileNote />

      <div className="space-y-10">
        {BC_CATALOGUE.map((grade) => (
          <section key={grade.grade}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length} units · {grade.lessonCount} lessons
              </span>
            </h3>
            <div className="grid gap-3.5 mt-3.5 md:grid-cols-2">
              {grade.units.map((unit) => (
                <details
                  key={unit.statement}
                  className="bg-white border border-line rounded-[16px] px-5 py-4"
                >
                  <summary className="cursor-pointer">
                    <span className="font-display font-bold text-[16px]">
                      {unit.title}
                    </span>
                    <span className="block text-ink3 text-[13px] font-semibold mt-0.5">
                      BC Content: {unit.statement} · {unit.lessons.length} lessons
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
                        {lesson.bcOnly ? (
                          <span className="text-mblue font-semibold"> · BC lesson</span>
                        ) : (
                          <span className="text-ink3 font-medium">
                            {" "}
                            · from {lesson.sourceGrade}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                  {unit.quizHref && (
                    <p className="mt-3">
                      <Link
                        href={unit.quizHref}
                        className="font-semibold text-[13.5px] text-maple-deep hover:underline"
                      >
                        Take this unit&rsquo;s quiz →
                      </Link>
                    </p>
                  )}
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Looking for the public, statement-by-statement map?{" "}
        <Link href="/curriculum/bc" className="text-maple-deep font-bold hover:underline">
          See the BC Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

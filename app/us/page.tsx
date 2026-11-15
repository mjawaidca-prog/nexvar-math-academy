import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";
import UsProfileNote from "@/components/UsProfileNote";
import { US_CATALOGUE, US_ENRICHMENT } from "@/lib/us";

export const metadata: Metadata = {
  title: "United States Catalogue — Nexvar Math Academy",
  description:
    "The Nexvar Math Academy catalogue in US order: lessons grouped by Common Core domain for Grades 1–8, plus Algebra I and Geometry courses.",
};

/**
 * Profile-facing US catalogue (US-0 machinery): grades/courses → CCSS
 * domains → lessons. Lessons open on the /us routes, the region-aware
 * rendering path (US text variants resolve there); progress is keyed
 * by lesson id, so a child who switches regions keeps every bit of
 * progress. The US region opens band by band — see lib/provinces.ts.
 */
export default function USCataloguePage() {
  const total = US_CATALOGUE.reduce((n, g) => n + g.lessonCount, 0);
  return (
    <AppShell title="United States Catalogue">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          Mathematics in US order
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {total} lessons organised the way the United States teaches
          them — built on the Common Core math standards, grouped under
          the standard domain each one serves, with high school
          organised as the courses US schools run: Algebra I and
          Geometry. Where the curricula agree, the lesson is the same
          lesson, so a child who switches regions keeps every bit of
          progress.
        </p>
      </div>

      <UsProfileNote />

      <div className="space-y-10">
        {US_CATALOGUE.map((grade) => (
          <section key={grade.grade}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length} domains · {grade.lessonCount} lessons
              </span>
            </h3>
            <div className="grid gap-3.5 mt-3.5 md:grid-cols-2">
              {grade.units.map((unit) => (
                <details
                  key={unit.domain}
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
                          · CCSS {lesson.codes.join(", ")} · from {lesson.sourceGrade}
                        </span>
                      </li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      {US_ENRICHMENT.map((section) => (
        <section key={section.id} className="mt-12">
          <h3 className="font-display font-extrabold text-[21px]">
            {section.title}
          </h3>
          <p className="text-ink2 text-[14.5px] leading-relaxed mt-2 max-w-[760px]">
            {section.blurb}
          </p>
          <ol className="mt-3.5 space-y-1.5 bg-white border border-line rounded-[16px] px-5 py-4 max-w-[760px]">
            {section.lessons.map((lesson) => (
              <li key={lesson.id} className="text-[13.5px]">
                <Link
                  href={lesson.href}
                  className="font-semibold text-maple-deep hover:underline"
                >
                  {lesson.code}
                </Link>{" "}
                <span className="text-ink2 font-medium">{lesson.title}</span>
                <span className="text-ink3 font-medium"> · enrichment</span>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Looking for the public, standard-by-standard map?{" "}
        <Link href="/curriculum/us" className="text-maple-deep font-bold hover:underline">
          See the US Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import Link from "next/link";
import {
  US_CATALOGUE_COUNT,
  US_HELD_COUNT,
  US_ONLY_COUNT,
  US_PLACED_COUNT,
  US_STANDARDS_MAP,
  usGradeView,
} from "@/lib/us";

export const metadata: Metadata = {
  title: "US Curriculum Map — Nexvar Math Academy",
  description:
    "Nexvar Math Academy mapped standard-by-standard to the US Common Core math standards, Grades 1–8 plus Algebra I and Geometry: which standards our lessons serve, and which are in development.",
};

/**
 * The public US curriculum map: every Common Core standard our
 * mapping audit assessed for Grades 1–8 and the Algebra I / Geometry
 * courses, with the number of Academy lessons serving it. Standards
 * with no lessons yet are shown honestly as in development — the
 * mapping was audited standard by standard against the published
 * Common Core State Standards for Mathematics (2026-11-15). Lesson
 * counts are derived from the audited placements, so a standard the
 * audit listed as a gap still shows its lessons when re-placed
 * lessons from another grade serve it here.
 */
export default function USCurriculumPage() {
  const inDevelopment = US_STANDARDS_MAP.reduce(
    (n, g) => n + g.inDevelopmentCount,
    0,
  );
  return (
    <AppShell title="US Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The Common Core math standards, standard by standard
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          We mapped our catalogue against the Common Core State
          Standards for Mathematics one standard at a time:{" "}
          {US_PLACED_COUNT + US_ONLY_COUNT} of our {624 + US_ONLY_COUNT}{" "}
          lessons serve a Common Core
          standard — most in the same grade the standard names, some
          re-placed to the grade where the standard puts them.{" "}
          {US_CATALOGUE_COUNT} of those lessons are in the US catalogue
          below; {US_HELD_COUNT} Algebra II lessons are held for a
          later phase. Below is the whole map, including the{" "}
          {inDevelopment} standards whose lessons are still in
          development. Nothing here is claimed until it is built and
          checked.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          One national map, on purpose: the Academy&rsquo;s US
          catalogue is built on the Common Core standards — the
          reference most states use in some form — rather than fifty
          state variants. In states whose own standards differ, most
          topics still land in the same grade; a few sit a grade off.
          High school follows the US course structure: Algebra I,
          then Geometry. Algebra II and Kindergarten are not part of
          this map yet.
        </p>
      </div>

      <div className="space-y-10">
        {US_STANDARDS_MAP.map((grade) => {
          const view = usGradeView(grade.grade);
          return (
            <section key={grade.grade}>
              <h3 className="font-display font-extrabold text-[21px]">
                {grade.label}
                <span className="text-ink3 text-[14px] font-bold">
                  {" "}
                  · {view?.lessonCount ?? 0} lessons mapped ·{" "}
                  {grade.standardCount} standards assessed
                </span>
              </h3>
              {grade.domains.map((d) => (
                <div key={d.domain} className="mt-4">
                  <h4 className="font-display font-bold text-[15px] text-ink2">
                    {d.domain}
                  </h4>
                  <div className="grid gap-3 mt-2.5 md:grid-cols-2">
                    {d.standards.map((s) => (
                      <div
                        key={s.code}
                        className="bg-white border border-line rounded-[14px] px-5 py-3.5 flex items-baseline justify-between gap-3"
                      >
                        <span className="font-semibold text-[14.5px]">
                          {s.code}
                          {s.text ? (
                            <span className="block text-ink2 font-medium text-[13px] mt-0.5">
                              {s.text}
                            </span>
                          ) : null}
                          {s.partial ? (
                            <span className="block text-ink3 font-medium text-[12.5px] mt-0.5">
                              Part of a standard whose other parts are taught — this part is still to come.
                            </span>
                          ) : null}
                        </span>
                        {s.lessons > 0 ? (
                          <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                            {s.lessons} {s.lessons === 1 ? "lesson" : "lessons"}
                          </span>
                        ) : (
                          <span className="bg-gold-soft text-ink2 text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                            In development
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          );
        })}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        US enrolment opens grade band by grade band as each band&rsquo;s
        lessons pass the same checks as our Canadian catalogues.
        Teaching in the US?{" "}
        <Link href="/teach" className="text-maple-deep font-bold hover:underline">
          Teacher accounts are free →
        </Link>{" "}
        · Compare with the{" "}
        <Link href="/curriculum" className="text-maple-deep font-bold hover:underline">
          Alberta Curriculum Map →
        </Link>{" "}
        or the{" "}
        <Link href="/curriculum/bc" className="text-maple-deep font-bold hover:underline">
          BC Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

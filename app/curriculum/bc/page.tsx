import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import Link from "next/link";
import { BC_CATALOGUE, BC_PLACED_COUNT, bcStatementLessonCount } from "@/lib/bc";
import { BC_STATEMENT_ORDER } from "@/lib/bc-placements";

export const metadata: Metadata = {
  title: "BC Curriculum Map — Nexvar Math Academy",
  description:
    "Nexvar Math Academy mapped statement-by-statement to the British Columbia math curriculum, Grades 1–10: which BC Content statements our lessons serve, and which are in development.",
};

/**
 * The public BC curriculum map: every BC Content statement for
 * Grades 1–10 (in official order) with the number of Academy lessons
 * serving it. Statements with no lessons yet are shown honestly as
 * in development — the mapping itself was audited statement by
 * statement against the published BC curriculum (2026-11-14).
 */
export default function BCCurriculumPage() {
  return (
    <AppShell title="BC Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The BC math curriculum, statement by statement
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          We mapped our catalogue against British Columbia&rsquo;s
          published Content statements one by one: {BC_PLACED_COUNT} of
          our 604 lessons serve a BC statement — most in the same grade
          BC teaches them, some re-placed to the grade where BC puts
          them. Below is the whole map, including the statements whose
          lessons are still in development. Nothing here is claimed
          until it is built and checked.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          BC frames mathematics through Big Ideas and curricular
          competencies — reasoning, problem solving, communicating, and
          connecting — and its published examples weave in First
          Peoples perspectives and ways of knowing. Our BC catalogue
          carries that framing: lessons sit under the Content
          statements above, and lessons written for BC are authored
          with Canadian contexts and those perspectives in view.
        </p>
      </div>

      <div className="space-y-10">
        {BC_CATALOGUE.map((grade) => {
          const statements = BC_STATEMENT_ORDER[grade.grade] ?? [];
          return (
            <section key={grade.grade}>
              <h3 className="font-display font-extrabold text-[21px]">
                {grade.label}
                <span className="text-ink3 text-[14px] font-bold">
                  {" "}
                  · {grade.lessonCount} lessons mapped
                </span>
              </h3>
              <div className="grid gap-3 mt-3.5 md:grid-cols-2">
                {statements.map((statement) => {
                  const n = bcStatementLessonCount(grade.grade, statement);
                  return (
                    <div
                      key={statement}
                      className="bg-white border border-line rounded-[14px] px-5 py-3.5 flex items-baseline justify-between gap-3"
                    >
                      <span className="font-semibold text-[14.5px]">{statement}</span>
                      {n > 0 ? (
                        <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                          {n} {n === 1 ? "lesson" : "lessons"}
                        </span>
                      ) : (
                        <span className="bg-gold-soft text-ink2 text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                          In development
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        BC enrolment opens grade band by grade band as each band&rsquo;s
        lessons pass the same checks as our Alberta catalogue. Teaching
        in BC?{" "}
        <Link href="/teach" className="text-maple-deep font-bold hover:underline">
          Teacher accounts are free →
        </Link>{" "}
        · Compare with the{" "}
        <Link href="/curriculum" className="text-maple-deep font-bold hover:underline">
          Alberta Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

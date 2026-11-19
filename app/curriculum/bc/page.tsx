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
          BC frames mathematics through Big Ideas and four Curricular
          Competencies — Reasoning and modelling, Understanding and
          solving, Communicating and representing, and Connecting and
          reflecting — and its published examples weave in First
          Peoples perspectives and ways of knowing. As in BC&rsquo;s
          own curriculum, the competencies are processes students
          develop through the Content, not separate topics with
          lessons of their own: the map below lists the Content
          statements, and the next section sets out how each
          competency is practiced inside our lessons. Lessons written
          for BC are authored with Canadian contexts and those
          perspectives in view.
        </p>
      </div>

      <section className="mb-10 max-w-[860px]">
        <h3 className="font-display font-extrabold text-[21px]">
          How the Curricular Competencies are addressed
        </h3>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          BC&rsquo;s competencies are developed through the Content
          rather than taught as separate lessons, so they do not
          appear as lines in the map that follows. Here is how each
          one is practiced in the Academy:
        </p>
        <div className="grid gap-3 mt-3.5 md:grid-cols-2">
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Reasoning and modelling
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Students learn to think mathematically, not only to
              produce answers. Lessons teach explicit strategies and
              pattern work, and problems are modelled with bar models
              and number lines before they are solved. Scored practice
              includes an error-analysis question, where students find
              and explain the mistake in a worked solution — reasoning
              about the mathematics itself.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Understanding and solving
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Every lesson opens with a Watch &amp; Learn video and a
              worked example, then moves through a paired problem and
              steps that gradually fade into independent work. Practice
              and both unit quizzes (Quiz A and Quiz B) include
              multi-step and real-world problems, and when a student is
              stuck, help arrives as a three-rung hint ladder — an
              orienting question, a representation, then a fuller
              nudge — so the solving stays the student&rsquo;s own.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Communicating and representing
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Mathematics is shown in more than one form: bar models
              and number lines in every lesson, and tables and graphs
              wherever the content calls for them. Each lesson names
              its mathematical vocabulary, and a self-explanation step
              asks students to put their reasoning into words. Maple,
              our AI tutor, continues that conversation — it guides
              with hints instead of answers, so students practise
              explaining their thinking as they go.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Connecting and reflecting
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Problems are set in real-world contexts — money,
              measurement, and everyday decisions — and each unit
              builds on the concepts before it, so students keep
              meeting earlier ideas in new settings. A Review round
              brings back the questions a student missed, and a
              printable worksheet for every unit gives space to
              revisit the work on paper.
            </p>
          </div>
        </div>
      </section>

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

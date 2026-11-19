import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import Link from "next/link";
import {
  MB_CATALOGUE,
  MB_COVERAGE,
  MB_PLACED_COUNT,
} from "@/lib/mb";

export const metadata: Metadata = {
  title: "MB Curriculum Map — Nexvar Math Academy",
  description:
    "Nexvar Math Academy mapped outcome-by-outcome to the Manitoba math curriculum, Grades 1–10: which Manitoba outcomes our lessons serve, and which are in development.",
};

/**
 * The public MB curriculum map: every Manitoba math outcome for
 * Grades 1–10 (in official order) with the number of Academy
 * lessons serving it. Outcomes with no lessons yet are shown
 * honestly as in development — the mapping itself was audited
 * outcome by outcome against Manitoba's published Curriculum
 * Framework of Outcomes (2026-11-16). Kindergarten is reported
 * separately in Manitoba's framework and out of scope: the
 * Academy starts at Grade 1.
 */
export default function MBCurriculumPage() {
  const totalOutcomes = MB_COVERAGE.reduce((n, g) => n + g.outcomeCount, 0);
  const inDevelopment = MB_COVERAGE.reduce((n, g) => n + g.inDevelopmentCount, 0);
  return (
    <AppShell title="MB Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The Manitoba math curriculum, outcome by outcome
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          We mapped our catalogue against Manitoba&rsquo;s published
          outcomes one by one: {MB_PLACED_COUNT} of our 737
          lessons serve a Manitoba outcome — most in the same
          grade Manitoba teaches them, some re-placed to the grade
          or course where Manitoba puts them. Manitoba shares the
          western provinces&rsquo; framework lineage, so the
          outcomes will look familiar:{" "}
          {totalOutcomes - inDevelopment} of {totalOutcomes} Manitoba
          outcomes in Grades 1–10 already have lessons. Below is
          the whole map, including the outcomes whose lessons are
          still in development. Nothing here is claimed until it is
          built and checked.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          A few outcomes marked in development are already touched
          inside lessons written for neighbouring outcomes — they
          stay listed as in development until they have lessons of
          their own. Manitoba Kindergarten is out of scope — the
          Academy starts at Grade 1.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          Manitoba&rsquo;s framework also names seven Mathematical
          Processes that run through every outcome — Communication;
          Connections; Mental Mathematics and Estimation; Problem
          Solving; Reasoning; Technology; and Visualization. The
          processes are ways of working, not outcomes of their own,
          so they are not lines in the map below; the next section
          sets out how each one is practiced inside our lessons.
        </p>
      </div>

      <section className="mb-10 max-w-[860px]">
        <h3 className="font-display font-extrabold text-[21px]">
          How the Mathematical Processes are addressed
        </h3>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          Manitoba&rsquo;s processes describe how students work with
          mathematics across every outcome. They are developed inside
          lessons rather than taught as separate topics:
        </p>
        <div className="grid gap-3 mt-3.5 md:grid-cols-2">
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Communication
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Each lesson names its mathematical vocabulary, and a
              self-explanation step asks students to put their
              reasoning into words. Maple, our AI tutor, continues
              that conversation — it guides with hints instead of
              answers, so students practise explaining their thinking
              as they go.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Connections
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Problems are set in real-world contexts — money,
              measurement, and everyday decisions — and each unit
              builds on the concepts before it. A Review round brings
              back the questions a student missed, so earlier learning
              keeps connecting to what comes next.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Mental Mathematics and Estimation
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Mental-math strategies and estimation are taught as
              lesson content across the grades, and strategy work runs
              through practice, so students learn to compute — and to
              judge whether an answer is reasonable — in their heads
              as well as on paper.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Problem Solving
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Practice and both unit quizzes (Quiz A and Quiz B)
              include multi-step and real-world problems. Every lesson
              moves from a worked example through a paired problem and
              steps that gradually fade into independent solving, and
              help arrives as a three-rung hint ladder, so the solving
              stays the student&rsquo;s own.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Reasoning
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Lessons teach explicit strategies and pattern work, and
              scored practice includes an error-analysis question,
              where students find and explain the mistake in a worked
              solution — reasoning about the mathematics itself, not
              only producing answers.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Technology
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              The Academy itself is the technology: interactive
              lessons with on-screen models, a Watch &amp; Learn video
              opening every lesson, and Maple, an AI tutor students
              can question as they work — digital tools used in the
              service of learning mathematics.
            </p>
          </div>
          <div className="bg-white border border-line rounded-[14px] px-5 py-4">
            <h4 className="font-display font-extrabold text-[16px]">
              Visualization
            </h4>
            <p className="text-ink2 text-[14.5px] leading-relaxed mt-1.5">
              Mathematics is made visible: bar models and number
              lines in every lesson, tables and graphs wherever the
              content calls for them, and a Watch &amp; Learn video at
              the front of every lesson that works the example on
              screen, step by step.
            </p>
          </div>
        </div>
      </section>

      <div className="space-y-10">
        {MB_COVERAGE.map((grade) => {
          const view = MB_CATALOGUE.find((g) => g.grade === grade.grade);
          return (
            <section key={grade.grade}>
              <h3 className="font-display font-extrabold text-[21px]">
                {grade.label}
                <span className="text-ink3 text-[14px] font-bold">
                  {" "}
                  · {view?.lessonCount ?? 0} lessons mapped
                </span>
              </h3>
              <div className="grid gap-3 mt-3.5 md:grid-cols-2">
                {grade.outcomes.map((outcome) => (
                  <div
                    key={outcome.code}
                    className="bg-white border border-line rounded-[14px] px-5 py-3.5 flex items-baseline justify-between gap-3"
                  >
                    <span className="font-semibold text-[14.5px]">
                      <span className="text-maple-deep font-bold">{outcome.code}</span>
                      {" — "}
                      {outcome.text}
                      {outcome.strand && (
                        <span className="block text-ink3 text-[12px] font-semibold mt-0.5">
                          {outcome.strand}
                        </span>
                      )}
                    </span>
                    {outcome.lessons > 0 ? (
                      <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                        {outcome.lessons} {outcome.lessons === 1 ? "lesson" : "lessons"}
                      </span>
                    ) : (
                      <span className="bg-gold-soft text-ink2 text-[11.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                        In development
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Manitoba enrolment opens grade band by grade band as each
        band&rsquo;s lessons pass the same checks as our Alberta
        catalogue. Teaching in MB?{" "}
        <Link href="/teach" className="text-maple-deep font-bold hover:underline">
          Teacher accounts are free →
        </Link>{" "}
        · Compare with the{" "}
        <Link href="/curriculum/on" className="text-maple-deep font-bold hover:underline">
          ON Curriculum Map →
        </Link>{" "}
        or the{" "}
        <Link href="/curriculum" className="text-maple-deep font-bold hover:underline">
          Alberta Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

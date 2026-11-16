import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import Link from "next/link";
import {
  ON_CATALOGUE,
  ON_COVERAGE,
  ON_PLACED_COUNT,
} from "@/lib/on";

export const metadata: Metadata = {
  title: "ON Curriculum Map — Nexvar Math Academy",
  description:
    "Nexvar Math Academy mapped expectation-by-expectation to the Ontario math curriculum, Grades 1–10: which Ontario expectations our lessons serve, and which are in development.",
};

/**
 * The public ON curriculum map: every Ontario math expectation for
 * Grades 1–10 (in official order) with the number of Academy
 * lessons serving it. Expectations with no lessons yet are shown
 * honestly as in development — the mapping itself was audited
 * expectation by expectation against Ontario's published
 * curriculum (2026-11-15). Kindergarten is a separate Ontario
 * program document and out of scope: the Academy starts at
 * Grade 1.
 */
export default function ONCurriculumPage() {
  const totalOutcomes = ON_COVERAGE.reduce((n, g) => n + g.outcomeCount, 0);
  const inDevelopment = ON_COVERAGE.reduce((n, g) => n + g.inDevelopmentCount, 0);
  return (
    <AppShell title="ON Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The Ontario math curriculum, expectation by expectation
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          We mapped our catalogue against Ontario&rsquo;s published
          expectations one by one: {ON_PLACED_COUNT} of our 635
          lessons serve an Ontario expectation — most in the same
          grade Ontario teaches them, some re-placed to the grade or
          course where Ontario puts them. Ontario&rsquo;s curriculum
          is its own (it never shared the western provinces&rsquo;
          framework), so its expectations are finer-grained:{" "}
          {totalOutcomes - inDevelopment} of {totalOutcomes} Ontario
          expectations in Grades 1–10 already have lessons. Below is
          the whole map, including the expectations whose lessons are
          still in development. Nothing here is claimed until it is
          built and checked.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          A few expectations marked in development are already touched
          inside lessons written for neighbouring expectations — they
          stay listed as in development until they have lessons of
          their own. Three of them, in Grade 9 (B1.1, C1.1, E1.1),
          ask students to research how a math concept developed in a
          specific culture; they are being prepared as guided
          research lessons, with the same care as the rest of the
          catalogue. Ontario Kindergarten is out of scope — the
          Academy starts at Grade 1.
        </p>
      </div>

      <div className="space-y-10">
        {ON_COVERAGE.map((grade) => {
          const view = ON_CATALOGUE.find((g) => g.grade === grade.grade);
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
        Ontario enrolment opens grade band by grade band as each
        band&rsquo;s lessons pass the same checks as our Alberta
        catalogue. Teaching in ON?{" "}
        <Link href="/teach" className="text-maple-deep font-bold hover:underline">
          Teacher accounts are free →
        </Link>{" "}
        · Compare with the{" "}
        <Link href="/curriculum/bc" className="text-maple-deep font-bold hover:underline">
          BC Curriculum Map →
        </Link>{" "}
        or the{" "}
        <Link href="/curriculum" className="text-maple-deep font-bold hover:underline">
          Alberta Curriculum Map →
        </Link>
      </p>
    </AppShell>
  );
}

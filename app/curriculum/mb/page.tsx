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
      </div>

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

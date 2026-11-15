import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import Link from "next/link";
import {
  SK_CATALOGUE,
  SK_COVERAGE,
  SK_PLACED_COUNT,
  skOutcomeDisplayText,
} from "@/lib/sk";

export const metadata: Metadata = {
  title: "SK Curriculum Map — Nexvar Math Academy",
  description:
    "Nexvar Math Academy mapped outcome-by-outcome to the Saskatchewan math curriculum, Grades 1–10: which SK outcomes our lessons serve, and which are in development.",
};

/**
 * The public SK curriculum map: every Saskatchewan math outcome for
 * Grades 1–10 (in official order) with the number of Academy lessons
 * serving it. Outcomes with no lessons yet are shown honestly as in
 * development — the mapping itself was audited outcome by outcome
 * against Saskatchewan's published curriculum (2026-11-15).
 * Saskatchewan Kindergarten has 9 outcomes of its own; the Academy
 * starts at Grade 1, so Kindergarten is out of scope and not listed.
 */
export default function SKCurriculumPage() {
  const totalOutcomes = SK_COVERAGE.reduce((n, g) => n + g.outcomeCount, 0);
  const inDevelopment = SK_COVERAGE.reduce((n, g) => n + g.inDevelopmentCount, 0);
  return (
    <AppShell title="SK Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The Saskatchewan math curriculum, outcome by outcome
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          We mapped our catalogue against Saskatchewan&rsquo;s published
          outcomes one by one: {SK_PLACED_COUNT} of our 624 lessons
          serve an SK outcome — most in the same grade Saskatchewan
          teaches them, some re-placed to the grade or pathway where
          SK puts them. Saskatchewan and Alberta share the WNCP roots
          of their curricula, so this is our closest provincial fit:
          {totalOutcomes - inDevelopment} of {totalOutcomes} SK
          outcomes in Grades 1–10 already have lessons. Below is the
          whole map, including the outcomes whose lessons are still in
          development. Nothing here is claimed until it is built and
          checked.
        </p>
        <p className="text-ink2 text-[15px] leading-relaxed mt-3">
          A few outcomes marked in development are already touched
          inside lessons written for neighbouring outcomes — they stay
          listed as in development until they have lessons of their
          own. Two of them, N6.9 and SP9.4, are Saskatchewan&rsquo;s
          First Nations and Métis inquiry outcomes; they are being
          prepared as guided research lessons, with the same care as
          the rest of the catalogue. Saskatchewan Kindergarten (9
          outcomes) is out of scope — the Academy starts at Grade 1.
        </p>
      </div>

      <div className="space-y-10">
        {SK_COVERAGE.map((grade) => {
          const view = SK_CATALOGUE.find((g) => g.grade === grade.grade);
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
                      {skOutcomeDisplayText(outcome.text)}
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
        Saskatchewan enrolment opens grade band by grade band as each
        band&rsquo;s lessons pass the same checks as our Alberta
        catalogue. Teaching in SK?{" "}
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

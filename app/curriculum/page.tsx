import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import { CURRICULUM, learnHref } from "@/lib/curriculum";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Alberta Curriculum Map — Nexvar Math Academy",
  description:
    "Every unit and lesson in Nexvar Math Academy, mapped to the Alberta math curriculum — 604 lessons and 246 quizzes across Grades 1–10.",
};

/**
 * The public Alberta curriculum map (upgrade plan Phase A, pulled
 * forward for the teacher pilot): the full registry rendered — every
 * grade, unit (with its Alberta outcome code) and lesson. Teachers
 * and parents can check exactly what is covered before signing up.
 */
export default function CurriculumPage() {
  const totalLessons = CURRICULUM.reduce(
    (n, g) => n + g.units.reduce((m, u) => m + u.lessons.length, 0),
    0
  );
  const totalUnits = CURRICULUM.reduce((n, g) => n + g.units.length, 0);

  return (
    <AppShell title="Alberta Curriculum Map">
      <div className="mb-8 max-w-[760px]">
        <h2 className="font-display font-extrabold text-[26px] leading-tight">
          The Alberta math curriculum, lesson by lesson
        </h2>
        <p className="text-ink2 text-[15px] leading-relaxed mt-2">
          {totalLessons} lessons in {totalUnits} units across Grades
          1–10, each unit carrying two quizzes (A and B — a pre-test and
          a post-test). Every lesson was checked line by line against
          the Alberta curriculum, and every one of our 8,300+ practice
          and quiz questions was independently solved and verified.
          Expand any unit to see its lessons and the Alberta outcome
          each one serves.
        </p>
        <p className="text-[15px] leading-relaxed mt-3">
          <Link href="/curriculum/bc" className="font-bold text-maple-deep hover:underline">
            Teaching in British Columbia? See the BC Curriculum Map →
          </Link>
        </p>
      </div>

      <div className="space-y-10">
        {CURRICULUM.map((grade) => (
          <section key={grade.label}>
            <h3 className="font-display font-extrabold text-[21px]">
              {grade.label}
              <span className="text-ink3 text-[14px] font-bold">
                {" "}
                · {grade.units.length} units ·{" "}
                {grade.units.reduce((n, u) => n + u.lessons.length, 0)} lessons
              </span>
            </h3>
            <div className="grid gap-3.5 mt-3.5 md:grid-cols-2">
              {grade.units.map((unit) => (
                <details
                  key={unit.unitId}
                  className="bg-white border border-line rounded-[16px] px-5 py-4"
                >
                  <summary className="cursor-pointer">
                    <span className="font-display font-bold text-[16px]">
                      {unit.unitId.toUpperCase()} · {unit.title}
                    </span>
                    <span className="block text-ink3 text-[13px] font-semibold mt-0.5">
                      Outcome {unit.outcome} · {unit.lessons.length} lessons ·
                      Quiz A + B · Badge: {unit.badge}
                    </span>
                  </summary>
                  <ol className="mt-3 space-y-1.5">
                    {unit.lessons.map((lesson) => (
                      <li key={lesson.id} className="text-[13.5px]">
                        <Link
                          href={learnHref(unit.unitId, lesson.id)}
                          className="font-semibold text-maple-deep hover:underline"
                        >
                          {lesson.code}
                        </Link>{" "}
                        <span className="text-ink2 font-medium">{lesson.title}</span>
                        <span className="text-ink3 font-medium">
                          {" "}
                          · {lesson.outcome}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-3">
                    <Link
                      href={`/worksheets/${unit.unitId}`}
                      className="font-semibold text-[13.5px] text-maple-deep hover:underline"
                    >
                      Print this unit&rsquo;s worksheet →
                    </Link>
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="text-ink3 text-[13px] font-medium mt-10 max-w-[760px]">
        Grades 1–6 follow Alberta&rsquo;s renewed elementary math
        curriculum; Grades 7–10 follow the Alberta Programs of Study for
        junior and senior high mathematics (Mathematics 10C and 10-3
        included). Teaching in Alberta?{" "}
        <Link href="/teach" className="text-maple-deep font-bold hover:underline">
          Teacher accounts are free →
        </Link>
      </p>
    </AppShell>
  );
}

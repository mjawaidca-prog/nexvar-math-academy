import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import VisualModel from "@/components/VisualModel";
import WorksheetGate from "@/components/WorksheetGate";
import PrintButton from "@/components/PrintButton";
import { CURRICULUM } from "@/lib/curriculum";
import { worksheetForUnit, type WorksheetQuestion } from "@/lib/worksheets";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

// NOTE (2026-11-16): no generateStaticParams here on purpose.
// Lesson pages render on demand: prerendering every (grade, unit)
// pair emitted one Vercel route entry each and pushed the deployment
// past Vercel's 2,048-route limit (2,503 at the Manitoba push).
// Pages resolve lessons from the in-code registries and call
// notFound() for unknown params, so dynamic rendering is correct.

// These pages read the student session (AppShell/progress), which
// cannot be prerendered into a static shell — Cache Components
// requires opting out with instant = false so the route blocks on
// the server and renders per request.
export const instant = false;


export async function generateMetadata({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}): Promise<Metadata> {
  const { unitSlug } = await params;
  const ws = worksheetForUnit(unitSlug);
  return {
    title: ws
      ? `Worksheet — ${ws.gradeLabel} · ${ws.unitTitle} | Nexvar Math Academy`
      : "Worksheet | Nexvar Math Academy",
    description: ws
      ? `Printable worksheet for ${ws.gradeLabel} ${ws.unitTitle}: ${ws.questions.length} questions drawn from the unit's own practice sets, with an answer key for parents and teachers.`
      : undefined,
  };
}

function AnswerLine({ q }: { q: WorksheetQuestion }) {
  const letter =
    q.type === "mc" && q.choices ? q.choices.indexOf(q.answer) : -1;
  return (
    <li className="text-[14px] leading-relaxed">
      <span className="font-bold">{q.n}.</span> {q.answer}
      {letter >= 0 ? (
        <span className="text-neutral-500"> (choice {LETTERS[letter]})</span>
      ) : null}
    </li>
  );
}

export default async function WorksheetPage({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}) {
  const { unitSlug } = await params;
  const ws = worksheetForUnit(unitSlug);
  if (!ws) notFound();

  return (
    <main className="min-h-screen bg-white px-5 py-8">
      <div className="max-w-[900px] mx-auto">
        <WorksheetGate>
          <div className="flex items-start justify-between gap-4 print:hidden">
            <Link
              href="/worksheets"
              className="font-bold text-[13.5px] border border-line px-4 py-2 rounded-[10px] bg-white"
            >
              ← All worksheets
            </Link>
            <PrintButton />
          </div>

          <div className="mt-6 text-neutral-900">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
              Nexvar Math Academy · math.nexvarlab.com · Printable worksheet
            </div>
            <h1 className="font-display text-[26px] font-extrabold mt-1">
              {ws.gradeLabel} · {ws.unitTitle}
            </h1>
            <p className="text-[13px] text-neutral-500 font-medium">
              Unit {ws.unitId.toUpperCase()} · Alberta outcome {ws.outcome} ·{" "}
              {ws.questions.length} questions drawn from the unit&rsquo;s{" "}
              {ws.lessonCount} lessons
            </p>

            <div className="flex flex-wrap gap-x-10 gap-y-3 mt-6 text-[14px] font-semibold">
              <span className="flex items-end gap-2">
                Name
                <span className="inline-block w-[220px] h-5 border-b border-neutral-400" />
              </span>
              <span className="flex items-end gap-2">
                Date
                <span className="inline-block w-[130px] h-5 border-b border-neutral-400" />
              </span>
              <span className="flex items-end gap-2">
                Class
                <span className="inline-block w-[130px] h-5 border-b border-neutral-400" />
              </span>
            </div>

            <p className="text-[13.5px] text-neutral-600 mt-5">
              Answer every question. Show your work in the space under each
              question.
            </p>

            <ol className="mt-7 space-y-7">
              {ws.questions.map((q) => (
                <li key={q.n} className="break-inside-avoid">
                  <div className="flex gap-3">
                    <span className="font-display font-extrabold text-[16px]">
                      {q.n}.
                    </span>
                    <div className="flex-1">
                      <p className="text-[15.5px] leading-relaxed font-medium">
                        {q.question}
                      </p>
                      {q.visual ? (
                        <div className="my-3 max-w-[320px]">
                          <VisualModel spec={q.visual} />
                        </div>
                      ) : null}
                      {q.type === "mc" && q.choices ? (
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1.5 mt-2.5">
                          {q.choices.map((c, i) => (
                            <div key={i} className="text-[14.5px]">
                              <span className="font-bold">
                                {LETTERS[i] ?? `${i + 1}`}.
                              </span>{" "}
                              {c}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div aria-hidden="true" className="mt-1">
                          <div className="h-8 border-b border-neutral-300" />
                          <div className="h-8 border-b border-neutral-300" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-[11px] text-neutral-400 font-semibold mt-1.5 ml-8">
                    From lesson {q.lessonCode} · {q.lessonTitle}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <section className="break-before-page mt-12 text-neutral-900">
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
              Nexvar Math Academy · Answer key
            </div>
            <h2 className="font-display text-[22px] font-extrabold mt-1">
              Answer Key — for parents and teachers
            </h2>
            <p className="text-[13px] text-neutral-500 font-medium">
              {ws.gradeLabel} · {ws.unitTitle} (Unit{" "}
              {ws.unitId.toUpperCase()})
            </p>
            <ol className="mt-5 grid sm:grid-cols-2 gap-x-10 gap-y-2">
              {ws.questions.map((q) => (
                <AnswerLine key={q.n} q={q} />
              ))}
            </ol>
            <p className="text-[12px] text-neutral-500 mt-10">
              These are the academy&rsquo;s own verified answers — the same
              answers the online practice set checks against. Questions are
              drawn evenly from every lesson in the unit, so the worksheet
              covers the whole unit, not just its first lesson.
            </p>
          </section>
        </WorksheetGate>
      </div>
    </main>
  );
}

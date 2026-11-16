import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { usGradeParamOfLesson } from "@/lib/us";
import { resolveQuizItems } from "@/lib/variants";
import { getUSUnit, US_ALL_UNITS } from "@/data/usregistry";

// Generic Quiz B (retake) route for the US catalogue (US-0
// machinery), mirroring the BC retake page — see the Quiz A route
// for the source-unit rule and variant resolution.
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


export default async function USQuizRetakePage({
  params,
}: {
  params: Promise<{ grade: string; unitId: string }>;
}) {
  const { grade, unitId } = await params;
  const unit = getUSUnit(unitId);
  if (!unit) notFound();
  const placedHere = unit.lessons.some((l) => usGradeParamOfLesson(l.id) === grade);
  if (!placedHere) notFound();
  const { meta } = unit;
  const items = resolveQuizItems(unitId, "B", unit.quiz.B, "United States");
  const gates = gateItemsOfItems(items);
  const unitLabel = `${unitId.toUpperCase()} ${meta.title}`;

  return (
    <AppShell title={`Quiz · ${unitLabel} — Quiz B (Retake)`}>
      <div className="bg-white border border-line rounded-[18px] p-5 mb-6 flex flex-wrap gap-x-8 gap-y-2 items-center">
        <div className="font-display font-bold text-[17px]">Quiz B — Retake</div>
        <span className="text-[13.5px] font-semibold text-ink2">Parallel form of Quiz A — same outcomes, same positions, new numbers and contexts</span>
        <span className="text-[13.5px] font-semibold text-ink2">{items.length} questions · Outcome {meta.outcome}</span>
        <span className="bg-maple-soft text-maple text-[12px] font-bold px-3 py-1 rounded-full">No hints in quizzes — by design</span>
        <span className="text-[13.5px] font-semibold text-ink2">Mastery: ≥8/{items.length} + gates Q{gates.join(" & Q")} · Badge: {meta.badge}</span>
      </div>
      <QuizRunner
        unitSlug={unitId}
        form="B"
        items={items}
        withHints={false}
        gateItems={gates}
        minScore={8}
        title={`${unitId.toUpperCase()} Quiz B — retake`}
        finishNote="Quiz B is the parallel retake form — it measures whether the ideas stuck, not whether the Quiz A answers were memorised. A failed gate routes to a corrective in the unit's lessons first. Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

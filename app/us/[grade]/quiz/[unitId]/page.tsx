import Link from "next/link";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { usGradeParamOfLesson } from "@/lib/us";
import { resolveQuizItems } from "@/lib/variants";
import { getUSUnit, US_ALL_UNITS } from "@/data/usregistry";

// Generic Quiz A route for the US catalogue (US-0 machinery),
// mirroring the BC quiz page. One deliberate difference from BC:
// BC's route serves BC-only units, while the US quiz belongs to the
// lesson's SOURCE unit (US-VARIANT-SPEC.md) — quizzes are keyed by
// source unit id in every region, so there is one quiz record per
// unit. The grade param is any US grade/course at which one of the
// unit's lessons is placed. Items resolve through the US variant
// layer (whole-form replacements by unit id).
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


export default async function USQuizPage({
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
  const items = resolveQuizItems(unitId, "A", unit.quiz.A, "United States");
  const gates = gateItemsOfItems(items);
  const unitLabel = `${unitId.toUpperCase()} ${meta.title}`;

  return (
    <AppShell title={`Quiz · ${unitLabel} — Quiz A`}>
      <div className="bg-white border border-line rounded-[18px] p-5 mb-6 flex flex-wrap gap-x-8 gap-y-2 items-center">
        <div className="font-display font-bold text-[17px]">Quiz A — first attempt</div>
        <span className="text-[13.5px] font-semibold text-ink2">{items.length} questions · Outcome {meta.outcome}</span>
        <span className="text-[13.5px] font-semibold text-ink2">Instant feedback: on</span>
        <span className="bg-maple-soft text-maple text-[12px] font-bold px-3 py-1 rounded-full">No hints in quizzes — by design</span>
        <span className="text-[13.5px] font-semibold text-ink2">Mastery: ≥8/{items.length} + gates Q{gates.join(" & Q")} · Badge: {meta.badge}</span>
      </div>
      <QuizRunner
        unitSlug={unitId}
        form="A"
        items={items}
        withHints={false}
        gateItems={gates}
        minScore={8}
        title={`${unitId.toUpperCase()} Quiz A`}
        finishNote="Quiz B is the parallel retake form — same outcomes, same positions, new numbers and contexts throughout. A failed gate routes to a corrective in the unit's lessons first, then the retake."
      />
      <p className="text-[14px] font-semibold text-ink2 mt-5">
        Need a second attempt?{" "}
        <Link href={`/us/${grade}/quiz/${unitId}/retake`} className="text-maple hover:underline font-bold">
          Take Quiz B — the parallel retake form →
        </Link>
      </p>
    </AppShell>
  );
}

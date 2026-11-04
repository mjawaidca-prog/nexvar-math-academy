import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import { C10_ALL_UNIT_IDS, getC10Unit } from "@/data/c10catalog";

export function generateStaticParams() {
  return C10_ALL_UNIT_IDS.map((unitId) => ({ unitId }));
}

export default async function C10UnitQuizRetakePage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  const unit = getC10Unit(unitId);
  if (!unit) notFound();
  const { meta } = unit;
  const items = unit.quiz.B;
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

import Link from "next/link";
import { notFound } from "next/navigation";
import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { gateItemsOfItems } from "@/data/catalog";
import {
  BC_ONLY_UNITS,
  bcGradeParamOfUnit,
  getBCUnit,
} from "@/data/bccatalog";

// Generic Quiz A route for BC-ONLY units (BC-0 machinery), mirroring
// the g3 quiz page.
export function generateStaticParams() {
  const params = BC_ONLY_UNITS.map((u) => ({
    grade: bcGradeParamOfUnit(u.meta.unitId),
    unitId: u.meta.unitId,
  }));
  // Placeholder for the zero-unit case — see the learn route's note.
  return params.length ? params : [{ grade: "g1", unitId: "__placeholder__" }];
}

export default async function BCQuizPage({
  params,
}: {
  params: Promise<{ grade: string; unitId: string }>;
}) {
  const { grade, unitId } = await params;
  if (bcGradeParamOfUnit(unitId) !== grade) notFound();
  const unit = getBCUnit(unitId);
  if (!unit) notFound();
  const { meta } = unit;
  const items = unit.quiz.A;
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
        <Link href={`/bc/${grade}/quiz/${unitId}/retake`} className="text-maple hover:underline font-bold">
          Take Quiz B — the parallel retake form →
        </Link>
      </p>
    </AppShell>
  );
}

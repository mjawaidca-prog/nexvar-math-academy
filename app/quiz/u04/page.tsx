import Link from "next/link";
import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { QUIZ_A, QUIZ_MASTERY } from "@/data/u04";

export default function QuizPage() {
  return (
    <AppShell title="Quiz · U04 Fractions — Quiz A">
      <div className="bg-white border border-line rounded-[18px] p-5 mb-6 flex flex-wrap gap-x-8 gap-y-2 items-center">
        <div className="font-display font-bold text-[17px]">Quiz A — first attempt</div>
        <span className="text-[13.5px] font-semibold text-ink2">10 questions · N5 ×3, N6 ×4, N7 ×3</span>
        <span className="text-[13.5px] font-semibold text-ink2">Instant feedback: on</span>
        <span className="bg-maple-soft text-maple text-[12px] font-bold px-3 py-1 rounded-full">No hints in quizzes — by design</span>
        <span className="text-[13.5px] font-semibold text-ink2">Mastery: ≥8/10 + gates Q8 & Q9 · Badge: {QUIZ_MASTERY.badge}</span>
      </div>
      <QuizRunner
        unitSlug="u04"
        form="A"
        items={QUIZ_A}
        withHints={false}
        gateItems={QUIZ_MASTERY.gateItems}
        minScore={QUIZ_MASTERY.minScore}
        title="U04 Quiz A"
        finishNote="Quiz B is the parallel retake form — same outcomes, same positions, new numbers and contexts throughout. A failed gate routes to a corrective first (Q9 flip → F1 with the number line; Q8 → F7 mixed numbers)."
      />
      <p className="text-[14px] font-semibold text-ink2 mt-5">
        Need a second attempt?{" "}
        <Link href="/quiz/u04/retake" className="text-maple hover:underline font-bold">
          Take Quiz B — the parallel retake form →
        </Link>
      </p>
    </AppShell>
  );
}

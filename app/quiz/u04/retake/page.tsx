import AppShell from "@/components/AppShell";
import { QuizRunner } from "@/components/ProgressRunner";
import { QUIZ_MASTERY } from "@/data/u04";
import { QUIZB_ITEMS } from "@/data/lessons/quizb";

export default function QuizRetakePage() {
  return (
    <AppShell title="Quiz · U04 Fractions — Quiz B (Retake)">
      <div className="bg-white border border-line rounded-[18px] p-5 mb-6 flex flex-wrap gap-x-8 gap-y-2 items-center">
        <div className="font-display font-bold text-[17px]">Quiz B — Retake</div>
        <span className="text-[13.5px] font-semibold text-ink2">Parallel form of Quiz A — same outcomes, same positions, new numbers and contexts</span>
        <span className="text-[13.5px] font-semibold text-ink2">10 questions · N5 ×3, N6 ×4, N7 ×3</span>
        <span className="bg-maple-soft text-maple text-[12px] font-bold px-3 py-1 rounded-full">No hints in quizzes — by design</span>
        <span className="text-[13.5px] font-semibold text-ink2">Mastery: ≥8/10 + gates Q8 & Q9 · Badge: {QUIZ_MASTERY.badge}</span>
      </div>
      <QuizRunner
        unitSlug="u04"
        form="B"
        items={QUIZB_ITEMS}
        withHints={false}
        gateItems={QUIZ_MASTERY.gateItems}
        minScore={QUIZ_MASTERY.minScore}
        title="U04 Quiz B — retake"
        finishNote="Quiz B is the parallel retake form — it measures whether the ideas stuck, not whether the Quiz A answers were memorised. A failed gate routes to a corrective first (Q9 flip → F1 with the number line; Q8 → F7 mixed numbers). Two loops maximum, then a human steps in."
      />
    </AppShell>
  );
}

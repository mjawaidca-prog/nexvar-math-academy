import Link from "next/link";
import AppShell from "@/components/AppShell";
export default function LivePage() {
  return (
    <AppShell title="Live Learning">
      <div className="bg-white border border-line rounded-[22px] p-8 max-w-[720px]">
        <span className="bg-maple-soft text-maple text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full">Coming in a later phase</span>
        <h2 className="font-display font-extrabold text-[28px] mt-4">Live classes are not part of the academy yet</h2>
        <p className="text-ink2 leading-relaxed mt-2">Weekly small-group live classes, the replay library and 1-on-1 booking are planned for a later phase — they are not part of the current offer, and no sessions are scheduled. What is live today: the full lesson library with practice, quizzes and Maple, the math coach — plus Guided Classes, a free weekly guided plan for every grade, led by Maple and set by our learning team.</p>
        <Link href="/guided" className="inline-block mt-5 bg-mgreen text-white font-bold px-5 py-2.5 rounded-[12px] text-[14px]">See Guided Classes →</Link>
      </div>
    </AppShell>
  );
}

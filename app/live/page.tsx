import AppShell from "@/components/AppShell";
export default function LivePage() {
  return (
    <AppShell title="Live Learning">
      <div className="bg-white border border-line rounded-[22px] p-8 max-w-[720px]">
        <span className="bg-maple-soft text-maple text-[11px] font-bold uppercase tracking-[0.12em] px-3 py-1.5 rounded-full">After private beta</span>
        <h2 className="font-display font-extrabold text-[28px] mt-4">Live classes are Phase 6</h2>
        <p className="text-ink2 leading-relaxed mt-2">The Sprint 0 shell ships the learning loop first — lessons, practice, quizzes and Maple, the math coach. Weekly small-group live classes, the replay library and 1-on-1 booking arrive after the private beta, per the launch plan. Next mocked session: Fractions Clinic, Tue 4:00 PM MT with Ms. Claire Tremblay.</p>
      </div>
    </AppShell>
  );
}

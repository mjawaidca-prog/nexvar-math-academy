import AppShell from "@/components/AppShell";
import StatTile from "@/components/StatTile";
import ProgressBar from "@/components/ProgressBar";

const WEEK = [["M", 25], ["T", 40], ["W", 0], ["T", 35], ["F", 50], ["S", 20], ["S", 15]] as const;

export default function ParentPage() {
  return (
    <AppShell title="Parent dashboard">
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="bg-white border border-line rounded-full p-1 flex">
          <span className="bg-maple text-white font-bold text-[13.5px] px-4 py-1.5 rounded-full">Ava · Gr 6</span>
          <span className="font-bold text-[13.5px] px-4 py-1.5 text-ink2">Liam · Gr 4</span>
        </div>
        <span className="ml-auto bg-white border border-line3 font-bold px-5 py-2.5 rounded-[12px] text-[14px]">⬇ Monthly report (PDF — Phase 5)</span>
      </div>

      <section className="bg-mblue-soft border border-mblue/20 rounded-[22px] p-6 flex gap-4">
        <span className="text-[30px]">🍁</span>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Maple's summary — in plain language</div>
          <p className="text-[15.5px] leading-relaxed mt-1.5">
            Ava started <strong>U04 Fractions</strong> this week. She names a fair share as a fraction confidently when the share is less than one whole, and she's just met shares <em>bigger</em> than 1 — ask her why 5 pizzas shared by 4 friends gives everyone 5/4. Her one thing to watch: she sometimes flips the fraction (putting the number of friends on top). The F1 practice gates exactly that, and her retake is already scheduled with new numbers.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
        <StatTile label="Lessons completed" value="7" delta="2 this week" />
        <StatTile label="Avg quiz score" value="86%" color="#3FAE6E" />
        <StatTile label="Time learning" value="3h 10m" delta="this week" />
        <StatTile label="Badges" value="3" color="#E0A23C" delta="Fractions in progress" />
      </div>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-5 mt-5 items-start">
        <section className="bg-white border border-line rounded-[22px] p-6">
          <h3 className="font-display font-bold text-[19px]">Weekly activity</h3>
          <div className="flex items-end gap-3 h-[150px] mt-5 px-1">
            {WEEK.map(([d, mins]) => (
              <div key={d + mins} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[11px] font-bold text-ink3">{mins > 0 ? `${mins}m` : ""}</span>
                <div className="w-full bg-maple rounded-t-[8px]" style={{ height: `${Math.max(mins * 2, 3)}px`, opacity: mins === 0 ? 0.15 : 1 }} />
                <span className="text-[12px] font-bold text-ink2">{d}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-line2 mt-5 pt-4 flex items-center gap-4">
            <span className="font-display font-extrabold text-[24px] text-mgreen">63%</span>
            <span className="text-[14px] text-ink2 font-medium">of this month's Grade 6 plan complete — U04 Fractions is the current unit.</span>
          </div>
        </section>
        <section className="bg-white border border-line rounded-[22px] p-6">
          <h3 className="font-display font-bold text-[17px] text-mgreen">Strengths</h3>
          <div className="flex flex-wrap gap-2 mt-2.5">
            {["Fractions as quotients (< 1)", "Number-line placement", "Decimal algorithms"].map((s) => <span key={s} className="bg-mgreen-soft text-mgreen text-[12.5px] font-bold px-3 py-1.5 rounded-full">{s}</span>)}
          </div>
          <h3 className="font-display font-bold text-[17px] text-maple mt-5">Needs practice</h3>
          <div className="flex flex-wrap gap-2 mt-2.5">
            {["The flip (numerator ↔ denominator)", "Shares bigger than 1", "Unlike denominators"].map((s) => <span key={s} className="bg-maple-soft text-maple text-[12.5px] font-bold px-3 py-1.5 rounded-full">{s}</span>)}
          </div>
          <div className="mt-5">
            <div className="flex justify-between text-[13px] font-bold mb-1.5"><span>U04 Fractions mastery</span><span className="text-ink2">1 of 11 lessons</span></div>
            <ProgressBar value={9} color="#C8392B" height={8} />
          </div>
        </section>
      </div>

      <div className="grid md:grid-cols-2 gap-5 mt-5">
        <section className="bg-white border border-line rounded-[22px] p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">Subscription (mocked)</div>
          <div className="font-display font-bold text-[21px] mt-1.5">Family plan — $34/mo CAD</div>
          <p className="text-ink2 text-[14px] mt-1">Renews Dec 1, 2026 · up to 4 children · <span className="font-bold text-maple">Manage →</span></p>
        </section>
        <section className="bg-white border border-line rounded-[22px] p-6">
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">Parent controls</div>
          <div className="mt-2 space-y-2 text-[14.5px] font-semibold">
            <div className="flex justify-between"><span>Maple hint-first mode</span><span className="text-mgreen">On</span></div>
            <div className="flex justify-between"><span>Live classes access</span><span className="text-mgreen">On</span></div>
            <div className="flex justify-between"><span>Maple chat history review</span><span className="text-mblue">2 sessions →</span></div>
          </div>
        </section>
      </div>
      <p className="text-[12.5px] text-ink3 font-medium mt-5">All figures on this page are mocked sample data for the Sprint 0 shell, except the U04/F1 curriculum references, which are real.</p>
    </AppShell>
  );
}

import AppShell from "@/components/AppShell";
import MapleLeafMark from "@/components/MapleLeafMark";
import { NumberLine } from "../learn/u04/f1/LessonTabs";

const QUICK = ["💡 Give me a hint", "Explain differently", "Check my work", "Make a similar question", "Use a visual model"];

function Toggle({ label, on, note }: { label: string; on: boolean; note?: string }) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b border-line2 last:border-0">
      <div className="flex-1">
        <div className="font-semibold text-[14px]">{label}</div>
        {note && <div className="text-[12px] text-ink3 font-medium">{note}</div>}
      </div>
      <span className={`w-11 h-6 rounded-full relative ${on ? "bg-mgreen" : "bg-line3"}`}>
        <span className={`absolute top-[3px] w-[18px] h-[18px] bg-white rounded-full shadow ${on ? "right-[3px]" : "left-[3px]"}`} />
      </span>
    </div>
  );
}

export default function AiTutor() {
  return (
    <AppShell title="AI Math Coach">
      <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">
        <div className="bg-white border border-line rounded-[22px] overflow-hidden flex flex-col" style={{ minHeight: 560 }}>
          <div className="flex items-center gap-3 px-5 py-4 border-b border-line">
            <span className="bg-maple-soft rounded-full p-1.5"><MapleLeafMark size={26} /></span>
            <div>
              <div className="font-display font-bold text-[16.5px] leading-tight">Maple · AI Math Coach</div>
              <div className="text-[12.5px] font-semibold text-mgreen flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-mgreen inline-block" /> Hint-first mode · Grade 6 · U04 Fractions F1</div>
            </div>
          </div>
          <div className="flex-1 bg-cream/70 p-5 space-y-3.5 overflow-y-auto">
            <div className="flex gap-2.5 max-w-[85%]">
              <span className="shrink-0 mt-1"><MapleLeafMark size={22} /></span>
              <div className="bg-white border border-line rounded-[16px] rounded-tl-sm p-4 text-[14.5px] leading-relaxed shadow-sm">
                Hi Ava 🍁 You're working on <strong>F1 — Sharing Fairly</strong>. Before anything else: in your problem, <strong>what is being shared</strong>, and <strong>how many are sharing it?</strong>
              </div>
            </div>
            <div className="bg-mblue text-white rounded-[16px] rounded-tr-sm p-4 text-[14.5px] max-w-[80%] ml-auto">3 pizzas shared by 4 friends. Is each friend's share 3/4 or 4/3?</div>
            <div className="flex gap-2.5 max-w-[88%]">
              <span className="shrink-0 mt-1"><MapleLeafMark size={22} /></span>
              <div className="bg-white border border-line rounded-[16px] rounded-tl-sm p-4 text-[14.5px] leading-relaxed shadow-sm">
                Good question to check! The <strong>numerator is the amount being shared</strong> — the pizzas. So which one names 3 pizzas split 4 ways? Look at the line: your share sits between 0 and 1.
                <div className="mt-3 bg-cream rounded-[12px] p-2"><NumberLine /></div>
              </div>
            </div>
            <div className="bg-mblue text-white rounded-[16px] rounded-tr-sm p-4 text-[14.5px] max-w-[80%] ml-auto">3/4! Because 3 is what's shared.</div>
            <div className="flex gap-2.5 max-w-[85%]">
              <span className="shrink-0 mt-1"><MapleLeafMark size={22} /></span>
              <div className="bg-white border border-line rounded-[16px] rounded-tl-sm p-4 text-[14.5px] leading-relaxed shadow-sm">
                Exactly right. Now try the flip: what would <strong>5 pizzas shared by 4 friends</strong> be — and can a share be bigger than 1 whole pizza?
              </div>
            </div>
          </div>
          <div className="px-5 pt-3 flex gap-2 overflow-x-auto">
            {QUICK.map((q) => <button key={q} className="whitespace-nowrap bg-white border border-line3 rounded-full px-3.5 py-1.5 text-[13px] font-bold hover:border-maple hover:text-maple">{q}</button>)}
          </div>
          <div className="p-4 flex gap-2.5">
            <input placeholder="Ask Maple about this lesson…" className="flex-1 border border-line3 rounded-[13px] px-4 py-3 text-[15px] outline-none focus:border-maple bg-white" />
            <button className="bg-maple hover:bg-maple-deep text-white w-[52px] rounded-[13px] text-[18px]">➤</button>
          </div>
          <p className="px-5 pb-3.5 text-[12px] text-ink3 font-medium">Static preview — Maple's live (streaming, hint-ladder-aware) chat arrives in Phase 4.</p>
        </div>
        <aside className="bg-white border border-line rounded-[22px] p-5 lg:sticky lg:top-24">
          <div className="font-display font-bold text-[17px]">🛡 Parent controls</div>
          <div className="mt-2">
            <Toggle label="Hint-first only" on note="Maple guides with questions before explaining" />
            <Toggle label="Never show final answer" on />
            <Toggle label="Daily time limit" on={false} note="30 minutes" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[12.5px] font-bold mb-1.5"><span>Today with Maple</span><span className="text-ink2">14 min of 30 min</span></div>
            <div className="h-2 bg-line2 rounded-full"><div className="h-2 bg-mblue rounded-full" style={{ width: "47%" }} /></div>
          </div>
          <div className="bg-mgreen-soft border border-mgreen/25 rounded-[14px] p-4 mt-4 text-[13px] leading-relaxed">
            <strong>Safe by design.</strong> Maple only talks math — anything else gets a warm redirect back to the lesson.
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

import Link from "next/link";
import AppShell from "@/components/AppShell";
import LessonTabs from "./LessonTabs";
import WatchLearn from "@/components/WatchLearn";
import { lessonVideo } from "@/lib/videos";
import { F1_GOAL, F1_VOCAB, U04_LESSONS } from "@/data/u04";

export default function LessonF1() {
  return (
    <AppShell title="Grade 6 › U04 Fractions">
      <div className="grid lg:grid-cols-[1fr_320px] gap-7 items-start">
        <div>
          <div className="flex gap-2 flex-wrap">
            <span className="bg-mblue-soft text-mblue text-[11.5px] font-bold px-3 py-1 rounded-full">NUMBER · GRADE 6 · ALBERTA</span>
            <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-3 py-1 rounded-full">OUTCOME AB-MAT6-N5</span>
          </div>
          <h1 className="font-display font-extrabold text-[32px] leading-tight tracking-tight mt-3.5">F1 · Sharing Fairly: Division Becomes a Fraction</h1>
          <div className="bg-mblue-soft border border-mblue/20 rounded-[16px] p-5 mt-4">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Learning goal</div>
            <p className="font-semibold text-[16px] mt-1.5 leading-relaxed">“{F1_GOAL}”</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            {F1_VOCAB.map((v) => (
              <div key={v.term} className="bg-white border border-line rounded-[14px] p-4">
                <span className="font-display font-bold text-[15.5px] text-maple">{v.term}</span>
                <span className="text-ink2 text-[14px]"> — {v.def}</span>
              </div>
            ))}
          </div>
          {(() => {
            const video = lessonVideo("f1");
            return video ? (
              <WatchLearn lessonSlug="f1" src={video.src} poster={video.poster} />
            ) : null;
          })()}
          <div className="mt-7"><LessonTabs /></div>
          <div className="bg-gold-soft border border-gold/40 rounded-[16px] p-5 mt-6">
            <div className="font-display font-bold text-[17px]">Guided practice preview</div>
            <p className="text-[15px] mt-1.5">9 cookies shared equally among 6 kids — can a share be bigger than 1? Try the full set: 10 scored questions with a 3-rung hint ladder.</p>
            <div className="flex gap-3 mt-4 flex-wrap">
              <Link href="/practice/f1" className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">Start practice →</Link>
              <Link href="/quiz/u04" className="bg-white border border-line3 font-bold px-6 py-3 rounded-[13px]">Take the unit quiz</Link>
            </div>
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <Link href="/ai-tutor?unit=Grade%206%20U04%20Fractions&lesson=F1%20Sharing%20Fairly" className="block bg-gradient-to-br from-mblue to-[#2c5f9e] text-white rounded-[20px] p-6">
            <div className="font-display font-bold text-[18px]">Stuck? Ask Maple 🍁</div>
            <p className="text-white/85 text-[13.5px] mt-1">Maple asks what is shared, and how many share — hint first, never the answer.</p>
            <span className="inline-block mt-3 bg-white text-mblue font-bold px-4 py-2 rounded-[11px] text-[13px]">Ask Maple</span>
          </Link>
          <div className="bg-white border border-line rounded-[20px] p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink3">U04 Fractions — progress</div>
            <ul className="mt-3 space-y-1">
              {U04_LESSONS.map((l, i) => (
                <li key={l.id} className={`flex items-center gap-2.5 px-2.5 py-2 rounded-[10px] text-[13.5px] ${i === 0 ? "bg-maple-soft font-bold text-maple" : "text-ink2 font-medium"}`}>
                  <span>{i === 0 ? "▶" : "○"}</span>
                  <span className={i === 0 ? "" : ""}>{l.code} · {l.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

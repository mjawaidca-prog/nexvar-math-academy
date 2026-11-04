import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";
import ProgressBar from "@/components/ProgressBar";
import { GRADE6_UNITS, U04_LESSONS } from "@/data/u04";
import { getUnit } from "@/data/catalog";

export default function Grade6Map() {
  return (
    <div>
      <MarketingNav active="/grades/6" />
      <main className="max-w-[1240px] mx-auto px-5 py-12 grid lg:grid-cols-[1fr_320px] gap-8 items-start">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display font-extrabold text-[40px] tracking-tight">Grade 6 · Alberta</h1>
              <p className="text-ink2 mt-1">10 units · 69 lessons · mapped outcome-by-outcome from the official curriculum.</p>
            </div>
            <div className="text-right">
              <div className="font-display font-extrabold text-[26px] text-mgreen">4%</div>
              <div className="text-[12.5px] font-semibold text-ink2">overall mastery (mocked)</div>
            </div>
          </div>
          <div className="flex gap-2 mt-6 flex-wrap">
            {["All", "Number", "Algebra", "Geometry", "Measurement", "Data"].map((t, i) => (
              <span key={t} className={`px-4 py-1.5 rounded-full text-[13.5px] font-bold ${i === 0 ? "bg-ink text-white" : "bg-white border border-line text-ink2"}`}>{t}</span>
            ))}
          </div>
          <div className="space-y-4 mt-6">
            {GRADE6_UNITS.map((u) => {
              const isU04 = u.id === "u04";
              const catalogUnit = isU04 ? undefined : getUnit(u.id);
              return (
                <section key={u.id} className={`bg-white rounded-[20px] border p-6 ${isU04 ? "border-maple border-[1.5px] shadow-[0_14px_34px_rgba(200,57,43,0.10)]" : "border-line"}`}>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h2 className="font-display font-bold text-[21px]">{u.id.toUpperCase()} · {u.title}</h2>
                    <span className="bg-mblue-soft text-mblue text-[11.5px] font-bold px-2.5 py-1 rounded-full">Outcomes {u.outcomes}</span>
                    {isU04 ? (
                      <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full">IN PROGRESS</span>
                    ) : catalogUnit ? (
                      <span className="bg-mgreen-soft text-mgreen text-[11.5px] font-bold px-2.5 py-1 rounded-full">PLAYABLE · {u.lessons} lessons</span>
                    ) : (
                      <span className="bg-line2 text-ink2 text-[11.5px] font-bold px-2.5 py-1 rounded-full">🔒 Unlocks at 80% · {u.lessons} lessons</span>
                    )}
                  </div>
                  <p className="text-ink2 text-[14.5px] mt-1.5">{u.notes}</p>
                  {isU04 && (
                    <ul className="mt-4 divide-y divide-line2">
                      {U04_LESSONS.map((l, i) => (
                        <li key={l.id} className="py-2.5 flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-extrabold ${i === 0 ? "border-2 border-maple text-maple" : "bg-line2 text-ink3"}`}>{i === 0 ? "▶" : i + 1}</span>
                          <Link href={`/learn/u04/${l.id}`} className={`hover:underline ${i === 0 ? "font-bold text-maple" : "font-semibold text-ink hover:text-maple"}`}>{l.code} · {l.title}</Link>
                          <Link href={`/practice/${l.id}`} className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Practice →</Link>
                          <span className="ml-auto text-[12px] font-bold text-ink3">{l.outcome}</span>
                          <span className={`text-[11.5px] font-bold px-2 py-0.5 rounded-full ${i === 0 ? "bg-maple text-white" : "bg-line2 text-ink3"}`}>{i === 0 ? "CURRENT" : "Open"}</span>
                        </li>
                      ))}
                      <li className="py-2.5 flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-gold-soft border border-gold/50 flex items-center justify-center text-[12px]">✓</span>
                        <Link href="/quiz/u04" className="font-bold text-ink hover:text-maple">Unit Quiz A — 10 questions · badge: Fractions</Link>
                        <Link href="/quiz/u04/retake" className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Quiz B (retake) →</Link>
                        <span className="ml-auto text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-line2 text-ink3">Locked until lessons done</span>
                      </li>
                    </ul>
                  )}
                  {catalogUnit && (
                    <ul className="mt-4 divide-y divide-line2">
                      {catalogUnit.lessons.map((l, i) => (
                        <li key={l.id} className="py-2.5 flex items-center gap-3">
                          <span className="w-6 h-6 rounded-full bg-line2 text-ink3 flex items-center justify-center text-[12px] font-extrabold">{i + 1}</span>
                          <Link href={`/learn/${u.id}/${l.id}`} className="font-semibold text-ink hover:text-maple hover:underline">{l.code} · {l.title}</Link>
                          <Link href={`/practice/${u.id}/${l.id}`} className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Practice →</Link>
                          <span className="ml-auto text-[12px] font-bold text-ink3">{l.outcome}</span>
                          <span className="text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-line2 text-ink3">Open</span>
                        </li>
                      ))}
                      <li className="py-2.5 flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-gold-soft border border-gold/50 flex items-center justify-center text-[12px]">✓</span>
                        <Link href={`/quiz/${u.id}`} className="font-bold text-ink hover:text-maple">Unit Quiz A — 10 questions · badge: {catalogUnit.meta.badge}</Link>
                        <Link href={`/quiz/${u.id}/retake`} className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Quiz B (retake) →</Link>
                        <span className="ml-auto text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-line2 text-ink3">Locked until lessons done</span>
                      </li>
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[18px]">Mastery by strand</h3>
            <div className="space-y-3.5 mt-4">
              {[["Number", 9, "#3FAE6E"], ["Algebra", 0, "#3E7BC9"], ["Geometry", 0, "#E0A23C"], ["Measurement", 0, "#C8392B"], ["Data", 0, "#8A8178"]].map(([label, v, c]) => (
                <div key={label as string}>
                  <div className="flex justify-between text-[13px] font-bold mb-1"><span>{label}</span><span className="text-ink2">{v}%</span></div>
                  <ProgressBar value={v as number} color={c as string} height={7} />
                </div>
              ))}
            </div>
            <p className="text-[12.5px] text-ink3 font-medium mt-4">Mocked progress — connects to real tracking in a later phase.</p>
          </div>
          <div className="bg-gradient-to-b from-maple to-maple-deep text-white rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[18px]">Not sure where to start?</h3>
            <p className="text-white/85 text-[14px] mt-1.5 leading-relaxed">Take a 10-question diagnostic and we'll place you on the path.</p>
            <span className="inline-block mt-4 bg-white text-maple font-bold px-4 py-2 rounded-[11px] text-[13.5px]">Start diagnostic (preview)</span>
          </div>
        </aside>
      </main>
    </div>
  );
}

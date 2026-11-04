import Link from "next/link";
import MarketingNav from "@/components/MarketingNav";
import ProgressBar from "@/components/ProgressBar";
import type { UnitInfo } from "@/data/u04";
import type { UnitCatalog } from "@/data/catalog";
import { GRADE10C_UNITS, getC10Unit } from "@/data/c10catalog";
import { GRADE10_3_UNITS, getT3Unit } from "@/data/t3catalog";

function CourseUnits({
  units,
  getUnit,
  base,
}: {
  units: UnitInfo[];
  getUnit: (unitId: string) => UnitCatalog | undefined;
  base: string;
}) {
  return (
    <div className="space-y-4 mt-6">
      {units.map((u) => {
        const catalogUnit = getUnit(u.id);
        return (
          <section key={u.id} className="bg-white rounded-[20px] border border-line p-6">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-display font-bold text-[21px]">{u.id.toUpperCase()} · {u.title}</h3>
              <span className="bg-mblue-soft text-mblue text-[11.5px] font-bold px-2.5 py-1 rounded-full">Outcomes {u.outcomes}</span>
              {catalogUnit ? (
                <span className="bg-mgreen-soft text-mgreen text-[11.5px] font-bold px-2.5 py-1 rounded-full">PLAYABLE · {u.lessons} lessons</span>
              ) : (
                <span className="bg-line2 text-ink2 text-[11.5px] font-bold px-2.5 py-1 rounded-full">🔒 Unlocks at 80% · {u.lessons} lessons</span>
              )}
            </div>
            <p className="text-ink2 text-[14.5px] mt-1.5">{u.notes}</p>
            {catalogUnit && (
              <ul className="mt-4 divide-y divide-line2">
                {catalogUnit.lessons.map((l, i) => (
                  <li key={l.id} className="py-2.5 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-line2 text-ink3 flex items-center justify-center text-[12px] font-extrabold">{i + 1}</span>
                    <Link href={`${base}/learn/${u.id}/${l.id}`} className="font-semibold text-ink hover:text-maple hover:underline">{l.code} · {l.title}</Link>
                    <Link href={`${base}/practice/${u.id}/${l.id}`} className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Practice →</Link>
                    <span className="ml-auto text-[12px] font-bold text-ink3">{l.outcome}</span>
                    <span className="text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-line2 text-ink3">Open</span>
                  </li>
                ))}
                <li className="py-2.5 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-gold-soft border border-gold/50 flex items-center justify-center text-[12px]">✓</span>
                  <Link href={`${base}/quiz/${u.id}`} className="font-bold text-ink hover:text-maple">Unit Quiz A — 10 questions · badge: {catalogUnit.meta.badge}</Link>
                  <Link href={`${base}/quiz/${u.id}/retake`} className="text-[12px] font-bold text-mblue hover:underline whitespace-nowrap">Quiz B (retake) →</Link>
                  <span className="ml-auto text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-line2 text-ink3">Locked until lessons done</span>
                </li>
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

export default function Grade10Map() {
  const totalUnits = GRADE10C_UNITS.length + GRADE10_3_UNITS.length;
  const totalLessons =
    GRADE10C_UNITS.reduce((n, u) => n + u.lessons, 0) +
    GRADE10_3_UNITS.reduce((n, u) => n + u.lessons, 0);
  return (
    <div>
      <MarketingNav active="/grades/10" />
      <main className="max-w-[1240px] mx-auto px-5 py-12 grid lg:grid-cols-[1fr_320px] gap-8 items-start">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="font-display font-extrabold text-[40px] tracking-tight">Grade 10 · Alberta</h1>
              <p className="text-ink2 mt-1">{totalUnits} units · {totalLessons} lessons across two courses · mapped outcome-by-outcome from Alberta's Mathematics 10C and Mathematics 10-3 Programs of Study (2008) — senior high mathematics is not part of the K–9 renewal.</p>
            </div>
            <div className="text-right">
              <div className="font-display font-extrabold text-[26px] text-mgreen">0%</div>
              <div className="text-[12.5px] font-semibold text-ink2">overall mastery (mocked)</div>
            </div>
          </div>
          <div className="flex gap-2 mt-6 flex-wrap">
            {["All", "Number", "Patterns & Relations", "Shape & Space", "Statistics & Probability"].map((t, i) => (
              <span key={t} className={`px-4 py-1.5 rounded-full text-[13.5px] font-bold ${i === 0 ? "bg-ink text-white" : "bg-white border border-line text-ink2"}`}>{t}</span>
            ))}
          </div>
          <h2 className="font-display font-extrabold text-[28px] tracking-tight mt-10">Grade 10 — Mathematics 10C</h2>
          <p className="text-ink2 mt-1">The academic pathway — {GRADE10C_UNITS.length} units · {GRADE10C_UNITS.reduce((n, u) => n + u.lessons, 0)} lessons.</p>
          <CourseUnits units={GRADE10C_UNITS} getUnit={getC10Unit} base="/c10" />
          <h2 className="font-display font-extrabold text-[28px] tracking-tight mt-12">Grade 10 — Mathematics 10-3</h2>
          <p className="text-ink2 mt-1">The workplace and trades pathway — {GRADE10_3_UNITS.length} units · {GRADE10_3_UNITS.reduce((n, u) => n + u.lessons, 0)} lessons.</p>
          <CourseUnits units={GRADE10_3_UNITS} getUnit={getT3Unit} base="/t3" />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24">
          <div className="bg-white border border-line rounded-[20px] p-6">
            <h3 className="font-display font-bold text-[18px]">Mastery by strand</h3>
            <div className="space-y-3.5 mt-4">
              {[["Number", 0, "#3FAE6E"], ["Patterns & Relations", 0, "#3E7BC9"], ["Shape & Space", 0, "#E0A23C"], ["Statistics & Probability", 0, "#C8392B"]].map(([label, v, c]) => (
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

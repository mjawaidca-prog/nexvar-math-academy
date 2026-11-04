import Link from "next/link";
import AppShell from "@/components/AppShell";
import { U04_LESSONS } from "@/data/u04";
import { LESSON_CONTENT, gateItemsOf } from "@/data/lessons";
import { ALL_UNITS, gateItemsOfItems } from "@/data/catalog";

export default function PracticeIndexPage() {
  return (
    <AppShell title="Practice — pick a lesson">
      <p className="text-ink2 text-[15.5px] max-w-[640px] leading-relaxed">
        Every lesson in Grade 6 (U01–U10) has its own 10-question practice set with a 3-rung hint ladder.
        Mastery needs 8/10 plus both gate questions. New to Grade 6? Start with U01 · L1.
      </p>
      {ALL_UNITS.map((unit) => (
        <section key={unit.meta.unitId} className="mt-8">
          <h2 className="font-display font-bold text-[19px]">
            {unit.meta.unitId.toUpperCase()} · {unit.meta.title}
            <span className="text-[12px] font-bold text-ink3 ml-3">{unit.meta.outcome}</span>
          </h2>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
            {unit.lessons.map((l) => {
              const items = unit.data[l.id].items;
              const gates = gateItemsOfItems(items);
              return (
                <Link
                  key={l.id}
                  href={`/practice/${unit.meta.unitId}/${l.id}`}
                  className="bg-white border border-line rounded-[20px] p-5 hover:border-line3 hover:shadow-[0_8px_24px_rgba(42,37,32,0.06)] transition-all block"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full">{l.code}</span>
                    <span className="text-[11.5px] font-bold text-ink3">{l.outcome}</span>
                  </div>
                  <div className="font-display font-bold text-[17px] leading-snug mt-3">{l.title}</div>
                  <div className="text-[13px] font-semibold text-ink2 mt-2">
                    {items.length} questions · gates Q{gates.join(" & Q")} · hints available
                  </div>
                  <div className="text-maple font-bold text-[13.5px] mt-3">Start practice →</div>
                </Link>
              );
            })}
          </div>
          <div className="bg-mblue-soft border border-mblue/20 rounded-[18px] p-5 mt-4 flex flex-wrap gap-x-6 gap-y-2 items-center">
            <span className="font-display font-bold text-[16px]">Finished the {unit.meta.unitId.toUpperCase()} lessons?</span>
            <Link href={`/quiz/${unit.meta.unitId}`} className="text-mblue font-bold hover:underline">Take Quiz A →</Link>
            <Link href={`/quiz/${unit.meta.unitId}/retake`} className="text-mblue font-bold hover:underline">Quiz B — retake form →</Link>
          </div>
        </section>
      ))}
      <h2 className="font-display font-bold text-[19px] mt-10">
        U04 · Fractions
        <span className="text-[12px] font-bold text-ink3 ml-3">AB-MAT6-N5/N6/N7</span>
      </h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {U04_LESSONS.map((l) => {
          const items = LESSON_CONTENT[l.id].items;
          const gates = gateItemsOf(items);
          return (
            <Link
              key={l.id}
              href={`/practice/${l.id}`}
              className="bg-white border border-line rounded-[20px] p-5 hover:border-line3 hover:shadow-[0_8px_24px_rgba(42,37,32,0.06)] transition-all block"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-maple-soft text-maple text-[11.5px] font-bold px-2.5 py-1 rounded-full">{l.code}</span>
                <span className="text-[11.5px] font-bold text-ink3">{l.outcome}</span>
                {l.id === "f1" && (
                  <span className="bg-gold-soft text-gold text-[11.5px] font-bold px-2.5 py-1 rounded-full">START HERE</span>
                )}
              </div>
              <div className="font-display font-bold text-[17px] leading-snug mt-3">{l.title}</div>
              <div className="text-[13px] font-semibold text-ink2 mt-2">
                {items.length} questions · gates Q{gates.join(" & Q")} · hints available
              </div>
              <div className="text-maple font-bold text-[13.5px] mt-3">Start practice →</div>
            </Link>
          );
        })}
      </div>
      <div className="bg-mblue-soft border border-mblue/20 rounded-[18px] p-5 mt-6 flex flex-wrap gap-x-6 gap-y-2 items-center">
        <span className="font-display font-bold text-[16px]">Finished the lessons?</span>
        <Link href="/quiz/u04" className="text-mblue font-bold hover:underline">Take Quiz A →</Link>
        <Link href="/quiz/u04/retake" className="text-mblue font-bold hover:underline">Quiz B — retake form →</Link>
      </div>
    </AppShell>
  );
}

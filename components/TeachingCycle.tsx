"use client";
import { useState } from "react";
import type { Teaching } from "@/data/lessons";

/**
 * The Template v2 teaching cycle: worked example → forced self-explanation
 * check → paired problem → backward-faded completion.
 * Text-only rendering — worked examples describe their bar + number-line
 * models in words (interactive models arrive with the visual-model phase).
 */
export default function TeachingCycle({ teaching }: { teaching: Teaching }) {
  const [picked, setPicked] = useState<string | null>(null);
  const se = teaching.selfExplanation;
  const seCorrect = picked !== null && picked === se.answer;

  return (
    <div className="space-y-4">
      <section className="bg-white border border-line rounded-[20px] p-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Worked example</div>
        <p className="text-[15.5px] leading-relaxed text-ink2 mt-2.5 whitespace-pre-line">{teaching.workedExample}</p>
      </section>

      <section className="bg-mblue-soft border border-mblue/20 rounded-[20px] p-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-mblue">Check yourself — explain it</div>
        <p className="font-display font-bold text-[17.5px] mt-2">{se.prompt}</p>
        <div className="flex flex-col gap-2.5 mt-4">
          {se.choices.map((c) => (
            <button
              key={c}
              onClick={() => setPicked(c)}
              className={`text-left border rounded-[13px] px-4 py-3 font-semibold text-[14.5px] transition-all ${
                picked === c
                  ? c === se.answer
                    ? "border-mgreen bg-mgreen-soft"
                    : "border-maple bg-maple-soft"
                  : "border-line bg-white hover:border-line3"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        {picked !== null && (
          <p className={`text-[14px] font-semibold mt-3.5 ${seCorrect ? "text-mgreen" : "text-maple"}`}>
            {seCorrect
              ? "Exactly right — you explained the step, not just the answer. On to the paired problem."
              : "Not quite — re-read the worked example above, then try again. Explaining why is the learning."}
          </p>
        )}
      </section>

      <section className="bg-white border border-line rounded-[20px] p-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold">Paired problem — example still visible</div>
        <p className="text-[15.5px] leading-relaxed text-ink2 mt-2.5 whitespace-pre-line">{teaching.paired}</p>
      </section>

      <section className="bg-gold-soft border border-gold/40 rounded-[20px] p-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold">Faded completion — last step is yours</div>
        <p className="text-[15.5px] leading-relaxed text-ink2 mt-2.5 whitespace-pre-line">{teaching.faded}</p>
      </section>
    </div>
  );
}

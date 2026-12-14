"use client";
import { useState } from "react";
import { lessonVideo } from "@/lib/videos";
import {
  checkF1MuffinAnswer,
  F1_MUFFIN_FLIPPED_PROMPT,
  type F1MuffinResult,
} from "@/lib/f1-muffin-check";

const TABS = ["Video", "Explanation", "Worked example", "Visual model"] as const;

function FractionBar({ label, filled, total, color }: { label: string; filled: number; total: number; color: string }) {
  return (
    <div>
      <div className="text-[12.5px] font-bold text-ink2 mb-1.5">{label}</div>
      <div className="flex gap-[3px]">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className="flex-1 h-8 rounded-[6px] border border-line3" style={{ background: i < filled ? color : "#F0E9E0" }} />
        ))}
      </div>
    </div>
  );
}

export function NumberLine() {
  // 0–2 line, quarters ticks; markers at 3/4 and 5/4. Plot area x: 40..560 maps 0..2
  const x = (v: number) => 40 + v * 260;
  return (
    <svg viewBox="0 0 600 120" className="w-full" role="img" aria-label="Number line from 0 to 2 showing 3/4 and 5/4">
      <line x1={x(0)} y1={70} x2={x(2)} y2={70} stroke="#2A2520" strokeWidth="2.5" />
      {Array.from({ length: 9 }).map((_, i) => {
        const v = i / 4;
        const major = i % 4 === 0;
        return (
          <g key={i}>
            <line x1={x(v)} y1={70 - (major ? 12 : 7)} x2={x(v)} y2={70 + (major ? 12 : 7)} stroke="#2A2520" strokeWidth={major ? 2.5 : 1.5} />
            {major && <text x={x(v)} y={108} textAnchor="middle" fontSize="15" fontWeight="700" fill="#2A2520">{v}</text>}
          </g>
        );
      })}
      {[{ v: 0.75, label: "3/4", color: "#C8392B", y: 26 }, { v: 1.25, label: "5/4", color: "#3E7BC9", y: 26 }].map((m) => (
        <g key={m.label}>
          <circle cx={x(m.v)} cy={70} r="7" fill={m.color} stroke="#fff" strokeWidth="2.5" />
          <text x={x(m.v)} y={m.y} textAnchor="middle" fontSize="16" fontWeight="800" fill={m.color}>{m.label}</text>
          <line x1={x(m.v)} y1={m.y + 6} x2={x(m.v)} y2={61} stroke={m.color} strokeWidth="1.5" strokeDasharray="3 3" />
        </g>
      ))}
    </svg>
  );
}

/**
 * "Now you" check under the worked example: the student names the share
 * for 7 muffins among 8 kids BEFORE 7/8 is revealed. The flipped answer
 * 8/7 prompts about size and allows a retry; only a correct answer
 * reveals the completed sentence. The worked example above stays visible
 * the whole time.
 */
function MuffinCheck() {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<F1MuffinResult | null>(null);

  function check() {
    if (!answer.trim()) return;
    setResult(checkF1MuffinAnswer(answer));
  }

  return (
    <div className="mt-3">
      <p>
        <strong>Your turn:</strong> 7 muffins shared equally among 8 kids.
        How much muffin does each kid get? Write it as a fraction.
      </p>
      <div className="flex gap-2.5 mt-3 flex-wrap items-center">
        <label htmlFor="f1-muffin-answer" className="sr-only">
          How much muffin does each kid get, as a fraction?
        </label>
        <input
          id="f1-muffin-answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") check();
          }}
          placeholder="Your fraction"
          autoComplete="off"
          className="bg-white border border-line3 rounded-[11px] px-4 py-2.5 font-bold text-[15px] w-[160px]"
        />
        <button
          type="button"
          onClick={check}
          className="bg-maple hover:bg-maple-deep text-white font-bold px-5 py-2.5 rounded-[11px] text-[14.5px]"
        >
          Check
        </button>
      </div>
      <div aria-live="polite">
        {result === "flipped" && (
          <p className="font-semibold mt-3">{F1_MUFFIN_FLIPPED_PROMPT}</p>
        )}
        {result === "wrong" && (
          <p className="font-semibold mt-3">
            Not quite — look at the worked example above: what is shared,
            and how many share? Try again.
          </p>
        )}
        {result === "correct" && (
          <p className="font-semibold mt-3">
            Yes — 7 muffins shared equally among 8 kids: 7 ÷ 8 ={" "}
            <strong>7/8</strong> — each kid gets 7/8 of a muffin, because 7
            is the amount shared and 8 is <em>the number sharing</em>.
          </p>
        )}
      </div>
    </div>
  );
}

export default function LessonTabs() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Video");
  const video = lessonVideo("f1");
  return (
    <div>
      <div className="bg-line2 rounded-full p-1.5 flex gap-1 w-fit max-w-full overflow-x-auto">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-4.5 px-4 py-2 rounded-full text-[13.5px] font-bold whitespace-nowrap ${tab === t ? "bg-white shadow text-maple" : "text-ink2"}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "Video" && video && (
          <video
            className="w-full rounded-[20px] bg-black aspect-video"
            controls
            preload="none"
            poster={video.poster}
            src={video.src}
          />
        )}
        {tab === "Explanation" && (
          <div className="bg-white border border-line rounded-[20px] p-7 space-y-4 text-[15.5px] leading-relaxed text-ink2">
            <p>When we share fairly and the share is not a whole number, a <strong className="text-ink">fraction names the share</strong>. Share <strong className="text-ink">3 pizzas equally among 4 friends</strong>: cut every pizza into 4 equal quarters, and each friend takes 1 quarter from each pizza — 1/4 + 1/4 + 1/4 = <strong className="text-ink">3/4 of a pizza</strong>.</p>
            <p>The pattern: the <strong className="text-ink">numerator</strong> is the amount being shared (3 pizzas); the <strong className="text-ink">denominator</strong> is the number of equal shares (4 friends). The division says the same thing: <strong className="text-ink">3 ÷ 4 = 3/4</strong>. The result of a division is its <strong className="text-ink">quotient</strong> — here, the quotient is a fraction.</p>
            <p>A share can also be <strong className="text-ink">more than 1</strong>: 5 pizzas shared by 4 friends is 5 ÷ 4 = 5/4 = 1 1/4 pizzas each. A fraction bigger than 1 is a normal answer, not a mistake — you can see 5/4 sitting past 1 on the number line in the Visual model tab.</p>
          </div>
        )}
        {tab === "Worked example" && (
          <div className="bg-white border border-line rounded-[20px] p-7">
            <div className="font-display font-bold text-[19px]">5 granola bars shared equally among 8 students</div>
            <ol className="mt-4 space-y-3.5 text-[15px]">
              <li className="flex gap-3"><span className="w-7 h-7 shrink-0 rounded-full bg-maple text-white font-extrabold flex items-center justify-center text-[13px]">1</span><span><strong>What is shared?</strong> 5 bars → the amount shared is the <strong>numerator</strong>.</span></li>
              <li className="flex gap-3"><span className="w-7 h-7 shrink-0 rounded-full bg-maple text-white font-extrabold flex items-center justify-center text-[13px]">2</span><span><strong>How many share?</strong> 8 students → the number sharing is the <strong>denominator</strong>.</span></li>
              <li className="flex gap-3"><span className="w-7 h-7 shrink-0 rounded-full bg-maple text-white font-extrabold flex items-center justify-center text-[13px]">3</span><span><strong>Write it:</strong> 5 ÷ 8 = <strong>5/8 of a bar each</strong>.</span></li>
            </ol>
            <div className="bg-mblue-soft rounded-[14px] p-4 mt-5 text-[14.5px]">
              <strong>Check yourself:</strong> Why is 8 the denominator in 5/8? <em>Because 8 students are sharing</em> — not because 8 bars are shared.
            </div>
            <div className="bg-gold-soft rounded-[14px] p-4 mt-3 text-[14.5px]">
              <strong>Now you (example stays visible):</strong> 3 bars shared equally among 8 students → <strong>3/8</strong>.
              <MuffinCheck />
            </div>
          </div>
        )}
        {tab === "Visual model" && (
          <div className="bg-white border border-line rounded-[20px] p-7 space-y-6">
            <div>
              <h4 className="font-display font-bold text-[17px] mb-3">Fraction bars — one friend&rsquo;s share of 3 pizzas ÷ 4 friends</h4>
              <div className="space-y-3">
                <FractionBar label="Pizza 1 — your quarter" filled={1} total={4} color="#C8392B" />
                <FractionBar label="Pizza 2 — your quarter" filled={1} total={4} color="#C8392B" />
                <FractionBar label="Pizza 3 — your quarter" filled={1} total={4} color="#C8392B" />
                <FractionBar label="Your share altogether: 3/4" filled={3} total={4} color="#3E7BC9" />
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold text-[17px] mb-1">The same shares on a 0–2 number line</h4>
              <p className="text-ink2 text-[14px] mb-2">One number, two pictures: 3/4 sits between 0 and 1 — and 5/4 sits <strong>past 1</strong>.</p>
              <NumberLine />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

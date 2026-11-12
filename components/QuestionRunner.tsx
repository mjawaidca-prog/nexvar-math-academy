"use client";
import { useEffect, useRef, useState } from "react";
import ProgressBar from "./ProgressBar";
import ReadAloudButton from "./ReadAloudButton";
import VisualModel from "./VisualModel";
import type { VisualSpec } from "@/data/visuals";

export interface RunnerCompleteResult {
  correct: number;
  total: number;
  gatesPassed: boolean;
  hintsUsed: number;
  /** Per-question final results, keyed by item `n` (Review round
   *  capture reads this; aggregate-only callers may ignore it). */
  results: Record<number, boolean>;
}

export interface RunnerItem {
  n: number;
  question: string;
  choices?: string[];
  answer: string;
  accept?: string[];
  hints?: [string, string, string];
  gate?: boolean;
  wrongFeedback?: string;
  visual?: VisualSpec;
}

function normalize(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/\u2212/g, "-") // unicode minus is a minus
    .replace(/(\d)\u2013(\d)/g, "$1-$2") // en dash between digits is a minus
    .replace(/([a-z])[-–]([a-z])/g, "$1 $2") // hyphen between letters is a space ("twenty-nine")
    .replace(/\s+/g, " ")
    .replace(/\.$/, "") // one trailing period is punctuation, not content
    .trim();
}

/** Spacing-insensitive form: spaces around operators and between a digit
 *  and a unit ("73 mm" = "73mm", "54 / 6 = 9" = "54/6=9") carry no meaning. */
function squeeze(s: string) {
  return s
    .replace(/\s*([/=+÷×-])\s*/g, "$1")
    .replace(/(\d)\s*x\s*(\d)/g, "$1x$2")
    .replace(/(\d)\s+([a-z%])/g, "$1$2");
}

/** Parse a pure number/money string ("$5.00", "1,000", ".25") to a value. */
function asNumber(s: string): number | null {
  const t = s.replace(/[$,\s]/g, "");
  if (!/^-?(\d+(\.\d+)?|\.\d+)$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Parse a fraction form ("3/2", "1 1/2", "0.5", "4") to [num, den]. */
function asFraction(s: string): [number, number] | null {
  const t = s.trim();
  let m = t.match(/^(-?\d+) (\d+)\/(\d+)$/);
  if (m) {
    const w = Number(m[1]), n = Number(m[2]), d = Number(m[3]);
    if (!d) return null;
    return [w * d + (w < 0 ? -n : n), d];
  }
  m = t.match(/^(-?\d+)\/(\d+)$/);
  if (m) {
    const d = Number(m[2]);
    if (!d) return null;
    return [Number(m[1]), d];
  }
  m = t.match(/^(-?)(\d*)\.(\d+)$/);
  if (m) {
    const den = 10 ** m[3].length;
    const num = (Number(m[2] || 0) * den + Number(m[3])) * (m[1] === "-" ? -1 : 1);
    return [num, den];
  }
  if (/^-?\d+$/.test(t)) return [Number(t), 1];
  return null;
}

/** Parse an English number phrase ("twenty three", "one hundred and
 *  five", "one thousand") to its integer value. The WHOLE string must be
 *  the phrase — "seven pens" and "twenty three four" return null. */
function asNumberWords(s: string): number | null {
  const ONES: Record<string, number> = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
    fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
    nineteen: 19,
  };
  const TENS: Record<string, number> = {
    twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
    eighty: 80, ninety: 90,
  };
  const has = (t: Record<string, number>, w: string) =>
    Object.prototype.hasOwnProperty.call(t, w);
  // a value below 100: a tens word with optional 1-9 ones word, or a 0-19 word
  const under100 = (toks: string[]): number | null => {
    if (toks.length === 1) {
      if (has(ONES, toks[0])) return ONES[toks[0]];
      if (has(TENS, toks[0])) return TENS[toks[0]];
      return null;
    }
    if (
      toks.length === 2 &&
      has(TENS, toks[0]) &&
      has(ONES, toks[1]) &&
      ONES[toks[1]] >= 1 &&
      ONES[toks[1]] <= 9
    ) {
      return TENS[toks[0]] + ONES[toks[1]];
    }
    return null;
  };
  // a value below 1000: optional "<1-9> hundred" then an optional under-100
  // tail, with one optional "and" between the hundred and the tail
  const under1000 = (toks: string[]): number | null => {
    if (!toks.length) return null;
    const h = toks.indexOf("hundred");
    if (h === -1) return under100(toks);
    if (h !== 1 || !has(ONES, toks[0]) || ONES[toks[0]] < 1) return null;
    let rest = toks.slice(2);
    if (rest[0] === "and") {
      rest = rest.slice(1);
      if (!rest.length) return null; // dangling "and" is not a phrase
    }
    if (!rest.length) return ONES[toks[0]] * 100;
    const tail = under100(rest);
    return tail === null ? null : ONES[toks[0]] * 100 + tail;
  };
  const tokens = s.split(" ").filter(Boolean);
  if (!tokens.length) return null;
  let body = tokens;
  let thousands = 0;
  const th = tokens.indexOf("thousand");
  if (th !== -1) {
    if (tokens.indexOf("thousand", th + 1) !== -1) return null;
    const head = under1000(tokens.slice(0, th));
    if (head === null || head < 1) return null;
    thousands = head * 1000;
    body = tokens.slice(th + 1);
    if (body[0] === "and") {
      body = body.slice(1);
      if (!body.length) return null;
    }
    if (!body.length) return thousands;
  }
  const tail = under1000(body);
  if (tail === null) return null;
  if (thousands && tail === 0) return null; // "one thousand zero" is not a phrase
  return thousands + tail;
}

export function isCorrect(item: RunnerItem, given: string) {
  const g = normalize(given);
  if (!g) return false;
  const accepted = [item.answer, ...(item.accept ?? [])].map(normalize);
  if (accepted.includes(g)) return true;
  // Spacing is not content.
  const gs = squeeze(g);
  if (accepted.some((a) => squeeze(a) === gs)) return true;
  // Numeric equivalence for pure number/money answers.
  const gn = asNumber(g);
  if (gn !== null && accepted.some((a) => asNumber(a) === gn)) return true;
  // Number words for numeral answers — a young student who types the word
  // ("seven") for a numeral key ("7") knows the quantity. The typed text
  // must parse as a complete number phrase and match a plain-number
  // accepted form; questions that themselves demand a word answer stay
  // strict, because writing the words is the skill being assessed there.
  if (!/in words|write.*words|spell/i.test(item.question)) {
    const gw = asNumberWords(g);
    if (gw !== null && accepted.some((a) => asNumber(a) === gw)) return true;
  }
  // Fraction equivalence — the product's own promise ("1 1/2, 9/6 and 3/2
  // are all accepted where they're equal") — unless the question demands
  // one specific form. "Simplest form" / "lowest terms" are form demands
  // too: an unsimplified equivalent must NOT pass there, because reducing
  // is the skill being assessed (Wave 6 R17; corpus audit 2026-11-05: all
  // 74 single-fraction canonicals under such stems are fully reduced).
  if (!/as a decimal|as a fraction|in decimal form|in fraction form|simplest form|lowest terms/i.test(item.question)) {
    const gf = asFraction(g);
    if (gf) {
      const hit = accepted.some((a) => {
        const af = asFraction(a);
        return af !== null && gf[0] * af[1] === af[0] * gf[1];
      });
      if (hit) return true;
    }
  }
  // lenient: every accepted core token appears (handles "7/9 and 3 ÷ 8" style items)
  return accepted.some((a) => a.length >= 3 && g.replace(/[^a-z0-9/÷ ]/g, "") === a.replace(/[^a-z0-9/÷ ]/g, ""));
}

export default function QuestionRunner({
  items,
  withHints,
  gateItems,
  minScore,
  title,
  finishNote,
  band = "standard",
  onComplete,
}: {
  items: RunnerItem[];
  withHints: boolean;
  gateItems: number[];
  minScore: number;
  title: string;
  finishNote: string;
  /** "young" (Grades 1–3) selects the read-aloud-friendly fallback feedback. */
  band?: "young" | "standard";
  /** Fired exactly once each time the results screen is reached. */
  onComplete?: (r: RunnerCompleteResult) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [attempts, setAttempts] = useState(0);
  const [retry, setRetry] = useState(false);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);
  const completionFired = useRef(false);

  const item = items[idx];
  const given = item.choices ? selected ?? "" : text;
  const total = items.length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const fallbackFeedback = band === "young"
    ? "Let's count it together, slowly. Look at the example at the top of the lesson, then try counting one at a time."
    : "Go back to the lesson's worked example and check your steps against it.";

  useEffect(() => {
    if (!done || completionFired.current) return;
    completionFired.current = true;
    onComplete?.({
      correct: correctCount,
      total,
      gatesPassed: gateItems.every((g) => results[g]),
      hintsUsed,
      results,
    });
    // Fire once per completed run; the retake button re-arms the ref.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  function markAttempt() {
    if (given) setAttempted(true);
  }
  function check() {
    if (!given) { setAttempted(true); return; }
    const ok = isCorrect(item, given);
    if (!ok && withHints && attempts === 0) {
      // Practice mode: a first miss earns idea feedback and one retry —
      // the answer is revealed only after the second attempt. Quiz mode
      // (withHints off) keeps single-attempt assessment.
      setAttempts(1);
      setRetry(true);
      return;
    }
    setRetry(false);
    setChecked(ok);
    setResults((r) => ({ ...r, [item.n]: ok }));
  }
  function next() {
    if (idx + 1 >= total) { setDone(true); return; }
    setIdx(idx + 1);
    setSelected(null); setText(""); setAttempted(false); setHintsShown(0); setChecked(null); setAttempts(0); setRetry(false);
  }

  if (done) {
    const gatesOk = gateItems.every((g) => results[g]);
    const mastered = correctCount >= minScore && gatesOk;
    return (
      <div className="bg-white border border-line rounded-[22px] p-8 text-center">
        <div className={`text-[52px] ${mastered ? "animate-pop inline-block" : ""}`}>{mastered ? "🏅" : "🍁"}</div>
        <h2 className="font-display font-extrabold text-[28px] mt-2">{mastered ? "Mastery badge earned!" : "Not quite yet — here's the path"}</h2>
        <p className="text-ink2 mt-2 text-[16px]">
          You scored <strong className="text-ink">{correctCount} / {total}</strong>. Mastery needs {minScore}/{total}
          {gateItems.length > 0 && <> plus both gate questions (Q{gateItems.join(" and Q")})</>}.
          {!gatesOk && <> A gate question was missed — that idea gets a corrective first.</>}
        </p>
        <p className="text-ink2 text-[14.5px] mt-3 max-w-[520px] mx-auto">{finishNote}</p>
        <button onClick={() => { completionFired.current = false; setIdx(0); setResults({}); setDone(false); setSelected(null); setText(""); setChecked(null); setHintsShown(0); setHintsUsed(0); setAttempted(false); setAttempts(0); setRetry(false); }} className="mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]">
          {mastered ? "Practise again" : "Retake with new questions"}
        </button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
      <div className="bg-white border border-line rounded-[22px] p-7">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="text-[13px] font-bold text-ink2">Question {idx + 1} of {total} · {correctCount} correct so far</div>
        </div>
        <div className="mt-3"><ProgressBar value={((idx) / total) * 100} color="#3FAE6E" height={8} /></div>
        <div className="mt-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="bg-mblue-soft text-mblue text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">
              {item.choices ? "Multiple choice" : "Short answer"}
            </span>
            {band === "young" && (
              <ReadAloudButton key={item.n} question={item.question} choices={item.choices} />
            )}
          </div>
          <p className="font-display font-semibold text-[21px] leading-snug mt-3">{item.question}</p>
        </div>
        {item.visual && (
          <div className="mt-4">
            <VisualModel spec={item.visual} />
          </div>
        )}
        {item.choices ? (
          <div className="space-y-2.5 mt-5">
            {item.choices.map((c, i) => (
              <button
                key={c}
                disabled={checked !== null}
                onClick={() => { setSelected(c); setAttempted(true); }}
                className={`w-full text-left flex items-center gap-3.5 border rounded-[14px] px-4.5 px-4 py-3.5 font-semibold text-[15.5px] transition-all ${
                  selected === c ? "border-maple bg-maple-soft" : "border-line hover:border-line3"
                } ${checked !== null && c === item.answer ? "border-mgreen bg-mgreen-soft" : ""}`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-extrabold ${selected === c ? "bg-maple text-white" : "bg-line2 text-ink2"}`}>{String.fromCharCode(65 + i)}</span>
                {c}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <input
              value={text}
              disabled={checked !== null}
              onChange={(e) => { setText(e.target.value); if (e.target.value) setAttempted(true); }}
              onBlur={markAttempt}
              placeholder="Type your answer — e.g. 3/4"
              className="w-full border border-line3 rounded-[14px] px-4 py-3.5 text-[16px] font-semibold outline-none focus:border-maple bg-cream/60"
            />
            <p className="text-[12.5px] text-ink3 font-medium mt-2">Fractions like 1 1/2, 9/6 and 3/2 are all accepted where they're equal.</p>
          </div>
        )}

        {withHints && hintsShown > 0 && item.hints && (
          <div className="space-y-2 mt-5">
            {item.hints.slice(0, hintsShown).map((h, i) => (
              <div key={i} className="bg-gold-soft border border-gold/40 rounded-[12px] px-4 py-3 text-[14px]">
                <span className="font-extrabold text-[11px] uppercase tracking-[0.1em] text-gold mr-2">Hint {i + 1}</span>{h}
              </div>
            ))}
            {hintsShown === 3 && <p className="text-[12.5px] font-semibold text-ink2">That hint showed the key step. The next one like it is your chance to try it on your own.</p>}
          </div>
        )}

        {retry && checked === null && (
          <div className="rounded-[14px] px-5 py-4 mt-5 bg-gold-soft border border-gold/40">
            <div className="font-display font-bold text-[17px]">Not yet — try once more. Use a hint if you want one.</div>
            <p className="text-[14.5px] mt-1 leading-relaxed">{item.wrongFeedback ?? fallbackFeedback}</p>
          </div>
        )}

        {checked !== null && (
          <div className={`rounded-[14px] px-5 py-4 mt-5 ${checked ? "bg-mgreen-soft border border-mgreen/30" : "bg-maple-soft border border-maple/25"}`}>
            <div className="font-display font-bold text-[17px]">{checked ? "Correct! Nicely done." : "Not yet — look at the idea, not just the answer."}</div>
            <p className="text-[14.5px] mt-1 leading-relaxed">
              {checked ? <>The answer is <strong>{item.answer}</strong>.</> : <>{item.wrongFeedback ?? fallbackFeedback} The correct answer is <strong>{item.answer}</strong>.</>}
            </p>
          </div>
        )}

        <div className="flex gap-3 mt-6 flex-wrap">
          {withHints && item.hints && (
            <button
              disabled={!attempted || hintsShown >= 3 || checked !== null}
              onClick={() => { setHintsShown(hintsShown + 1); setHintsUsed((u) => u + 1); }}
              className="bg-gold-soft border border-gold/50 text-ink font-bold px-5 py-3 rounded-[13px] disabled:opacity-40"
              title={!attempted ? "Make an attempt first — pick or type an answer" : undefined}
            >
              💡 Hint{hintsShown > 0 ? ` (${hintsShown}/3)` : ""}
            </button>
          )}
          {checked === null ? (
            <button onClick={check} disabled={!given} className="flex-1 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] disabled:opacity-40 min-w-[180px]">Check answer</button>
          ) : (
            <button onClick={next} className="flex-1 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] min-w-[180px]">{idx + 1 >= total ? "See my result →" : "Next question →"}</button>
          )}
        </div>
        {!attempted && withHints && <p className="text-[12.5px] text-ink3 font-medium mt-3">Hints unlock after your first attempt — pick or type an answer to start the ladder.</p>}
      </div>
      <aside className="space-y-4 lg:sticky lg:top-24">
        <div className="bg-white border border-line rounded-[20px] p-5">
          <div className="font-display font-bold text-[16px] mb-2">Scratchpad</div>
          <div className="h-[170px] rounded-[12px] border border-line2" style={{ backgroundImage: "linear-gradient(#F0E9E0 1px, transparent 1px), linear-gradient(90deg, #F0E9E0 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
          <div className="flex gap-2 mt-3">
            {["#C8392B", "#3E7BC9", "#2A2520"].map((c) => <span key={c} className="w-6 h-6 rounded-full border-2 border-white shadow" style={{ background: c }} />)}
            <span className="ml-auto text-[12px] font-bold text-ink3 self-center">Eraser · Clear · Equation</span>
          </div>
          <p className="text-[12px] text-ink3 font-medium mt-2">Visual placeholder — drawing arrives with the interactive whiteboard phase.</p>
        </div>
        <div className="bg-mblue-soft border border-mblue/20 rounded-[20px] p-5">
          <div className="font-display font-bold text-[16px]">Stuck? Ask Maple</div>
          <p className="text-[13.5px] text-ink2 mt-1">Maple walks this exact question's hint ladder with you.</p>
          <a
            href="/ai-tutor"
            onClick={() => {
              try {
                sessionStorage.setItem(
                  "mm_tutor_ctx",
                  JSON.stringify({ question: item.question, hints: item.hints ?? [], lessonTitle: title, ts: Date.now() })
                );
              } catch {
                // Tutor still works without the handoff.
              }
            }}
            className="inline-block mt-3 bg-mblue text-white font-bold px-4 py-2 rounded-[11px] text-[13px]"
          >
            Ask Maple →
          </a>
        </div>
        <div className="sr-only">{title}</div>
      </aside>
    </div>
  );
}

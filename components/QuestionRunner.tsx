"use client";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import ProgressBar from "./ProgressBar";
import ReadAloudButton from "./ReadAloudButton";
import VisualModel from "./VisualModel";
import type { VisualSpec } from "@/data/visuals";
import { isCorrect } from "@/lib/grade";

export { isCorrect };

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

const SCRATCH_COLORS = [
  { hex: "#C8392B", name: "Red" },
  { hex: "#3E7BC9", name: "Blue" },
  { hex: "#2A2520", name: "Black" },
] as const;

/** Working drawing scratchpad (sidebar card). Session-local only: the
 *  bitmap lives in the canvas and nothing is saved or sent anywhere.
 *  QuestionRunner keys it by question index, so each question starts
 *  with a clean pad. The grid is a CSS background under a transparent
 *  canvas; the eraser strokes with destination-out so it reveals the
 *  grid again instead of painting over it. */
function Scratchpad() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState<string>(SCRATCH_COLORS[2].hex);
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [hasInk, setHasInk] = useState(false);
  const penRef = useRef({ color, tool });
  // Keep the ref the pointer handlers read in sync with the selected
  // pen — updated in an effect, never during render (react-hooks/refs).
  useEffect(() => {
    penRef.current = { color, tool };
  }, [color, tool]);

  // Size the backing store for the device pixel ratio (crisp lines on
  // retina / tablets) and preserve the bitmap across resizes (rotation,
  // window resize) by copying it aside before the canvas is resized.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const nw = Math.max(1, Math.round(rect.width * dpr));
      const nh = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width === nw && canvas.height === nh) return;
      let prev: HTMLCanvasElement | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        prev = document.createElement("canvas");
        prev.width = canvas.width;
        prev.height = canvas.height;
        prev.getContext("2d")?.drawImage(canvas, 0, 0);
      }
      canvas.width = nw;
      canvas.height = nh;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prev) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(prev, 0, 0, nw, nh);
        ctx.restore();
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  function point(e: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function stroke(a: { x: number; y: number }, b: { x: number; y: number }) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { color: c, tool: t } = penRef.current;
    ctx.save();
    ctx.globalCompositeOperation = t === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = c;
    ctx.lineWidth = t === "eraser" ? 16 : 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    ctx.restore();
  }

  function onDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const p = point(e);
    lastRef.current = p;
    stroke(p, { x: p.x + 0.01, y: p.y + 0.01 });
    if (penRef.current.tool === "pen") setHasInk(true);
  }
  function onMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current || !lastRef.current) return;
    const p = point(e);
    stroke(lastRef.current, p);
    lastRef.current = p;
  }
  function onUp(e: ReactPointerEvent<HTMLCanvasElement>) {
    drawingRef.current = false;
    lastRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }
  function clear() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    setHasInk(false);
  }

  return (
    <div className="bg-white border border-line rounded-[20px] p-5">
      <div className="font-display font-bold text-[16px] mb-2">✎ Scratchpad</div>
      <p className="text-[12.5px] text-ink3 font-medium -mt-1 mb-3">Use it to think — rough work is never graded.</p>
      <div
        ref={wrapRef}
        className="h-[170px] rounded-[12px] border border-line2 overflow-hidden"
        style={{ backgroundImage: "linear-gradient(#F0E9E0 1px, transparent 1px), linear-gradient(90deg, #F0E9E0 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      >
        <canvas
          ref={canvasRef}
          className="block w-full h-full cursor-crosshair"
          style={{ touchAction: "none" }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
      </div>
      <div className="flex gap-2 mt-3 items-center">
        {SCRATCH_COLORS.map(({ hex, name }) => {
          const active = tool === "pen" && color === hex;
          return (
            <button
              key={hex}
              type="button"
              aria-label={`${name} pen`}
              aria-pressed={active}
              onClick={() => { setColor(hex); setTool("pen"); }}
              className={`w-6 h-6 rounded-full border-2 shadow ${active ? "border-ink scale-110" : "border-white"}`}
              style={{ background: hex }}
            />
          );
        })}
        <span className="ml-auto flex gap-2">
          <button
            type="button"
            aria-pressed={tool === "eraser"}
            onClick={() => setTool("eraser")}
            className={`text-[12px] font-bold px-2.5 py-1.5 rounded-[9px] border ${tool === "eraser" ? "bg-ink text-white border-ink" : "text-ink3 border-line2 bg-white"}`}
          >
            Eraser
          </button>
          <button
            type="button"
            onClick={clear}
            disabled={!hasInk}
            className="text-[12px] font-bold px-2.5 py-1.5 rounded-[9px] border text-ink3 border-line2 bg-white disabled:opacity-40"
          >
            Clear
          </button>
        </span>
      </div>
    </div>
  );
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
  onRetake,
  saveStatus,
  saving = false,
  saveUnconfirmed = false,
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
  onRetake?: () => void;
  saveStatus?: React.ReactNode;
  saving?: boolean;
  saveUnconfirmed?: boolean;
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
        <h2 className="font-display font-extrabold text-[28px] mt-2">{mastered ? (saveStatus ? "You reached the mastery score!" : "Mastery badge earned!") : "Not quite yet — here's the path"}</h2>
        <p className="text-ink2 mt-2 text-[16px]">
          You scored <strong className="text-ink">{correctCount} / {total}</strong>. Mastery needs {minScore}/{total}
          {gateItems.length > 0 && <> plus both gate questions (Q{gateItems.join(" and Q")})</>}.
          {!gatesOk && <> A gate question was missed — that idea gets a corrective first.</>}
        </p>
        <p className="text-ink2 text-[14.5px] mt-3 max-w-[520px] mx-auto">{finishNote}</p>
        {saveStatus}
        <button type="button" disabled={saving} onClick={() => { onRetake?.(); completionFired.current = false; setIdx(0); setResults({}); setDone(false); setSelected(null); setText(""); setChecked(null); setHintsShown(0); setHintsUsed(0); setAttempted(false); setAttempts(0); setRetry(false); }} className="mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] disabled:opacity-60">
          {saveUnconfirmed ? "Start over without save confirmation" : "Try again"}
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
            <p className="text-[12.5px] text-ink3 font-medium mt-2">Fractions like 1 1/2, 9/6 and 3/2 are all accepted where they&rsquo;re equal.</p>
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
        <Scratchpad key={idx} />
        <div className="bg-mblue-soft border border-mblue/20 rounded-[20px] p-5">
          <div className="font-display font-bold text-[16px]">Stuck? Ask Maple</div>
          <p className="text-[13.5px] text-ink2 mt-1">Maple walks this exact question&rsquo;s hint ladder with you.</p>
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

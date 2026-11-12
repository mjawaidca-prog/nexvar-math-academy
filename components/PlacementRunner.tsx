"use client";
import { useState } from "react";
import Link from "next/link";
import ProgressBar from "./ProgressBar";
import { isCorrect } from "./QuestionRunner";
import type {
  GradeStartInfo,
  PlacementQuestion,
} from "@/lib/placement";

/**
 * "Find your level" — the placement check runner.
 *
 * Adaptive blocks of 3 Quiz A questions per grade: pass (≥2 of 3)
 * steps one grade up, miss (≤1) steps one grade down, stopping at a
 * passed grade below a failed one, the Grade 1 floor, the Grade 10
 * ceiling, or after 5 blocks (~15 questions). Answers are checked by
 * the shared QuestionRunner checker — the same code the real quizzes
 * use. Nothing here writes progress: the result is a recommended
 * starting point, never a verdict.
 */

const MAX_BLOCKS = 5;
const PASS_AT = 2;

type Phase = "pick" | "block" | "between" | "result";
type Outcome =
  | "settled" // passed this grade; the grade above (if tried) was a stretch
  | "ceiling" // passed the Grade 10 block
  | "floor" // the Grade 1 block was still new — start at the very beginning
  | "climb-capped" // used all 5 blocks still climbing
  | "descent-capped"; // used all 5 blocks still stepping down

interface Result {
  grade: number;
  outcome: Outcome;
}

export default function PlacementRunner({
  blocks,
  startInfo,
}: {
  blocks: Record<number, PlacementQuestion[]>;
  startInfo: Record<number, GradeStartInfo>;
}) {
  const [phase, setPhase] = useState<Phase>("pick");
  const [picked, setPicked] = useState<number | null>(null);
  const [grade, setGrade] = useState(1);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [blocksUsed, setBlocksUsed] = useState(0);
  const [nextGrade, setNextGrade] = useState<number | null>(null);
  const [lastPassed, setLastPassed] = useState<boolean | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  // Per-question state within the current block.
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<null | boolean>(null);
  const [blockCorrect, setBlockCorrect] = useState(0);

  const block = blocks[grade] ?? [];
  const item = block[qIdx];
  const given = item?.choices ? selected ?? "" : text;
  const young = grade <= 3;

  function resetQuestion() {
    setQIdx(0);
    setSelected(null);
    setText("");
    setChecked(null);
    setBlockCorrect(0);
  }

  function begin() {
    if (picked == null) return;
    setGrade(picked);
    setResults({});
    setBlocksUsed(0);
    setResult(null);
    resetQuestion();
    setPhase("block");
  }

  function finishBlock(correctCount: number) {
    const passed = correctCount >= PASS_AT;
    const newResults = { ...results, [grade]: passed };
    const used = blocksUsed + 1;
    setResults(newResults);
    setBlocksUsed(used);
    setLastPassed(passed);

    const highestPassed = Math.max(
      ...Object.entries(newResults)
        .filter(([, p]) => p)
        .map(([g]) => Number(g)),
      -Infinity
    );

    if (passed) {
      if (grade === 10) {
        setResult({ grade: 10, outcome: "ceiling" });
        setPhase("result");
      } else if (newResults[grade + 1] === false) {
        setResult({ grade, outcome: "settled" });
        setPhase("result");
      } else if (used >= MAX_BLOCKS) {
        setResult({ grade: highestPassed, outcome: "climb-capped" });
        setPhase("result");
      } else {
        setNextGrade(grade + 1);
        setPhase("between");
      }
    } else {
      if (grade === 1) {
        setResult({ grade: 1, outcome: "floor" });
        setPhase("result");
      } else if (newResults[grade - 1] === true) {
        setResult({ grade: grade - 1, outcome: "settled" });
        setPhase("result");
      } else if (used >= MAX_BLOCKS) {
        setResult({
          grade: Number.isFinite(highestPassed) ? highestPassed : grade,
          outcome: "descent-capped",
        });
        setPhase("result");
      } else {
        setNextGrade(grade - 1);
        setPhase("between");
      }
    }
  }

  function check() {
    if (!item || !given) return;
    const ok = isCorrect(item, given);
    setChecked(ok);
    if (ok) setBlockCorrect((c) => c + 1);
  }

  function next() {
    if (qIdx + 1 >= block.length) {
      finishBlock(blockCorrect);
      return;
    }
    setQIdx(qIdx + 1);
    setSelected(null);
    setText("");
    setChecked(null);
  }

  function continueToNextGrade() {
    if (nextGrade == null) return;
    setGrade(nextGrade);
    resetQuestion();
    setPhase("block");
  }

  function restart() {
    setPhase("pick");
    setPicked(null);
    setResult(null);
    setResults({});
    setBlocksUsed(0);
    resetQuestion();
  }

  if (phase === "pick") {
    return (
      <div className="bg-white border border-line rounded-[22px] p-7">
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-maple">
          Find your level
        </div>
        <h2 className="font-display font-extrabold text-[26px] mt-2 leading-tight">
          Which grade should your child start in?
        </h2>
        <p className="text-ink2 text-[15px] mt-2 leading-relaxed max-w-[560px]">
          Answer about 15 short questions drawn from our real unit quizzes.
          Start near the grade your child is in now — the check steps up or
          down on its own until it finds the right starting point. Nothing is
          recorded, and there is no pass or fail: every answer just helps us
          place your child where learning feels right.
        </p>
        <div className="mt-6">
          <div className="font-bold text-[14.5px] mb-3">
            My child is in (or heading into) Grade…
          </div>
          <div className="flex flex-wrap gap-2.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((g) => (
              <button
                key={g}
                onClick={() => setPicked(g)}
                className={`w-12 h-12 rounded-[13px] font-display font-extrabold text-[17px] border transition-all ${
                  picked === g
                    ? "bg-maple text-white border-maple"
                    : "bg-cream border-line hover:border-line3"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={begin}
          disabled={picked == null}
          className="mt-7 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] disabled:opacity-40"
        >
          Begin the check →
        </button>
        <p className="text-[13px] text-ink3 font-medium mt-4">
          Takes about five minutes. Your child answers; you can sit beside
          them and read questions aloud if that helps.
        </p>
      </div>
    );
  }

  if (phase === "between") {
    return (
      <div className="bg-white border border-line rounded-[22px] p-8 text-center">
        <div className="text-[44px]">🍁</div>
        <h2 className="font-display font-extrabold text-[24px] mt-2">
          {lastPassed
            ? `Nice work on the Grade ${grade} questions!`
            : `Good effort on the Grade ${grade} questions.`}
        </h2>
        <p className="text-ink2 mt-2 text-[15.5px] max-w-[480px] mx-auto leading-relaxed">
          {lastPassed
            ? `Let's see how Grade ${nextGrade} feels — three more questions.`
            : `Those were tough ones. Let's try Grade ${nextGrade} — finding the right starting point is the whole idea.`}
        </p>
        <button
          onClick={continueToNextGrade}
          className="mt-6 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]"
        >
          Continue to Grade {nextGrade} →
        </button>
      </div>
    );
  }

  if (phase === "result" && result) {
    const info = startInfo[result.grade];
    return (
      <div className="bg-white border border-line rounded-[22px] p-8 text-center">
        <div className="text-[52px]">🎯</div>
        <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-maple mt-1">
          Recommended starting point
        </div>
        <h2 className="font-display font-extrabold text-[30px] mt-1">
          Start in Grade {result.grade}
        </h2>
        <p className="text-ink2 mt-2 text-[15.5px] max-w-[540px] mx-auto leading-relaxed">
          {result.outcome === "settled" &&
            `Your child answered the Grade ${result.grade} questions comfortably, and Grade ${result.grade + 1} was a stretch — so Grade ${result.grade} is the right place to begin. They'll move quickly through familiar ideas and slow down where the material is new.`}
          {result.outcome === "ceiling" &&
            `Your child handled the Grade 10 questions well — Grade 10 is the right place to start.`}
          {result.outcome === "floor" &&
            `The Grade 1 questions are still new for your child, and that's perfectly fine — the very beginning is the right place to build strong foundations, one small win at a time.`}
          {result.outcome === "climb-capped" &&
            `Your child passed every set we had time to try, right up to Grade ${result.grade}. Start there — and if it feels easy, they'll fly through it and can jump ahead.`}
          {result.outcome === "descent-capped" &&
            `Grade ${result.grade} is where the questions start to feel new — and new is exactly where learning happens. That's a good place to begin.`}
        </p>
        {result.grade === 10 && (
          <p className="text-ink2 mt-3 text-[14.5px] max-w-[540px] mx-auto leading-relaxed">
            Grade 10 has two streams — <strong>10C</strong> (the academic
            stream, for students heading toward college or university math)
            and <strong>10-3</strong> (workplace math). The Grade 10 page
            explains both.
          </p>
        )}
        <div className="flex flex-wrap justify-center gap-3 mt-7">
          <Link
            href={info.gradeHref}
            className="bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px]"
          >
            See Grade {result.grade} →
          </Link>
          <Link
            href={info.firstLessonHref}
            className="bg-cream border border-line hover:border-line3 font-bold px-6 py-3 rounded-[13px]"
          >
            Try the first lesson: {info.firstLessonTitle} →
          </Link>
        </div>
        <p className="text-[13.5px] text-ink3 font-medium mt-5">
          First unit of Grade {result.grade}: {info.firstUnitTitle}. A free
          account saves your child&rsquo;s place and progress.{" "}
          <Link href="/sign-in" className="text-maple hover:underline font-bold">
            Create a free account →
          </Link>
        </p>
        <button
          onClick={restart}
          className="mt-4 text-[13.5px] font-bold text-ink2 hover:underline"
        >
          Run the check again
        </button>
      </div>
    );
  }

  // phase === "block"
  if (!item) return null;
  return (
    <div>
      <div className="bg-white border border-line rounded-[18px] p-5 mb-6 flex flex-wrap gap-x-8 gap-y-2 items-center">
        <div className="font-display font-bold text-[17px]">
          Grade {grade} questions
        </div>
        <span className="text-[13.5px] font-semibold text-ink2">
          Set {blocksUsed + 1} of up to {MAX_BLOCKS} · from the {item.unitTitle}{" "}
          unit quiz
        </span>
        <span className="bg-maple-soft text-maple text-[12px] font-bold px-3 py-1 rounded-full">
          Starting-point check — nothing is recorded
        </span>
      </div>
      <div className="bg-white border border-line rounded-[22px] p-7 max-w-[760px]">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="text-[13px] font-bold text-ink2">
            Question {qIdx + 1} of {block.length} · {blockCorrect} correct so
            far
          </div>
          <span className="bg-mblue-soft text-mblue text-[11px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">
            {item.choices ? "Multiple choice" : "Short answer"}
          </span>
        </div>
        <div className="mt-3">
          <ProgressBar
            value={(qIdx / block.length) * 100}
            color="#3FAE6E"
            height={8}
          />
        </div>
        <p className="font-display font-semibold text-[21px] leading-snug mt-6">
          {item.question}
        </p>
        {item.choices ? (
          <div className="space-y-2.5 mt-5">
            {item.choices.map((c, i) => (
              <button
                key={c}
                disabled={checked !== null}
                onClick={() => setSelected(c)}
                className={`w-full text-left flex items-center gap-3.5 border rounded-[14px] px-4 py-3.5 font-semibold text-[15.5px] transition-all ${
                  selected === c
                    ? "border-maple bg-maple-soft"
                    : "border-line hover:border-line3"
                } ${checked !== null && c === item.answer ? "border-mgreen bg-mgreen-soft" : ""}`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-extrabold ${selected === c ? "bg-maple text-white" : "bg-line2 text-ink2"}`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                {c}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-5">
            <input
              value={text}
              disabled={checked !== null}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your answer — e.g. 3/4"
              className="w-full border border-line3 rounded-[14px] px-4 py-3.5 text-[16px] font-semibold outline-none focus:border-maple bg-cream/60"
            />
            <p className="text-[12.5px] text-ink3 font-medium mt-2">
              Fractions like 1 1/2, 9/6 and 3/2 are all accepted where
              they&rsquo;re equal.
            </p>
          </div>
        )}
        {checked !== null && (
          <div
            className={`rounded-[14px] px-5 py-4 mt-5 ${checked ? "bg-mgreen-soft border border-mgreen/30" : "bg-maple-soft border border-maple/25"}`}
          >
            <div className="font-display font-bold text-[17px]">
              {checked
                ? "Correct! Nicely done."
                : "Not yet — look at the idea, not just the answer."}
            </div>
            <p className="text-[14.5px] mt-1 leading-relaxed">
              {checked ? (
                <>
                  The answer is <strong>{item.answer}</strong>.
                </>
              ) : (
                <>
                  {young
                    ? "Let's count it together, slowly — every mathematician checks their steps. "
                    : "Every mathematician checks their steps — this one is new for now. "}
                  The correct answer is <strong>{item.answer}</strong>.
                </>
              )}
            </p>
          </div>
        )}
        <div className="flex gap-3 mt-6 flex-wrap">
          {checked === null ? (
            <button
              onClick={check}
              disabled={!given}
              className="flex-1 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] disabled:opacity-40 min-w-[180px]"
            >
              Check answer
            </button>
          ) : (
            <button
              onClick={next}
              className="flex-1 bg-maple hover:bg-maple-deep text-white font-bold px-6 py-3 rounded-[13px] min-w-[180px]"
            >
              {qIdx + 1 >= block.length ? "See what comes next →" : "Next question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

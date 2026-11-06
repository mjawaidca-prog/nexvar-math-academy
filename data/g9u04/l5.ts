// Lesson G9U04 L5 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";

export const G9U04L5_GOAL =
  "I can move between the unit's two families without prompting: isolate-and-root for x² = a and x² + c = 0 (counting solutions correctly), and solve-and-represent for linear inequalities (reversing only on a negative multiplier/divisor) - verifying everything by substitution or test values.";

export const G9U04L5_VOCAB = [
  { term: "Plus-or-minus (±)", def: "both signed roots travel together whenever a > 0 (from L1)." },
  { term: "No real solution", def: "the complete, provable answer when a square is set equal to a negative (from L1-L2)." },
  { term: "Boundary value", def: "where equality would hold; included exactly when the symbol carries its bar (from L3)." },
  { term: "Reversal", def: "the symbol flips when, and only when, both sides are multiplied or divided by a negative (from L4)." },
];

export const G9U04L5_TEACHING = {
  workedExample:
    "Solve x² - 60 = 0: isolate: x² = 60, so x = ±√60 (two solutions, exact form). Solve x² + 13 = 5: isolate: x² = -8, so no real solution. Solve x² + 7 = 7: isolate: x² = 0, so x = 0, ONE solution - the ± pair collapses when the target is 0. Say it plainly: every quadratic in this unit runs the same two beats - isolate, then read the target's sign. Positive: a ± pair. Zero: the single value 0. Negative: no real solution. The form of the question changes; the beats don't.",
  selfExplanation: {
    prompt: "x² + 7 = 7 has exactly one solution because...",
    choices: [
      "Isolating gives x² = 0, and 0's positive and negative roots are the same number",
      "The 7s cancel, so the equation is empty",
      "Because the ± pair collapses only when the target is negative",
    ],
    answer: "Isolating gives x² = 0, and 0's positive and negative roots are the same number",
  },
  paired: "Solve x² - 29 = 0 -> x² = 29, so x = ±√29 (two solutions)",
  faded:
    "\"x² + 3 = 12: isolate to get x² = 9, then x = ± ___\" -> 3",
};

export const G9U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² = 225.",
    answer: "x = ±15", accept: ["x = 15 or x = -15", "15 and -15"],
    visual: {
      kind: "numberLine",
      min: -17, max: 17, step: 1,
      points: [{ value: -15, label: "?", tone: "attention" }, { value: 15, label: "?", tone: "attention" }],
      caption:
        "The mirrored ? pair for x² = 225. Read the pair's distance from 0 off the axis — 225 is a perfect square — and give both signed solutions.",
    },
    hints: [
      "Perfect square or exact-root case? Whose square is 225?",
      "15 x 15 = 225 - and squaring erases sign, so the mirror value works too.",
      "Attach both signs to the root of 225.",
    ],
    wrongFeedback:
      "225 = 15², and both signs work: x = ±15.",
  },
  {
    n: 2, type: "short",
    question: "Solve x² + 40 = 0.",
    answer: "No real solution", accept: ["No real solution (isolating gives x² = -40)", "None"],
    hints: [
      "Isolate first - never conclude from the unsolved form.",
      "The isolated target is negative, and L1's rule for negative targets is absolute.",
      "Subtract 40 from both sides, read the target's sign, and state the conclusion with its reason.",
    ],
    wrongFeedback:
      "Isolate: x² = -40. A square is never negative: no real solution.",
  },
  {
    n: 3, type: "short",
    question: "Solve x² - 11 = 25.",
    answer: "x² = 36, so x = ±6", accept: ["x = ±6", "x = 6 or x = -6"],
    hints: [
      "This one isn't in isolated form yet - what's the first move?",
      "Add 11 to both sides; the target becomes a perfect square.",
      "Isolate fully, then attach both signs to its root.",
    ],
    wrongFeedback:
      "Isolate before rooting: x² = 25 + 11 = 36, so x = ±6. Rooting 25 and 11 separately is the trap.",
  },
  {
    n: 4, type: "mc",
    question: "The solution set of -2x > 8 is:",
    choices: ["x > -4", "x < -4", "x > 4", "x < 4"], answer: "x < -4",
    hints: [
      "A negative divisor is present - what happens to the symbol, and what happens to the boundary's sign?",
      "Dividing 8 by -2 gives -4, and the symbol reverses: > becomes <. Test option A's boundary region mentally: does 0 satisfy -2x > 8?",
      "Compute the boundary with the division, then choose the option carrying the reversed symbol.",
    ],
    wrongFeedback:
      "Divide by -2 and reverse the symbol: x < -4. Dividing by a negative flips > to <.",
  },
  {
    n: 5, type: "short",
    question: "Solve 3x - 8 ≤ 10.",
    answer: "x ≤ 6",
    hints: [
      "Reverse order: which attached operation comes off first?",
      "Add 8: 3x ≤ 18. Positive divisor - no reversal.",
      "Divide 18 by 3 and write the range with the unchanged symbol.",
    ],
    wrongFeedback:
      "Add 8: 3x ≤ 18; divide by the positive 3: x ≤ 6. No reversal - the divisor is positive.",
  },
  {
    n: 6, type: "short",
    question: "A square photo print has area 150 cm². Write an equation for its side length s and give the exact side length.",
    answer: "s² = 150, so s = √150 cm (about 12.2 cm); negative root rejected for a length",
    accept: ["s = √150 cm", "sqrt(150) cm", "√150"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["?", "?", "?", "?"], areaLabel: "150 cm²" }],
      caption:
        "The square photo print: covering 150 cm², every side the same ? length, so s² = 150. 150 is not a perfect square (144 < 150 < 169), so the exact side keeps its root sign — the negative root is rejected for a length, and the decimal is an approximation only.",
    },
    hints: [
      "The model is the same as every area item in the unit: side squared equals area.",
      "150 sits between 144 and 169 - not a perfect square - so the exact root stays in the answer.",
      "Write the equation, take the positive exact root, and mark the decimal as an approximation only.",
    ],
    wrongFeedback:
      "s² = 150, so s = √150 cm exactly (about 12.2 cm); the negative root is rejected for a length.",
  },
  {
    n: 7, type: "short",
    question: "Is -5 a solution of -2x - 1 ≤ 9? Show the test.",
    answer: "Yes: -2(-5) - 1 = 10 - 1 = 9, and 9 ≤ 9 (boundary value, included by ≤)",
    accept: ["Yes, 9 ≤ 9"],
    hints: [
      "Substitute carefully - the coefficient is negative, so watch the double negative.",
      "-2 x -5 = +10; then the -1. The result lands exactly on the boundary - which raises the L3 question: does this symbol include it?",
      "Evaluate the left side fully, then judge the ≤ statement with equality allowed.",
    ],
    wrongFeedback:
      "Show the test: -2(-5) - 1 = 9, and 9 ≤ 9 is true - the boundary counts because ≤ includes equality. Yes, -5 is a solution; the verdict needs the substitution with it.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah solves x² + 9 = 25 by writing \"x + 3 = 5, so x = 2.\" Find his error, solve correctly, and show by substitution that his answer fails while yours works.",
    answer: "x = ±4",
    accept: ["x = 4 or x = -4", "x = ±4"],
    hints: [
      "Test Noah's answer in the original before touching his method - what does it give?",
      "13 ≠ 25, so the method broke. Where? He rooted pieces of a sum. What must happen to the +9 before any root is legal?",
      "Isolate x² by subtracting 9, then take both signed roots of the result - and substitute both.",
    ],
    wrongFeedback:
      "√ does not distribute over a sum: √(x² + 9) ≠ x + 3. Isolate the squared term FIRST - only a lone square may be rooted.",
  },
  {
    n: 9, type: "short",
    question: "A gym bag weighs 3 kg empty. Gear of mass g kg is added, and the total must be LESS than 15 kg for a flight limit. Write an inequality for g and solve it.",
    answer: "3 + g < 15, so g < 12 kg", accept: ["g < 12", "g < 12 kg"],
    hints: [
      "Total = bag + gear, capped by the limit. \"Less than\" - strict or inclusive?",
      "3 + g < 15. Isolate g with the addition property - no reversal anywhere in sight.",
      "Subtract 3 from 15 and state the answer in kilograms.",
    ],
    wrongFeedback:
      "Total must be LESS than 15: 3 + g < 15, so g < 12 kg. Strict symbol - 12 itself is not allowed.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve -5x + 4 ≥ -11. Write the solution set in set-builder notation.",
    answer: "x ≤ 3; {x | x ≤ 3, x ∈ R}",
    accept: ["x ≤ 3; {x | x ≤ 3, x ∈ R}"],
    hints: [
      "Reverse order again: the +4 comes off before the x(-5) is touched. What's the intermediate inequality?",
      "-5x ≥ -15. The divisor is negative - the symbol flips, and the boundary lands at a positive value.",
      "Subtract 4, divide -15 by -5 with the reversal, package the set in braces with family R, then run both test values through the ORIGINAL inequality.",
    ],
    wrongFeedback:
      "Subtract 4: -5x ≥ -15. Divide by -5 and reverse: x ≤ 3, i.e. {x | x ≤ 3, x ∈ R}. Verify in the original: boundary x = 3 gives -11 ≥ -11 ✓; non-member x = 4 gives -16 ≥ -11, false.",
  },
];

// Lesson G9U04 L2 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";

export const G9U04L2_GOAL =
  "I can solve equations of the form x² + c = 0 (c an integer) by first isolating x², then applying the x² = a method - including recognizing when the isolated equation has no real solution - and verify by substitution.";

export const G9U04L2_VOCAB = [
  { term: "Isolate", def: "to get the squared term alone on one side: in x² - 49 = 0, isolating gives x² = 49." },
  { term: "Constant term", def: "the term with no variable: in x² + 16 = 0, the constant term is 16." },
  { term: "Rearranged form", def: "the same equation after a move: x² + c = 0 rearranges to x² = -c; nothing about the solutions changes." },
  { term: "Check by substitution", def: "replacing x with a claimed solution in the ORIGINAL equation and confirming both sides match (the habit that catches sign errors)." },
];

export const G9U04L2_TEACHING = {
  workedExample:
    "Solve x² - 49 = 0. Step 1: Isolate the squared term: add 49 to both sides - x² = 49. Step 2: This is now exactly an L1 equation: x = ±√49 = ±7. Step 3: Verify in the ORIGINAL (not the rearranged line): 7² - 49 = 49 - 49 = 0. (-7)² - 49 = 49 - 49 = 0. Say it plainly: x² + c = 0 is x² = a wearing a coat. The first move is always the same - move the constant across and change its sign - and after that move, L1 finishes the job.",
  selfExplanation: {
    prompt: "The first step in solving x² - 49 = 0 is to add 49 to both sides because...",
    choices: [
      "The goal is x² alone on one side, and adding 49 undoes the -49 attached to it",
      "Equations must always start with an addition",
      "Because subtracting 49 would change the equation, so you must take square roots first",
    ],
    answer: "The goal is x² alone on one side, and adding 49 undoes the -49 attached to it",
  },
  paired: "Solve x² - 25 = 0 and verify both solutions -> x² = 25, so x = ±5; check: 25 - 25 = 0 for both 5 and -5",
  faded:
    "\"x² + 9 = 34: subtract 9 from both sides to get x² = 25, then x = ± ___\" -> 5",
};

export const G9U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² - 81 = 0.",
    answer: "x = ±9", accept: ["x = 9 or x = -9", "9 and -9"],
    hints: [
      "What must be true before any square root appears - what is step one with a constant term present?",
      "Add 81 to both sides: the rearranged form is x² = 81, an L1 equation.",
      "Take both signed roots of the isolated value: x = ±√81 - evaluate the root.",
    ],
    wrongFeedback:
      "Isolate first: x² = 81, then root both sides with both signs: x = ±9.",
  },
  {
    n: 2, type: "short",
    question: "Solve x² + 25 = 0.",
    answer: "No real solution (isolating gives x² = -25)", accept: ["No real solution", "None"],
    hints: [
      "Isolate first - what does x² equal after the constant moves?",
      "x² = -25. Now L1's counting rule: can a square be negative?",
      "State the conclusion with its reason: the isolated target is negative, and squares are never negative.",
    ],
    wrongFeedback:
      "Isolate: x² = -25. A square is never negative, so there is no real solution - do not root a negative target.",
  },
  {
    n: 3, type: "short",
    question: "Solve x² - 7 = 0, giving exact solutions.",
    answer: "x = ±√7", accept: ["x = sqrt(7) or x = -sqrt(7)", "±√7"],
    hints: [
      "Isolate: which side does the 7 end up on, with which sign?",
      "x² = 7. 7 is not a perfect square, so the roots stay exact.",
      "Attach both signs to the exact root of the isolated value.",
    ],
    wrongFeedback:
      "Isolate: x² = 7. 7 is not a perfect square, so the exact answer is x = ±√7.",
  },
  {
    n: 4, type: "mc",
    question: "What is the correct FIRST step in solving x² + 5 = 30?",
    choices: [
      "Take the square root of both sides immediately",
      "Subtract 5 from both sides, then take square roots",
      "Add 5 to both sides, then take square roots",
      "Divide both sides by 2",
    ],
    answer: "Subtract 5 from both sides, then take square roots",
    hints: [
      "The constant is attached to x² - what undoes \"+5\"?",
      "Isolate first: the rearranged target must be a single number that x² equals. Adding 5 would make the constant bigger, not gone.",
      "Undo the +5 with its inverse operation, then the equation is in L1 form.",
    ],
    wrongFeedback:
      "Undo in reverse: the +5 attached to x² comes off first - subtract 5 from both sides (x² = 25), then take square roots. Rooting before isolating mixes the constant into the root.",
  },
  {
    n: 5, type: "short",
    question: "Solve x² + 12 = 4.",
    answer: "No real solution (x² = -8)", accept: ["No real solution", "None"],
    hints: [
      "Isolate before concluding anything - the plus sign alone does not decide.",
      "Subtract 12 from both sides: x² = 4 - 12.",
      "Evaluate the isolated target and apply the counting rule for a negative target.",
    ],
    wrongFeedback:
      "Isolate: x² = 4 - 12 = -8. Negative target: no real solution.",
  },
  {
    n: 6, type: "short",
    question: "A square photograph has area 98 cm². Using s for the side length, solve s² - 98 = 0 for the exact side length.",
    answer: "s = √98 cm (about 9.9 cm); the negative root is rejected for a length",
    accept: ["s = √98 cm", "sqrt(98) cm", "√98"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["?", "?", "?", "?"], areaLabel: "98 cm²" }],
      caption:
        "The square photograph: covering 98 cm², every side the same ? length. Isolate s² in s² − 98 = 0 and the ? side is its root — 98 is not a perfect square (81 < 98 < 100), so the exact side keeps its root sign, and a length takes the positive one.",
    },
    hints: [
      "Isolate s² - what is it equal to?",
      "98 is not a perfect square (81 < 98 < 100), so the exact root stays. A length then takes one sign only.",
      "s = √98 - give it exactly, and say why its negative twin is discarded here.",
    ],
    wrongFeedback:
      "s² - 98 = 0 gives s² = 98, so s = √98 cm exactly (about 9.9 cm); the negative root is rejected for a length.",
  },
  {
    n: 7, type: "short",
    question: "Solve x² - 169 = 0.",
    answer: "x = ±13", accept: ["x = 13 or x = -13", "13 and -13"],
    hints: [
      "Isolate the squared term - what does x² equal?",
      "x² = 169. Recognize the perfect square: 13 x 13.",
      "Attach both signs to the root of the isolated value.",
    ],
    wrongFeedback:
      "Isolate: x² = 169 = 13², so x = ±13.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco solves x² + 16 = 0 like this: \"x² = 16, so x = ±4.\" Find his mistake, give the correct conclusion, and use substitution to show his answer fails.",
    answer: "No real solution - isolating gives x² = -16",
    accept: ["No real solution - x² = -16", "No real solution - isolating gives x² = -16"],
    hints: [
      "Test his answer first: substitute 4 into the ORIGINAL equation. What do you get?",
      "4² + 16 = 32, not 0, so the solving went wrong. Replay his first move: what happened to the +16 as it crossed the equals sign?",
      "Undo +16 by subtracting 16 from both sides; the isolated target is negative - apply L1's counting rule.",
    ],
    wrongFeedback:
      "The constant changes sign when it crosses the equals sign - that's what \"undoing\" means. x² + 16 = 0 isolates to x² = -16. Check your answer in the ORIGINAL equation; Marco's 4 gives 32, not 0.",
  },
  {
    n: 9, type: "short",
    question: "A number squared, decreased by 144, is zero. Find all such numbers.",
    answer: "12 and -12", accept: ["x = ±12 (from x² - 144 = 0, so x² = 144)", "±12"],
    hints: [
      "Translate: \"a number squared, decreased by 144, is zero\" - write the equation in x² + c = 0 form.",
      "Isolate: x² = 144. Both signs survive here - nothing in the problem is a length.",
      "Take both signed roots of the isolated value; verify one by substitution into the original words.",
    ],
    wrongFeedback:
      "x² - 144 = 0 gives x² = 144, so the numbers are 12 and -12 - both signs square to 144.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve x² - 45 = 0 and x² + 45 = 0.",
    answer: "x = ±√45; no real solution",
    accept: ["±sqrt(45); none", "x = ±√45; no real solution"],
    hints: [
      "Isolate in both before solving either - what targets appear?",
      "One target is positive (exact roots, both signs), the other is negative - L1's rule treats them differently.",
      "For the positive target, attach ± to its exact root and verify by squaring in the original; for the negative target, state the conclusion with its reason.",
    ],
    wrongFeedback:
      "Isolate both before solving either: x² - 45 = 0 gives x² = 45, so x = ±√45 (check: (√45)² - 45 = 0). x² + 45 = 0 gives x² = -45 - a square is never negative, so no real solution.",
  },
];

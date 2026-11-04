// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U04-quadratics-inequalities.md (outcomes AB-G9-9A2/9A3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² = 324.",
    answer: "x = ±18", accept: ["x = 18 or x = -18", "18 and -18", "±18"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve x² + 50 = 10.",
    answer: "No real solution", accept: ["No real solution (isolate: x² = 10 - 50 = -40; a square is never negative)", "None"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve x² - 15 = 0, giving exact solutions.",
    answer: "x = ±√15", accept: ["x = √15 or x = -√15", "±sqrt(15)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "How many real solutions does x² = -25 have?",
    choices: ["2", "1", "0", "4"], answer: "0",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A square sticker has area 169 cm². What is the side length of the sticker?",
    answer: "13 cm", accept: ["13 cm (s² = 169, s = 13)", "13"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve x + 11 ≤ 20.",
    answer: "x ≤ 9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve -6x > 42.",
    answer: "x < -7", accept: ["x < -7 (divide by -6 and reverse: > becomes <)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben solves -5x ≥ 30 and writes \"x ≥ -6\". Find his error, give the correct solution set, and prove yours with a test value his set wrongly includes.",
    answer: "x ≤ -6",
    accept: ["Ben divided by -5 without reversing the symbol. Correct: x ≤ -6. Proof: x = -6 (boundary) satisfies the original: -5(-6) = 30 ≥ 30. Ben's set includes 0, which fails: -5(0) = 0 ≥ 30 is false.", "x ≤ -6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve 2x - 5 < 9. Write the solution set in set-builder notation and describe its number-line graph in words.",
    answer: "2x < 14, so x < 7. Set-builder: {x | x < 7, x ∈ R}. Graph in words: open circle at 7, arrow running to the left.",
    accept: ["x < 7; {x | x < 7, x ∈ R}; open circle at 7, arrow left", "x < 7"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve x² - 96 = 0 and verify both solutions by substitution in the original equation.",
    answer: "x² = 96, so x = ±√96. Verification: (√96)² - 96 = 0; (-√96)² - 96 = 0.",
    accept: ["x = ±√96", "±sqrt(96)"],
    hints: ["", "", ""],
  },
];

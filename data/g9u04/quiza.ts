// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U04-quadratics-inequalities.md (outcomes AB-G9-9A2/9A3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve x² = 256.",
    answer: "x = ±16", accept: ["x = 16 or x = -16", "16 and -16", "±16"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve x² + 18 = 0.",
    answer: "No real solution", accept: ["No real solution (isolate: x² = -18; a square is never negative)", "None"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve x² - 40 = 0, giving exact solutions.",
    answer: "x = ±√40", accept: ["x = √40 or x = -√40", "±sqrt(40)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "How many real solutions does x² = 0 have?",
    choices: ["0", "1", "2", "Infinitely many"], answer: "1",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A square plot of land has area 196 m². What is the side length of the plot?",
    answer: "14 m", accept: ["14 m (s² = 196, s = 14; negative root rejected for a length)", "14"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve x - 7 > 2.",
    answer: "x > 9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve -3x ≤ 27.",
    answer: "x ≥ -9", accept: ["x ≥ -9 (divide by -3 and reverse: ≤ becomes ≥)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara solves -2x + 6 < 0 by writing -2x < -6, then x < 3. Find her error, give the correct solution set, and prove yours with a test value her set wrongly excludes.",
    answer: "x > 3",
    accept: ["Tara divided by -2 without reversing the symbol. Correct: -2x < -6, so x > 3. Proof: x = 4 is in the corrected set and satisfies the original: -2(4) + 6 = -2 < 0. Tara's set wrongly excludes 4 - and wrongly includes 0, which fails: -2(0) + 6 = 6 < 0 is false.", "x > 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve 4x + 1 ≥ 17. Write the solution set in set-builder notation and describe its number-line graph in words.",
    answer: "4x ≥ 16, so x ≥ 4. Set-builder: {x | x ≥ 4, x ∈ R}. Graph in words: closed circle at 4, arrow running to the right.",
    accept: ["x ≥ 4; {x | x ≥ 4, x ∈ R}; closed circle at 4, arrow right", "x ≥ 4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve x² - 72 = 0 and verify both solutions by substitution in the original equation.",
    answer: "x² = 72, so x = ±√72. Verification: (√72)² - 72 = 72 - 72 = 0; (-√72)² - 72 = 0.",
    accept: ["x = ±√72", "±sqrt(72)"],
    hints: ["", "", ""],
  },
];

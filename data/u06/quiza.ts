// Quiz A - first attempt form
// Transcribed from curriculum/content/U06-QUIZ-A-and-B.md (outcome AB-MAT6-A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate: (6 + 4) x 3 - 5.",
    answer: "25",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "3^4 =",
    choices: ["12", "27", "81", "64"], answer: "81",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify: 8x - 3x + 2.",
    answer: "5x + 2", accept: ["5x+2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Expand: 5(y + 6).",
    answer: "5y + 30", accept: ["5y+30"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Three friends each buy a ticket that costs $8 plus a $4 booking fee. Write the expression with brackets and evaluate it to find the total cost.",
    answer: "$36", accept: ["3 x (8 + 4) = $36", "3 x (8 + 4) = 36", "36"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Simplify both sides of the equation 4m + 6 + 2m = 10 + 8 and write the simplified equation.",
    answer: "6m + 6 = 18", accept: ["6m+6=18"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which pair are like terms?",
    choices: ["5x and 5", "2y and 9y", "3a and 3b", "x and x^2"], answer: "2y and 9y",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - order of operations",
    question: "Evaluate: 2 + (5 - 2)^2 x 3.",
    answer: "29",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - solve and verify",
    question: "Solve 3x + 4 = 22, and verify your solution by substitution.",
    answer: "x = 6", accept: ["x=6", "6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "After spending $9, Leo has $23 left. Leo started with m dollars, so m - 9 = 23. How much did Leo start with?",
    answer: "$32", accept: ["m = 32", "32"],
    hints: ["", "", ""],
  },
];

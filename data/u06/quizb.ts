// Quiz B - retake form
// Transcribed from curriculum/content/U06-QUIZ-A-and-B.md (outcome AB-MAT6-A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate: 40 / (5 + 3) + 6.",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "2^6 =",
    choices: ["12", "36", "64", "26"], answer: "64",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify: 11k - 6k + 5.",
    answer: "5k + 5", accept: ["5k+5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Expand: 7(a + 2).",
    answer: "7a + 14", accept: ["7a+14"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A teacher packs 4 bags. Each bag holds 6 red pens and 3 blue pens. Write the expression with brackets and evaluate it to find the total number of pens.",
    answer: "36 pens", accept: ["4 x (6 + 3) = 36", "36"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Simplify both sides of the equation 9 + 3n + n = 5 + 12 and write the simplified equation.",
    answer: "4n + 9 = 17", accept: ["4n+9=17", "9 + 4n = 17"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which equation is simplified correctly?",
    choices: ["2x + 3 + x = 5x + 3", "6y - 2y = 4y", "4 + 4x = 8x", "3m + 3 = 6m"], answer: "6y - 2y = 4y",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - order of operations",
    question: "Evaluate: (7 - 4)^2 x 2 + 5.",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - solve and verify",
    question: "Solve 5n - 6 = 24, and verify your solution by substitution.",
    answer: "n = 6", accept: ["n=6", "6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Jae had some stickers. He gave away 12 and now has 19 left, so s - 12 = 19. How many stickers did Jae start with?",
    answer: "31 stickers", accept: ["s = 31", "31"],
    hints: ["", "", ""],
  },
];

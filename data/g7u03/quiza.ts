// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U03-QUIZ-A-and-B.md (outcome AB-MAT7-N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 5/11 + 4/11 = ___",
    answer: "9/11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Add: 1/2 + 3/8 = ___",
    choices: ["4/10", "7/8", "3/8", "5/8"], answer: "7/8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Subtract: 11/12 - 5/6 = ___",
    answer: "1/12",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A board 2 3/5 m long and a board 1 1/2 m long are placed end to end. What is their total length?",
    answer: "4 1/10 m", accept: ["41/10", "41/10 m", "4 1/10"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Add: 3 7/9 + 2 2/3 = ___",
    answer: "6 4/9", accept: ["58/9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 9/10 - 1/4 = ___",
    choices: ["8/6", "13/20", "3/5", "7/10"], answer: "13/20",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Subtract: 7/9 - 1/3 = ___",
    answer: "4/9",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - unlike-denominator addition",
    question: "Add: 5/6 + 3/8 = ___",
    answer: "1 5/24", accept: ["29/24"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - mixed-number subtraction with regrouping",
    question: "Subtract: 6 1/5 - 2 3/4 = ___",
    answer: "3 9/20", accept: ["69/20"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Ben made 5 1/4 L of lemonade and sold 3 5/8 L. How much lemonade is left?",
    answer: "1 5/8 L", accept: ["13/8", "13/8 L", "1 5/8"],
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// CCSS 5.OA.A.2, 5.NBT.A.2
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write an expression for: add 6 and 8, then multiply by 3.",
    answer: "3 x (6 + 8)", accept: ["3x(6+8)", "(6 + 8) x 3"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Without evaluating: 5 x (40 + 6) is how many times as large as (40 + 6)?",
    answer: "5", accept: ["5 times as large", "5 times"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "10^4 = ___",
    answer: "10000", accept: ["10,000"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "2.7 x 10^2 = ___",
    answer: "270", accept: ["270 dollars", "$270"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "840 / 10^2 = ___",
    answer: "8.4", accept: ["8.40"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which expression records: divide 20 by 4, then add 9?",
    choices: ["20 / (4 + 9)", "20 / 4 + 9", "(20 + 9) / 4", "4 / 20 + 9"], answer: "20 / 4 + 9",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression is 2 times as large as (17 + 3)?",
    choices: ["(17 + 3) + 2", "17 + 3 x 2", "2 + 17 + 3", "2 x (17 + 3)"], answer: "2 x (17 + 3)",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia records \"add 5 and 6, then multiply by 4\" as 5 + 6 x 4. Her expression multiplies before adding, so it records the wrong calculation. What is the value of the CORRECT expression?",
    answer: "44", accept: ["44 dollars", "$44"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the value of (9 - 4) x 6?",
    answer: "30", accept: ["30 dollars", "$30"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) 6.3 x 10^2 = ___ (b) 290 / 10^2 = ___",
    answer: "(a) 630 (b) 2.9", accept: ["630 and 2.9", "(a) 630. (b) 2.9"],
    hints: ["", "", ""],
  },
];

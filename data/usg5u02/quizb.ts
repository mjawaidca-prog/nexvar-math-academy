// Quiz B - parallel retake form
// CCSS 5.OA.A.2, 5.NBT.A.2
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write an expression for: add 7 and 5, then multiply by 2.",
    answer: "2 x (7 + 5)", accept: ["2x(7+5)", "(7 + 5) x 2"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Without evaluating: 3 x (50 + 8) is how many times as large as (50 + 8)?",
    answer: "3", accept: ["3 times as large", "3 times"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "10^5 = ___",
    answer: "100000", accept: ["100,000"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "8.1 x 10^2 = ___",
    answer: "810", accept: ["810 dollars", "$810"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "960 / 10^2 = ___",
    answer: "9.6", accept: ["9.60"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which expression records: multiply 5 by 9, then subtract 4?",
    choices: ["5 x (9 - 4)", "5 x 9 - 4", "(5 - 4) x 9", "9 - 5 x 4"], answer: "5 x 9 - 4",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which expression is 4 times as large as (11 + 6)?",
    choices: ["4 x (11 + 6)", "(11 + 6) + 4", "11 + 6 x 4", "4 + 11 + 6"], answer: "4 x (11 + 6)",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo records \"add 3 and 8, then multiply by 5\" as 3 + 8 x 5. His expression multiplies before adding, so it records the wrong calculation. What is the value of the CORRECT expression?",
    answer: "55", accept: ["55 dollars", "$55"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the value of (12 - 7) x 4?",
    answer: "20", accept: ["20 dollars", "$20"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) 4.25 x 10^2 = ___ (b) 6100 / 10^3 = ___",
    answer: "(a) 425 (b) 6.1", accept: ["425 and 6.1", "(a) 425. (b) 6.1"],
    hints: ["", "", ""],
  },
];

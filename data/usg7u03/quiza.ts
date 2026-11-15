// Quiz A - first attempt form
// CCSS 7.EE.A.2, 7.EE.B.4b
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite t + 0.07t as a single term.",
    answer: "1.07t", accept: ["1.07 t"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A $120 jacket is discounted 15%. What is the sale price?",
    answer: "$102", accept: ["102", "102 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The expression z - 0.10z equals:",
    choices: ["0.10z", "0.90z", "1.10z", "z"], answer: "0.90z",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve the inequality: 2x + 9 >= 25.",
    answer: "x >= 8", accept: ["x>=8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The graph of x < -1 is:",
    choices: [
      "Closed circle at -1, shading to the left",
      "Open circle at -1, shading to the right",
      "Open circle at -1, shading to the left",
      "Closed circle at -1, shading to the right",
    ],
    answer: "Open circle at -1, shading to the left",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write an inequality for: 'The temperature t is at most 95 degrees.'",
    answer: "t <= 95", accept: ["t<=95"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve the inequality: 8x - 4 > 44.",
    answer: "x > 6", accept: ["x>6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For a 15% DECREASE, Ben uses the multiplier 1.15. Find Ben's mistake: what is the correct multiplier?",
    answer: "0.85", accept: ["the multiplier is 0.85", "x 0.85"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A gym costs $30 to join plus $10 per month. You can spend at most $130 in total. Solve an inequality for the number of months m you can stay.",
    answer: "m <= 10", accept: ["m<=10", "10 months or fewer"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rewrite w + 0.20w as a single term. (b) Solve the inequality: 3x + 1 < 16.",
    answer: "(a) 1.20w (b) x < 5", accept: ["1.2w; x < 5", "1.20w; x<5", "(a) 1.2w. (b) x < 5."],
    hints: ["", "", ""],
  },
];

// Quiz B - parallel retake form
// CCSS 7.EE.A.2, 7.EE.B.4b
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite s + 0.11s as a single term.",
    answer: "1.11s", accept: ["1.11 s"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A pair of $80 shoes is discounted 25%. What is the sale price?",
    answer: "$60", accept: ["60", "60 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The expression k - 0.30k equals:",
    choices: ["0.30k", "1.30k", "0.70k", "k"], answer: "0.70k",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve the inequality: 5y - 5 <= 30.",
    answer: "y <= 7", accept: ["y<=7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The graph of x >= 2 is:",
    choices: [
      "Open circle at 2, shading to the right",
      "Closed circle at 2, shading to the left",
      "Open circle at 2, shading to the left",
      "Closed circle at 2, shading to the right",
    ],
    answer: "Closed circle at 2, shading to the right",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write an inequality for: 'At least 12 people (p) must sign up for the trip to run.'",
    answer: "p >= 12", accept: ["p>=12"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve the inequality: 4 + 2x > 18.",
    answer: "x > 7", accept: ["x>7"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 3x + 6 < 24, Ana writes x < 10, saying: \"I added 6 to 24, then divided by 3.\" Find Ana's mistake: what is the correct solution?",
    answer: "x < 6", accept: ["x<6", "subtract 6 first: x < 6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Concert tickets cost $8 each, plus a $6 service fee on the whole order. You have $70. Solve an inequality for the number of tickets t you can buy.",
    answer: "t <= 8", accept: ["t<=8", "8 tickets or fewer"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rewrite d - 0.05d as a single term. (b) Solve the inequality: 6x - 3 >= 21.",
    answer: "(a) 0.95d (b) x >= 4", accept: ["0.95d; x >= 4", "0.95d; x>=4", "(a) 0.95d. (b) x >= 4."],
    hints: ["", "", ""],
  },
];

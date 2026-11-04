// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/U03-QUIZ-A-and-B.md (outcome AB-MAT6-N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply: 312 x 24 = ___",
    answer: "7,488", accept: ["7488"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Divide, writing the remainder as a decimal: 138 / 8 = ___",
    answer: "17.25",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Multiply: 7.24 x 15 = ___",
    answer: "108.60", accept: ["108.6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Divide: 58.8 / 7 = ___",
    answer: "8.4", accept: ["8.40"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The best estimate for 39 x 6.1 is:",
    choices: ["24", "240", "2,400", "60"], answer: "240",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A concert ticket costs $11.25. How much do 16 tickets cost?",
    answer: "$180.00", accept: ["180", "180.00", "$180"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "34.5 L of juice is poured equally into 5 jugs. How many litres are in each jug?",
    answer: "6.9 L", accept: ["6.9", "6.90 L", "6.90"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - decimal multiplication",
    question: "Multiply: 4.25 x 18 = ___",
    answer: "76.50", accept: ["76.5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - division with decimal remainder",
    question: "Divide, writing the remainder as a decimal: 74 / 8 = ___",
    answer: "9.25",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    question: "A student calculates 18 x 2.6 = 468. Which statement is correct?",
    choices: [
      "468 is correct - the digits are in the right order",
      "The correct product is 4.68, because the answer must be smaller than both numbers",
      "468 is impossible: 18 x 2.6 must be between 10 x 2 = 20 and 20 x 3 = 60, so the correct product is 46.8",
      "There is no way to tell without redoing the whole multiplication",
    ],
    answer: "468 is impossible: 18 x 2.6 must be between 10 x 2 = 20 and 20 x 3 = 60, so the correct product is 46.8",
    hints: ["", "", ""],
  },
];

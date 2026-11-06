// Quiz A - first attempt form
// Transcribed from curriculum/content/U03-QUIZ-A-and-B.md (outcome AB-MAT6-N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply: 234 x 17 = ___",
    answer: "3,978", accept: ["3978"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Divide, writing the remainder as a decimal: 157 / 4 = ___",
    answer: "39.25",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Multiply: 6.35 x 12 = ___",
    answer: "76.20", accept: ["76.2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Divide: 45.6 / 8 = ___",
    answer: "5.7", accept: ["5.70"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The best estimate for 51 x 4.9 is:",
    choices: ["25", "250", "2,500", "50"], answer: "250",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A team shirt costs $12.50. How much do 14 shirts cost?",
    answer: "$175.00", accept: ["175", "175.00", "$175"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A 27.2 m rope is cut into 8 equal pieces. How long is each piece?",
    answer: "3.4 m", accept: ["3.4", "3.40 m", "3.40"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - decimal multiplication",
    question: "Multiply: 3.75 x 24 = ___",
    answer: "90.00", accept: ["90", "90.0"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - division with decimal remainder",
    question: "Divide, writing the remainder as a decimal: 87 / 5 = ___",
    answer: "17.4",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    question: "A student calculates 22 x 3.4 = 748. Which statement is correct?",
    choices: [
      "748 is correct - the digits are in the right order",
      "748 is impossible: 22 x 3.4 must be between 20 x 3 = 60 and 30 x 4 = 120, so the correct product is 74.8",
      "The correct product is 7.48, because both numbers are small",
      "There is no way to tell without redoing the whole multiplication",
    ],
    answer: "748 is impossible: 22 x 3.4 must be between 20 x 3 = 60 and 30 x 4 = 120, so the correct product is 74.8",
    hints: ["", "", ""],
  },
];

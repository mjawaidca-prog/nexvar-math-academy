// Quiz B - parallel retake form
// CCSS 8.EE.A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute (4 x 10^5)(2 x 10^3). Give the answer in scientific notation.",
    answer: "8 x 10^8", accept: ["8x10^8", "800000000", "800,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute (9.6 x 10^6) / (3.2 x 10^2). Give the answer in scientific notation.",
    answer: "3 x 10^4", accept: ["3x10^4", "30000", "30,000"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "(7 x 10^2)(3 x 10^4) equals:",
    choices: ["2.1 x 10^6", "2.1 x 10^7", "21 x 10^7", "10 x 10^6"], answer: "2.1 x 10^7",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute 7 x 10^5 + 2 x 10^4. Give the answer in scientific notation.",
    answer: "7.2 x 10^5", accept: ["7.2x10^5", "720000", "720,000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A calculator displays 2.9E5. As an ordinary number this is:",
    choices: ["29,000", "290,000", "2,900,000", "0.000029"], answer: "290,000",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Compute 8 x 10^6 - 5 x 10^5. Give the answer in scientific notation.",
    answer: "7.5 x 10^6", accept: ["7.5x10^6", "7500000", "7,500,000"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute (3.5 x 10^5)(2 x 10^2). Give the answer in scientific notation.",
    answer: "7 x 10^7", accept: ["7x10^7", "70000000", "70,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar computes 5 x 10^4 + 5 x 10^4 by multiplying: '5 x 5 = 25 and 4 + 4 = 8, so 25 x 10^8.' Find Omar's mistake: what is the correct sum, in scientific notation?",
    answer: "1 x 10^5", accept: ["1x10^5", "100000", "100,000"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute (4.8 x 10^7) / (2 x 10^3). Give the answer in scientific notation.",
    answer: "2.4 x 10^4", accept: ["2.4x10^4", "24000", "24,000"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute 3.2 x 10^6 - 2 x 10^5 in scientific notation. (b) Write the answer from (a) as an ordinary number.",
    answer: "(a) 3 x 10^6 (b) 3,000,000", accept: ["3 x 10^6; 3000000", "3x10^6; 3,000,000", "(a) 3 x 10^6. (b) 3,000,000."],
    hints: ["", "", ""],
  },
];

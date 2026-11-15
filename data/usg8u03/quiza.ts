// Quiz A - first attempt form
// CCSS 8.EE.A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute (3 x 10^4)(5 x 10^2). Give the answer in scientific notation.",
    answer: "1.5 x 10^7", accept: ["1.5x10^7", "15000000", "15,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute (9 x 10^8) / (4.5 x 10^2). Give the answer in scientific notation.",
    answer: "2 x 10^6", accept: ["2x10^6", "2000000", "2,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "(2 x 10^5)(6 x 10^5) equals, in scientific notation:",
    choices: ["1.2 x 10^11", "12 x 10^10", "8 x 10^10", "1.2 x 10^10"], answer: "1.2 x 10^11",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute 4 x 10^6 + 3 x 10^5. Give the answer in scientific notation.",
    answer: "4.3 x 10^6", accept: ["4.3x10^6", "4300000", "4,300,000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A calculator displays 7.5E6. In scientific notation this is:",
    choices: ["7.5 x 10^5", "7.5 x 10^6", "75 x 10^6", "7.5 x 10^-6"], answer: "7.5 x 10^6",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Compute 6 x 10^7 - 4 x 10^6. Give the answer in scientific notation.",
    answer: "5.6 x 10^7", accept: ["5.6x10^7", "56000000", "56,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute (1.5 x 10^4)(2 x 10^3). Give the answer in scientific notation.",
    answer: "3 x 10^7", accept: ["3x10^7", "30000000", "30,000,000"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nina computes (6 x 10^7) / (2 x 10^2) as 3 x 10^9, saying: 'I divided the coefficients and ADDED the exponents.' Find Nina's mistake: what is the correct quotient?",
    answer: "3 x 10^5", accept: ["3x10^5", "300000", "subtract the exponents: 3 x 10^5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute (2.5 x 10^6) / (5 x 10^2). Give the answer in scientific notation.",
    answer: "5 x 10^3", accept: ["5x10^3", "5000", "5,000"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute (6 x 10^4)(3 x 10^-1) in scientific notation. (b) Write the answer from (a) as an ordinary number.",
    answer: "(a) 1.8 x 10^4 (b) 18,000", accept: ["1.8 x 10^4; 18000", "1.8x10^4; 18,000", "(a) 1.8 x 10^4. (b) 18,000."],
    hints: ["", "", ""],
  },
];

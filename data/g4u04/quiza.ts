// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U04-multiply-divide.md (outcome AB-G4-4N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7 x 9 = ___",
    answer: "63",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "96 / 8 = ___",
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "47 x 100 =",
    choices: ["470", "4,700", "47,000", "407"], answer: "4,700",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply 231 x 4 using partial products. Show the three parts and the total.",
    answer: "924", accept: ["924 (200 x 4 = 800, 30 x 4 = 120, 1 x 4 = 4; 800 + 120 + 4 = 924)", "800 + 120 + 4 = 924"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "458 x 3 = ___ (use the standard algorithm)",
    answer: "1,374", accept: ["1374"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "936 / 4 = ___",
    answer: "234",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "365 marbles are shared equally into 6 bags. How many marbles are in each bag, and how many marbles are left over?",
    answer: "60 marbles in each bag, 5 left over", accept: ["60 r 5", "60 each, 5 left over", "60, remainder 5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli computes 357 x 2 like this: \"7 x 2 = 14, write 4, carry 1. 5 x 2 = 10, write 0, carry 1. 3 x 2 = 6, plus the carried 1 is 7. Answer: 704.\" Find Eli's mistake and give the correct product.",
    answer: "714", accept: ["Eli multiplied 5 x 2 = 10 and wrote 0 but never ADDED the carried 1 in the tens step. Correct tens step: 10 + 1 = 11 - write 1, carry 1; hundreds: 3 x 2 + 1 = 7. Correct product: 714", "714 - Eli forgot to add the carried 1 in the tens column"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Each of 4 buses carries 212 students on a trip. ABOUT how many students is that in total? Estimate by rounding 212 to the nearest hundred.",
    answer: "About 800 students", accept: ["About 800", "800 students (200 x 4 = 800; exact total 848)", "800"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "745 / 6 = ___ Give the quotient and remainder, and check your answer by multiplication.",
    answer: "124 r 1", accept: ["124 r 1 (check: 124 x 6 = 744, + 1 = 745)", "124 remainder 1", "124, remainder 1"],
    hints: ["", "", ""],
  },
];

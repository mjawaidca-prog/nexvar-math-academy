// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G4U04-multiply-divide.md (outcome AB-G4-4N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "8 x 6 = ___",
    answer: "48",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "84 / 7 = ___",
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "63 x 1000 =",
    choices: ["630", "6,300", "63,000", "16,300"], answer: "63,000",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply 142 x 3 using partial products. Show the three parts and the total.",
    answer: "426", accept: ["426 (100 x 3 = 300, 40 x 3 = 120, 2 x 3 = 6; 300 + 120 + 6 = 426)", "300 + 120 + 6 = 426"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "367 x 4 = ___ (use the standard algorithm)",
    answer: "1,468", accept: ["1468"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "848 / 8 = ___",
    answer: "106",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "274 stickers are shared equally into 5 albums. How many stickers are in each album, and how many stickers are left over?",
    answer: "54 stickers in each album, 4 left over", accept: ["54 r 4", "54 each, 4 left over", "54, remainder 4"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe computes 248 x 3 like this: \"8 x 3 = 24, write 4, carry 2. 4 x 3 = 12, write 2, carry 1. 2 x 3 = 6, plus the carried 1 is 7. Answer: 724.\" Find Zoe's mistake and give the correct product.",
    answer: "744", accept: ["Zoe multiplied 4 x 3 = 12 and wrote 2 but never ADDED the carried 2 in the tens step. Correct tens step: 12 + 2 = 14 - write 4, carry 1; hundreds: 2 x 3 + 1 = 7. Correct product: 744", "744 - Zoe forgot to add the carried 2 in the tens column"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Each of 3 trucks carries 318 boxes. ABOUT how many boxes is that in total? Estimate by rounding 318 to the nearest hundred.",
    answer: "About 900 boxes", accept: ["About 900", "900 boxes (300 x 3 = 900; exact total 954)", "900"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "658 / 5 = ___ Give the quotient and remainder, and check your answer by multiplication.",
    answer: "131 r 3", accept: ["131 r 3 (check: 131 x 5 = 655, + 3 = 658)", "131 remainder 3", "131, remainder 3"],
    hints: ["", "", ""],
  },
];

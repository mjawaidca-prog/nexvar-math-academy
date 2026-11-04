// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G5U04-multiply-divide.md (outcome AB-G5-5N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 43 x 12 by splitting one factor. Show the partial products.",
    answer: "516", accept: ["516 (43 x 10 = 430; 43 x 2 = 86)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute 367 x 24 with the standard algorithm. Write both rows.",
    answer: "8,808", accept: ["8808", "8,808 (rows 1,468 and 7,340)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "238 x 45 = ?",
    choices: ["10,610", "10,710", "1,071", "9,710"], answer: "10,710",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute 936 / 4 and check by multiplying.",
    answer: "234", accept: ["234 (check 234 x 4 = 936)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "317 students cross a river on boats that hold 8 students each. How many boats are needed so that every student crosses?",
    answer: "40 boats", accept: ["40", "40 boats (317 / 8 = 39 r 5; round up)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A print shop prints 144 posters in each batch and runs 52 batches. How many posters is that in total?",
    answer: "7,488 posters", accept: ["7,488", "7488 posters"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "876 raffle tickets are shared equally among 6 schools. How many tickets does each school get?",
    answer: "146 tickets", accept: ["146"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 852 / 6, Lena gets 112. Check her answer by multiplying, find her mistake, and give the correct quotient.",
    answer: "142", accept: ["Check: 112 x 6 = 672, not 852 - Lena is wrong. She shared 85 tens as \"11\" instead of 14 (85 / 6 = 14 r 1), losing 3 tens. Correct quotient: 142 (142 x 6 = 852).", "Correct quotient 142"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Estimate 487 x 31. State the rounded factors you used.",
    answer: "About 15,000", accept: ["About 15,000 (500 x 30; exact 15,097)", "15,000"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A collector buys 24 packs of 15 cards and shares all the cards equally among 9 friends. How many cards does each friend get? Show both steps.",
    answer: "40 cards per friend", accept: ["Step 1: 24 x 15 = 360 cards. Step 2: 360 / 9 = 40 cards per friend.", "40"],
    hints: ["", "", ""],
  },
];

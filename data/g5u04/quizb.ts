// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G5U04-multiply-divide.md (outcome AB-G5-5N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 43 x 12 by splitting one factor.",
    answer: "516", accept: ["516 (43 x 10 = 430; 43 x 2 = 86)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute 367 x 24 with the standard algorithm.",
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
    question: "Compute 936 / 4.",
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
      "For 314 x 27, Noah writes row 1 as 2,198 (314 x 7) and row 2 as 628 (314 x 2), giving a total of 2,826. Find Noah's mistake and give the correct product.",
    answer: "8,478", accept: ["Row 2 must multiply by 20, not 2 - the 2 in 27 is 2 tens. Row 2 should be 314 x 20 = 6,280. Correct product: 2,198 + 6,280 = 8,478.", "Correct product 8,478"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Estimate 398 x 47. State the rounded factors you used.",
    answer: "About 20,000", accept: ["About 20,000 (400 x 50; exact 18,706)", "20,000"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A collector buys 24 packs of 15 cards and shares all the cards equally among 9 friends. How many cards does each friend get?",
    answer: "40 cards per friend", accept: ["Step 1: 24 x 15 = 360 cards. Step 2: 360 / 9 = 40 cards per friend.", "40"],
    hints: ["", "", ""],
  },
];

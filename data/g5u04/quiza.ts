// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U04-multiply-divide.md (outcome AB-G5-5N4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 34 x 21 by splitting one factor. Show the partial products.",
    answer: "714", accept: ["714 (34 x 20 = 680; 34 x 1 = 34)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute 256 x 38 with the standard algorithm. Write both rows.",
    answer: "9,728", accept: ["9728", "9,728 (rows 2,048 and 7,680)"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "412 x 15 = ?",
    choices: ["6,080", "6,180", "618", "61,800"], answer: "6,180",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute 735 / 3 and check by multiplying.",
    answer: "245", accept: ["245 (check 245 x 3 = 735)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "263 students are going on a trip in cars that hold 6 students each. How many cars are needed to carry everyone?",
    answer: "44 cars", accept: ["44", "44 cars (263 / 6 = 43 r 5; round up)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A book has 128 pages. A school buys 36 copies. How many pages is that in total?",
    answer: "4,608 pages", accept: ["4,608", "4608 pages"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "945 treats are shared equally among 9 classes. How many treats does each class get?",
    answer: "105 treats", accept: ["105"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 243 x 26, Dev writes row 1 as 1,458 (243 x 6) and row 2 as 486 (243 x 2), giving a total of 1,944. Find Dev's mistake and give the correct product.",
    answer: "6,318", accept: ["Row 2 must multiply by 20, not 2 - the 2 in 26 is 2 tens. Row 2 should be 243 x 20 = 4,860. Correct product: 1,458 + 4,860 = 6,318.", "Correct product 6,318"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Estimate 612 x 49. State the rounded factors you used.",
    answer: "About 30,000", accept: ["About 30,000 (600 x 50; exact 29,988)", "30,000"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A store receives 18 boxes of 24 juice cans and shares all the cans equally among 8 fridges. How many cans go in each fridge? Show both steps.",
    answer: "54 cans per fridge", accept: ["Step 1: 18 x 24 = 432 cans. Step 2: 432 / 8 = 54 cans per fridge.", "54"],
    hints: ["", "", ""],
  },
];

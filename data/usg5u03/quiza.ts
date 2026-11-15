// Quiz A - first attempt form
// CCSS 5.MD.B.2. Data set for Q1-Q7 and Q9 (stated in each stem):
// ribbon lengths in inches: 1/2, 3/4, 1/2, 1, 3/4, 1/2.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line plot shows ribbon lengths, in inches: 1/2, 3/4, 1/2, 1, 3/4, 1/2. How many ribbons are exactly 1/2 inch long?",
    answer: "3 ribbons", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), how many ribbons were measured in all?",
    answer: "6 ribbons", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), what is the most common ribbon length?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), what is the total length of all the ribbons?",
    answer: "4 inches", accept: ["4", "4 in"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), what is the difference between the longest and the shortest ribbon?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), the total length is 4 inches. If that total were redistributed equally among the 6 ribbons, how long would each ribbon be?",
    answer: "2/3 inch", accept: ["2/3", "2/3 in"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Using the same ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), how many ribbons are longer than 1/2 inch?",
    answer: "3 ribbons", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Four screws measure 3/8 inch, 5/8 inch, 3/8 inch and 7/8 inch. Lee adds them and says the total is 2 inches. Find Lee's mistake: what is the total really?",
    answer: "2 1/4 inches", accept: ["18/8", "9/4", "2 1/4", "2 1/4 in"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Using the ribbon data (1/2, 3/4, 1/2, 1, 3/4, 1/2, in inches), how many ribbons are shorter than 1 inch?",
    answer: "5 ribbons", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Four cords measure 3/8 inch, 5/8 inch, 7/8 inch and 1/8 inch. (a) What is their total length? (b) If that total were redistributed equally among the 4 cords, how long would each cord be?",
    answer: "(a) 2 inches (b) 1/2 inch", accept: ["2; 1/2", "(a) 2 in. (b) 1/2 in"],
    hints: ["", "", ""],
  },
];

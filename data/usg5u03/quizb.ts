// Quiz B - parallel retake form
// CCSS 5.MD.B.2. Data set for Q1-Q7 and Q9 (stated in each stem):
// string lengths in inches: 1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line plot shows string lengths, in inches: 1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4. How many strings are exactly 1/4 inch long?",
    answer: "2 strings", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), how many strings were measured in all?",
    answer: "8 strings", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), what is the most common string length?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), what is the total length of all the strings?",
    answer: "4 inches", accept: ["4", "4 in"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), what is the difference between the longest and the shortest string?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), the total length is 4 inches. If that total were redistributed equally among the 8 strings, how long would each string be?",
    answer: "1/2 inch", accept: ["1/2", "1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Using the same string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), how many strings are longer than 1/2 inch?",
    answer: "2 strings", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Five nails measure 1/2 inch, 1/4 inch, 3/4 inch, 1/4 inch and 3/4 inch. Ana adds them and says the total is 2 1/4 inches. Find Ana's mistake: what is the total really?",
    answer: "2 1/2 inches", accept: ["5/2", "2 1/2", "2 1/2 in"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Using the string data (1/4, 1/4, 1/2, 1/2, 1/2, 1/2, 3/4, 3/4, in inches), how many strings are shorter than 3/4 inch?",
    answer: "6 strings", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Six strips measure 1/8 inch, 3/8 inch, 5/8 inch, 7/8 inch, 1/4 inch and 3/4 inch. (a) What is their total length? (b) If that total were redistributed equally among the 6 strips, how long would each strip be?",
    answer: "(a) 3 inches (b) 1/2 inch", accept: ["3; 1/2", "(a) 3 in. (b) 1/2 in"],
    hints: ["", "", ""],
  },
];

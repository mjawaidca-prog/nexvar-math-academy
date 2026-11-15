// Quiz B - parallel retake form
// US G6 6.SP.A.2, 6.SP.A.3, 6.SP.B.4, 6.SP.B.5
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question is NOT a statistical question?",
    choices: ["How many hours do students sleep each night?", "How tall are the players on the team?", "How many pages are in this book?", "How much rain fell each day this week?"], answer: "How many pages are in this book?",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the mean of 4, 8, 12, 16.",
    answer: "10", accept: ["10 points"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the median of 5, 14, 8, 20, 11.",
    answer: "11", accept: ["11 points"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the interquartile range of 3, 6, 8, 10, 13, 15, 17.",
    answer: "9", accept: ["IQR 9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the mean absolute deviation of 5, 8, 12, 15.",
    answer: "3.5", accept: ["3 1/2", "MAD 3.5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A dot plot has stacks: value 2: 1 dot, value 3: 3 dots, value 4: 2 dots, value 5: 1 dot. How many dots sit above values less than 4?",
    answer: "4", accept: ["4 dots"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A box plot is built from the data 10, 20, 25, 30, 35, 40, 50. What is the interquartile range shown on the box plot?",
    answer: "20", accept: ["IQR 20"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the data set 1, 3, 5, 7, 9, 11, 13, Lee says: \"The interquartile range is 12, the maximum minus the minimum.\" Find Lee's mistake: what is the correct interquartile range?",
    answer: "8", accept: ["IQR 8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A data set has one extreme value far from the rest. Which measure of spread is usually the better summary?",
    choices: ["The range", "The maximum", "The interquartile range", "The mean"], answer: "The interquartile range",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the data set 8, 12, 16, 20, 24: (a) find the mean. (b) find the median.",
    answer: "(a) 16 (b) 16", accept: ["16; 16", "(a) 16. (b) 16"],
    hints: ["", "", ""],
  },
];

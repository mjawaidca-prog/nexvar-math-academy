// Quiz A - first attempt form
// US G6 6.SP.A.2, 6.SP.A.3, 6.SP.B.4, 6.SP.B.5
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question is a statistical question?",
    choices: ["How many minutes long is lunch today?", "How many minutes do students spend on homework each night?", "How many students are in Room 12?", "What is the first month of the year?"], answer: "How many minutes do students spend on homework each night?",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the mean of 5, 7, 9, 11, 13.",
    answer: "9", accept: ["9 points"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the median of 4, 10, 7, 16, 13.",
    answer: "10", accept: ["10 points"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the interquartile range of 2, 4, 5, 7, 9, 11, 12.",
    answer: "7", accept: ["IQR 7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the mean absolute deviation of 6, 9, 11, 14.",
    answer: "2.5", accept: ["2 1/2", "MAD 2.5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Scores: 3, 4, 5, 5, 6, 7, 7, 7, 8, 9. In a histogram with bins 3-5, 6-7 and 8-9, what is the frequency of the bin 8-9?",
    answer: "2", accept: ["frequency 2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A box plot is built from the data 20, 30, 40, 50, 60, 70, 80. What is the median shown on the box plot?",
    answer: "50", accept: ["50 points"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom finds the mean of 6, 12, 18 by adding and dividing by 2, getting 18. Find Tom's mistake: what is the correct mean?",
    answer: "12", accept: ["12 points"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Data are mostly clustered from 20 to 30, with one value at 95. Which measure of center best describes a typical value?",
    choices: ["The mean", "The median", "The maximum", "The range"], answer: "The median",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the data set 5, 10, 15, 20, 25: (a) find the mean. (b) find the median.",
    answer: "(a) 15 (b) 15", accept: ["15; 15", "(a) 15. (b) 15"],
    hints: ["", "", ""],
  },
];

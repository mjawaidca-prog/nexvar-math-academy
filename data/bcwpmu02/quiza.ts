// Quiz A - first attempt form (BC Workplace 10, central tendency and graphs)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCWPMU02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 5, 8, 7, 12.",
    answer: "8", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the median of 2, 9, 4, 7, 11.",
    answer: "7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the mode of 3, 3, 6, 9, 6, 6.",
    answer: "6", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the range of 25, 9, 31, 14.",
    answer: "22", accept: ["22"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is the median of 5, 15, 10, 20?",
    choices: ["10", "12.5", "15", "20"], answer: "12.5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Four workers earn tips of $20, $30, $25, and $45. What is the mean tip?",
    answer: "$30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A poster doubles a coin icon's height and width to show that pay doubled. By what factor does the coin's AREA grow?",
    answer: "4", accept: ["4 times", "four times", "x4"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For the data 6, 9, 12, Sam says: \"The mean is 12, because 12 is the largest value.\" Find Sam's mistake and give the correct mean.",
    answer: "9", accept: ["9", "Mean = (6 + 9 + 12) / 3 = 27 / 3 = 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A graph comparing two shops has a value axis that starts at 80 instead of 0. Do the differences between the shops look bigger or smaller than they really are?",
    answer: "Bigger", accept: ["bigger", "they look bigger"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For the data 8, 12, 16, 20, 24: (a) find the median. (b) Find the mean.",
    answer: "(a) 16 (b) 16", accept: ["16; 16", "(a) 16 (b) 16"],
    hints: ["", "", ""],
  },
];

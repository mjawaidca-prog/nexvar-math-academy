// Quiz B - parallel retake form (BC Workplace 10, central tendency and graphs)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCWPMU02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the mean of 10, 14, 9, 15.",
    answer: "12", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the median of 6, 3, 12, 9, 15.",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the mode of 7, 2, 7, 9, 2, 7.",
    answer: "7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the range of 8, 22, 15, 3.",
    answer: "19", accept: ["19"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is the median of 12, 6, 18, 9?",
    choices: ["9", "10.5", "12", "11"], answer: "10.5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the mean of 15, 25, 35, 45, 30.",
    answer: "30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which graph shows counts in equal ranges (bins) with bars that touch?",
    choices: ["A circle graph", "A histogram", "A line graph", "An infographic"], answer: "A histogram",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For the data 13, 4, 9, 4, 15, Kim says: \"The median is 4, because it is the first value in the list.\" Find Kim's mistake and give the correct median.",
    answer: "9", accept: ["9", "Order the data first: 4, 4, 9, 13, 15 - the middle value is 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Shoe sizes sold today: 8, 9, 9, 10, 9. What is the mode size?",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Four employees are paid hourly wages of $11, $15, $19, and $23. (a) Find the mean wage. (b) Find the range of the wages.",
    answer: "(a) $17 (b) $12", accept: ["17; 12", "(a) 17 (b) 12"],
    hints: ["", "", ""],
  },
];

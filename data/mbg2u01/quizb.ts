// Quiz B - parallel retake form
// MB G2 2.N.4 / 2.N.7 - numbers to 100 and place value to 100.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Priya builds 58 with base-ten blocks. How many ten rods does she use?",
    answer: "5", accept: ["five", "5 rods", "5 ten rods"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which is the expanded form of 84?",
    choices: ["8 + 40", "8 + 4", "80 + 4"],
    answer: "80 + 4",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write 69 in words.",
    answer: "Sixty-nine", accept: ["sixty-nine", "sixty nine"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "On ten frames, 4 frames are completely full and the next frame has 3 counters in it. Which number do the frames show?",
    choices: ["43", "34", "40"],
    answer: "43",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write the number that has 9 tens and 1 one.",
    answer: "91", accept: ["ninety-one"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "In the number 28, what is the value of the digit 2?",
    choices: ["2", "28", "20"],
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which number is greater: 57 or 75?",
    answer: "75", accept: ["seventy-five", "75 is greater"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "What number is shown by 8 ten rods and 4 single cubes?",
    answer: "84", accept: ["eighty-four"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Omar has 13 single cubes. He trades 10 of the cubes for 1 ten rod. How many single cubes does he have left?",
    choices: ["3", "10", "13"],
    answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Ana says, 'In 39, the digit 9 means 90.' Is Ana correct?",
    choices: [
      "Yes - a 9 always means 90",
      "No - in 39 the 9 means 39",
      "No - in 39 the 9 is in the ones place, so it means 9",
    ],
    answer: "No - in 39 the 9 is in the ones place, so it means 9",
    hints: ["", "", ""],
  },
];

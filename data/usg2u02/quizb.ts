// Quiz B - parallel retake form
// US G2 arrays and square grids (CCSS 2.OA.C.4, 2.G.A.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "An array has 4 rows of 2 dots. How many dots are there in all?",
    answer: "8",
    accept: ["8", "8 dots"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "mc",
    question: "Which sum matches an array with 3 rows of 5 dots, using one addend for each row?",
    choices: ["3 + 3 + 3 + 3 + 3", "5 + 3", "5 + 5 + 5"],
    answer: "5 + 5 + 5",
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "short",
    question: "A rectangle is split into 3 rows of 3 same-size squares. How many squares fill it?",
    answer: "9",
    accept: ["9", "9 squares"],
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "An array has 5 rows of 4 dots. How many dots are there in all?",
    answer: "20",
    accept: ["20", "20 dots"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "A rectangle is split into 2 rows and 5 columns of squares. How many squares fill it?",
    choices: ["7", "10", "25"],
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Write the total for an array with 3 rows of 2 dots.",
    answer: "6",
    accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A rectangle holds 20 squares in 4 equal rows. How many squares are in each row?",
    answer: "5",
    accept: ["5", "5 squares"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Ana says a rectangle split into 3 rows of 4 squares holds 3 + 4 = 7 squares. Find Ana's mistake: how many squares are there really?",
    answer: "12",
    accept: ["12", "12 squares"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "A rectangle is split into 5 rows of 5 same-size squares. How many squares fill it?",
    answer: "25",
    accept: ["25", "25 squares"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) An array has 3 rows of 3 dots. How many dots in all? (b) A rectangle is split into 4 rows of 3 squares. How many squares in all?",
    answer: "(a) 9 (b) 12",
    accept: ["9; 12", "(a) 9. (b) 12"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

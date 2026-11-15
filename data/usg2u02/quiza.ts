// Quiz A - first attempt form
// US G2 arrays and square grids (CCSS 2.OA.C.4, 2.G.A.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG2U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "An array has 3 rows of 4 dots. How many dots are there in all?",
    answer: "12",
    accept: ["12", "12 dots"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "mc",
    question: "Which sum matches an array with 5 rows of 3 dots, using one addend for each row?",
    choices: ["5 + 5 + 5", "3 + 3 + 3 + 3 + 3", "3 + 5"],
    answer: "3 + 3 + 3 + 3 + 3",
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "short",
    question: "A rectangle is split into 3 rows of 5 same-size squares. How many squares fill it?",
    answer: "15",
    accept: ["15", "15 squares"],
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "An array has 4 rows of 5 dots. How many dots are there in all?",
    answer: "20",
    accept: ["20", "20 dots"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "A rectangle is split into 5 rows and 2 columns of squares. How many squares fill it?",
    choices: ["7", "10", "12"],
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Write the total for an array with 2 rows of 3 dots.",
    answer: "6",
    accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "A rectangle holds 15 squares in 5 equal rows. How many squares are in each row?",
    answer: "3",
    accept: ["3", "3 squares"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Ben says an array with 4 rows of 3 dots holds 3 + 3 + 3 = 9 dots, because he wrote three addends. Find Ben's mistake: how many dots are there really?",
    answer: "12",
    accept: ["12", "12 dots"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "A rectangle is split into 4 rows of 4 same-size squares. How many squares fill it?",
    answer: "16",
    accept: ["16", "16 squares"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) An array has 5 rows of 2 dots. How many dots in all? (b) A rectangle is split into 3 rows of 2 squares. How many squares in all?",
    answer: "(a) 10 (b) 6",
    accept: ["10; 6", "(a) 10. (b) 6"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

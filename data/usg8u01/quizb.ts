// Quiz B - parallel retake form
// CCSS 8.EE.C.8 (a, b, c)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG8U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is (2, 7) a solution of the system y = 3x + 1 and y = 4x - 1? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve by substitution: y = 2x + 1 and 4x + y = 25. Give the solution as an ordered pair.",
    answer: "(4, 9)", accept: ["(4,9)", "x = 4, y = 9"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve by elimination: 5x + 2y = 24 and 5x - 2y = 16. Give the solution as an ordered pair.",
    answer: "(4, 2)", accept: ["(4,2)", "x = 4, y = 2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A system whose two equations graph as the SAME line has:",
    choices: ["No solution", "Exactly one solution", "Infinitely many solutions", "Exactly two solutions"],
    answer: "Infinitely many solutions",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve: x = y - 3 and 2x + y = 12. Give the solution as an ordered pair.",
    answer: "(3, 6)", accept: ["(3,6)", "x = 3, y = 6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A vendor sells notebooks at $5 and pens at $2. She sells 100 items for $410. Which equation pair starts the model? (n = notebooks, p = pens)",
    choices: [
      "n + p = 410 and 5n + 2p = 100",
      "n + p = 100 and 5n + 2p = 410",
      "5n + 2p = 100 and n - p = 410",
      "n + p = 100 and n + p = 410",
    ],
    answer: "n + p = 100 and 5n + 2p = 410",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two numbers differ by 3 and sum to 21. Find the larger number.",
    answer: "12", accept: ["12", "the larger number is 12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim substitutes y = x + 2 into 3x + y = 22 and writes: 3x + x + 2 = 22, so 4x + 2 = 22, so 4x = 24 and x = 6. Find Kim's arithmetic mistake: what is the correct value of x?",
    answer: "5", accept: ["x = 5", "4x = 20, so x = 5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve by elimination: 7x + y = 29 and 7x - y = 13. Give the solution as an ordered pair.",
    answer: "(3, 8)", accept: ["(3,8)", "x = 3, y = 8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A group buys 8 movie tickets for $68. Adult tickets cost $11 and child tickets cost $6. (a) How many adult tickets? (b) How many child tickets?",
    answer: "(a) 4 (b) 4", accept: ["4; 4", "(a) 4 adults. (b) 4 children."],
    hints: ["", "", ""],
  },
];

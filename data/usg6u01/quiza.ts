// Quiz A - first attempt form
// US G6 6.NS.A.1 (with folded 6.RP.A.3d conversion slot Q9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many groups of 1/3 fit in 4?",
    answer: "12", accept: ["12 groups"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute: 5/6 / (1/3)",
    answer: "2 1/2", accept: ["5/2", "2.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Compute: 3/5 / (9/10)",
    answer: "2/3", accept: ["6/9"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute: 2 2/3 / (1 1/3)",
    answer: "2", accept: ["2 groups"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Dividing by 2/7 is the same as multiplying by...",
    choices: ["2/7", "7/2", "1/7", "2"], answer: "7/2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A board is 7 1/2 feet long. It is cut into pieces that are each 1 1/4 feet long. How many pieces are cut?",
    answer: "6", accept: ["6 pieces"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute: 3/8 / (3/4)",
    answer: "1/2", accept: ["0.5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben computes 4/5 / (1/2) by multiplying straight across: 4/5 x 1/2 = 2/5. Find Ben's mistake: what is the correct quotient?",
    answer: "1 3/5", accept: ["8/5", "1.6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "How many inches are in 4 feet?",
    answer: "48 inches", accept: ["48", "48 in"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute: 6 / (2/3)  (b) Compute: 7/8 / (7/4)",
    answer: "(a) 9 (b) 1/2", accept: ["9; 1/2", "(a) 9. (b) 1/2"],
    hints: ["", "", ""],
  },
];

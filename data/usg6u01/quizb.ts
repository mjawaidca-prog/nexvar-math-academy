// Quiz B - parallel retake form
// US G6 6.NS.A.1 (with folded 6.RP.A.3d conversion slot Q9)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many groups of 1/4 fit in 5?",
    answer: "20", accept: ["20 groups"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Compute: 7/8 / (1/4)",
    answer: "3 1/2", accept: ["7/2", "3.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Compute: 4/7 / (8/21)",
    answer: "1 1/2", accept: ["3/2", "1.5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute: 3 3/5 / (1 4/5)",
    answer: "2", accept: ["2 groups"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Dividing by 3/8 is the same as multiplying by...",
    choices: ["3/8", "1/8", "8/3", "3"], answer: "8/3",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A pitcher holds 9 3/4 cups of juice. Each serving is 3/4 cup. How many servings are in the pitcher?",
    answer: "13", accept: ["13 servings"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute: 5/9 / (5/6)",
    answer: "2/3", accept: ["6/9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara computes 2/3 / (5/6) by flipping the first fraction: 3/2 x 5/6 = 5/4. Find Sara's mistake: what is the correct quotient?",
    answer: "4/5", accept: ["0.8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "How many quarts are in 3 gallons? (1 gallon = 4 quarts)",
    answer: "12 quarts", accept: ["12", "12 qt"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute: 8 / (4/5)  (b) Compute: 9/16 / (3/8)",
    answer: "(a) 10 (b) 1 1/2", accept: ["10; 1 1/2", "(a) 10. (b) 3/2"],
    hints: ["", "", ""],
  },
];

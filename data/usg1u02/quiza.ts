// Quiz A - first attempt form
// US G1 ten more/less, subtracting tens, adding three numbers (CCSS 1.NBT.C.5, 1.NBT.C.6, 1.OA.A.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG1U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "What is 10 more than 44?",
    answer: "54",
    accept: ["54"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "What is 10 less than 73?",
    answer: "63",
    accept: ["63"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "short",
    question: "Solve: 70 - 40 = ?",
    answer: "30",
    accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Solve: 6 + 3 + 5 = ?",
    answer: "14",
    accept: ["14"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "What is 10 more than 28?",
    choices: ["29", "38", "18"],
    answer: "38",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Solve: 80 - 20 = ?",
    answer: "60",
    accept: ["60"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "Lena has 4 pencils, 6 pens and 3 markers. How many does she have in all?",
    answer: "13",
    accept: ["13", "13 in all"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Tom says 10 less than 65 is 64, because he took away 1. Find Tom's mistake: what is 10 less than 65 really?",
    answer: "55",
    accept: ["55"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "Solve: 9 + 1 + 8 = ?",
    answer: "18",
    accept: ["18"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) Solve: 90 - 60 = ? (b) What is 10 more than 39?",
    answer: "(a) 30 (b) 49",
    accept: ["30; 49", "(a) 30. (b) 49"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

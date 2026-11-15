// Quiz B - parallel retake form
// US G1 ten more/less, subtracting tens, adding three numbers (CCSS 1.NBT.C.5, 1.NBT.C.6, 1.OA.A.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG1U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "What is 10 more than 36?",
    answer: "46",
    accept: ["46"],
    hints: ["", "", ""],
  },
  {
    n: 2,
    type: "short",
    question: "What is 10 less than 82?",
    answer: "72",
    accept: ["72"],
    hints: ["", "", ""],
  },
  {
    n: 3,
    type: "short",
    question: "Solve: 60 - 30 = ?",
    answer: "30",
    accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 4,
    type: "short",
    question: "Solve: 5 + 2 + 6 = ?",
    answer: "13",
    accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 5,
    type: "mc",
    question: "What is 10 less than 57?",
    choices: ["56", "47", "67"],
    answer: "47",
    hints: ["", "", ""],
  },
  {
    n: 6,
    type: "short",
    question: "Solve: 90 - 40 = ?",
    answer: "50",
    accept: ["50"],
    hints: ["", "", ""],
  },
  {
    n: 7,
    type: "short",
    question: "Omar has 7 red pens, 3 blue pens and 5 black pens. How many pens does he have in all?",
    answer: "15",
    accept: ["15", "15 pens"],
    hints: ["", "", ""],
  },
  {
    n: 8,
    type: "short",
    question: "Rosa says 50 - 20 = 40, because she kept the 5 tens and changed the ones. Find Rosa's mistake: what is 50 - 20 really?",
    answer: "30",
    accept: ["30"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
  {
    n: 9,
    type: "short",
    question: "Solve: 2 + 8 + 6 = ?",
    answer: "16",
    accept: ["16"],
    hints: ["", "", ""],
  },
  {
    n: 10,
    type: "short",
    question: "(a) Solve: 70 - 20 = ? (b) What is 10 less than 48?",
    answer: "(a) 50 (b) 38",
    accept: ["50; 38", "(a) 50. (b) 38"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

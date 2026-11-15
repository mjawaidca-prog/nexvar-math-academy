// Quiz B - parallel retake form (BC Grade 8, perfect cubes and cube roots)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG8U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Calculate 5^3.",
    answer: "125", accept: ["125"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the cube root of 216.",
    answer: "6", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect cube?",
    choices: ["24", "36", "125", "150"], answer: "125",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Calculate 6^3.",
    answer: "216", accept: ["216"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the cube root of 8.",
    answer: "2", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Between which two whole numbers does the cube root of 200 lie? Write them like: 8 and 9.",
    answer: "5 and 6", accept: ["between 5 and 6", "5, 6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "9^3 is equal to:",
    choices: ["27", "81", "729", "243"], answer: "729",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ivy says: \"The cube root of 1,000 is 100, because 1,000 / 10 = 100.\" Find Ivy's mistake and give the correct cube root of 1,000.",
    answer: "10", accept: ["10", "10 x 10 x 10 = 1,000, so the cube root is 10"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A cube-shaped tank has a volume of 512 cubic centimetres. What is the length of one edge?",
    answer: "8 cm", accept: ["8", "8 centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Calculate 12^3. (b) Find the cube root of 64.",
    answer: "(a) 1,728 (b) 4", accept: ["1728; 4", "(a) 1728 (b) 4"],
    hints: ["", "", ""],
  },
];

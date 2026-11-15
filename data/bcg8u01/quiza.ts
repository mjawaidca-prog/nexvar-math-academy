// Quiz A - first attempt form (BC Grade 8, perfect cubes and cube roots)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG8U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Calculate 3^3.",
    answer: "27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the cube root of 125.",
    answer: "5", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect cube?",
    choices: ["16", "27", "49", "90"], answer: "27",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Calculate 7^3.",
    answer: "343", accept: ["343"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the cube root of 343.",
    answer: "7", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Between which two whole numbers does the cube root of 90 lie? Write them like: 1 and 2.",
    answer: "4 and 5", accept: ["between 4 and 5", "4, 5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "10^3 is equal to:",
    choices: ["30", "100", "1,000", "10,000"], answer: "1,000",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Max says: \"2^3 = 6, because 2 x 3 = 6.\" Find Max's mistake and give the correct value of 2^3.",
    answer: "8", accept: ["8", "2^3 = 2 x 2 x 2 = 8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A cube-shaped container has a volume of 27 cubic centimetres. What is the length of one edge?",
    answer: "3 cm", accept: ["3", "3 centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Calculate 8^3. (b) Find the cube root of 729.",
    answer: "(a) 512 (b) 9", accept: ["512; 9", "(a) 512 (b) 9"],
    hints: ["", "", ""],
  },
];

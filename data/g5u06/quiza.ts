// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U06-fraction-add-subtract.md (outcome AB-G5-5N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 3/11 + 5/11 = ___",
    answer: "8/11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Subtract: 9/14 - 4/14 = ___",
    answer: "5/14",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Add, giving the sum in simplest form: 5/12 + 1/12 = ?",
    choices: ["6/24", "6/12", "1/2", "5/12"], answer: "1/2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Add: 8/9 + 7/9 = ___ (give a mixed number in simplest form)",
    answer: "1 2/3", accept: ["15/9", "1 6/9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A jug contains 5/8 L of water. You pour in 2/8 L more. How much water is in the jug now?",
    answer: "7/8 L", accept: ["7/8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Subtract: 6 5/7 - 2 2/7 = ___",
    answer: "4 3/7",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Subtract, giving the answer in simplest form: 4 1/5 - 1 3/5 = ?",
    choices: ["3 2/5", "2 3/5", "3 3/5", "2 2/5"], answer: "2 3/5",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah adds 3/4 + 2/4 and writes 5/8, \"because 3 + 2 = 5 and 4 + 4 = 8.\" Find Noah's mistake and write the correct sum.",
    answer: "5/4 = 1 1/4", accept: ["Noah added the denominators, changing the part size. The denominator stays 4: 3/4 + 2/4 = 5/4 = 1 1/4.", "1 1/4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Subtract: 5 2/8 - 2 6/8 = ___ (simplest form)",
    answer: "2 1/2", accept: ["2 4/8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Liam's water tank held 4 2/5 L. He used 1 4/5 L, then he added 2 3/5 L. How much water is in the tank now?",
    answer: "5 1/5 L", accept: ["5 1/5 L (Step 1: 4 2/5 - 1 4/5 -> regroup 3 7/5 - 1 4/5 = 2 3/5. Step 2: 2 3/5 + 2 3/5 = 4 6/5 = 5 1/5)", "5 1/5"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U07-missing-numbers.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find •: 6 + • = 8.",
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find •: • − 4 = 5.",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which fact belongs to the family 3, 5, 8?",
    choices: ["8 − 5 = 3", "5 + 5 = 10", "8 − 2 = 6"], answer: "8 − 5 = 3",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "4 + 3 = 7, 4 + 4 = 8, 4 + 5 = 9. What is 4 + 6?",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Sara baked some muffins. She sold 6 muffins. Now 8 muffins are left. How many muffins did Sara bake?",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Raj writes the family for 3, 7, 10: 3 + 7 = 10, 7 + 3 = 10, 10 − 3 = 7, 10 − 7 = 7. One fact is wrong. Which one, and what should it be?",
    answer: "10 − 7 = 3",
    accept: ["10 − 7 = 7 is wrong. It should be 10 − 7 = 3", "10 - 7 = 3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Recall the partner: 10 − 3 = ?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find •: 6 + • = 10.",
    answer: "4",
    hints: ["", "", ""],
  },
];

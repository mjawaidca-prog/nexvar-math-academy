// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U07-missing-numbers.md (outcome AB-G1-1N2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find •: 4 + • = 9.",
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find •: • − 3 = 6.",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which fact belongs to the family 2, 6, 8?",
    choices: ["8 − 3 = 5", "6 + 2 = 8", "2 + 2 = 4"], answer: "6 + 2 = 8",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "5 + 2 = 7, 5 + 3 = 8, 5 + 4 = 9. What is 5 + 5?",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Leo had some marbles. He gave 5 to Ana. Now he has 7 marbles. How many marbles did Leo start with?",
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim writes: \"5 + 4 = 9, so the partner is 9 − 4 = 6.\" What went wrong?",
    choices: ["The partner gives back 5 — 9 − 4 = 5", "Kim is right — 9 − 4 = 6", "The partner should use only 4 and 6"], answer: "The partner gives back 5 — 9 − 4 = 5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Say the partner: 10 − 8 = ?",
    answer: "2",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find •: 9 + • = 10.",
    answer: "1",
    hints: ["", "", ""],
  },
];

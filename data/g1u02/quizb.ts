// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U02-counting-to-100.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward: 63, 64, ___, 66. Write the missing number.",
    answer: "65",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Count back: 13, 12, ___, 10. Write the missing number.",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list skip counts by 10s?",
    choices: ["5, 10, 15, 20", "10, 20, 30, 40", "10, 20, 30, 35"], answer: "10, 20, 30, 40",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Skip count by 5s: 55, 60, ___, 70. Write the missing number.",
    answer: "65",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Skip count by 2s: 4, 6, ___, 10. Write the missing number.",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom counts forward: 72, 73, 74, 76, 77. What went wrong?",
    choices: [
      "Tom skipped 75. After 74 comes 75.",
      "Tom skipped 76. After 74 comes 76.",
      "Nothing went wrong. Tom counted forward.",
    ],
    answer: "Tom skipped 75. After 74 comes 75.",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "What number comes just after 99?",
    answer: "100",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count forward from 88: 88, ___, 90, ___, 92, ___. Write the missing numbers.",
    answer: "89, 91, 93", accept: ["89,91,93", "89 91 93"],
    hints: ["", "", ""],
  },
];

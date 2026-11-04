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
    choices: ["5, 15, 25, 35", "10, 20, 30, 40"], answer: "10, 20, 30, 40",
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
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom skip counts by 5s: 30, 35, 40, 50, 55. What went wrong?",
    answer: "Tom skipped 45. After 40 comes 45.", accept: ["Tom skipped 45", "He skipped 45"],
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
    question: "Skip count by 5s from 0: 0, 5, ___, 15, 20, ___, 30. Write the missing numbers.",
    answer: "10, 25", accept: ["10,25"],
    hints: ["", "", ""],
  },
];

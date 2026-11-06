// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U02-counting-to-100.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward: 47, 48, ___, 50. Write the missing number.",
    answer: "49",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Count back: 18, 17, ___, 15. Write the missing number.",
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list skip counts by 10s?",
    choices: ["20, 30, 40, 50", "20, 21, 22, 23", "20, 30, 35, 40"], answer: "20, 30, 40, 50",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Skip count by 5s: 25, 30, ___, 40. Write the missing number.",
    answer: "35",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Skip count by 2s: 10, 12, ___, 16. Write the missing number.",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim counts forward: 56, 57, 58, 60, 61. What number did Kim skip?",
    answer: "59",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "What number comes just after 79?",
    answer: "80",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count forward from 95: 95, ___, 97, ___, 99, ___. Write the missing numbers.",
    answer: "96, 98, 100", accept: ["96,98,100", "96 98 100"],
    hints: ["", "", ""],
  },
];

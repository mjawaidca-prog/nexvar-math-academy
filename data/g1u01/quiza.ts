// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U01-numbers-to-20.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has dots in all 5 top boxes and 4 bottom boxes. How many dots are there?",
    answer: "9",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write the numeral for \"fifteen.\"",
    answer: "15",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which word matches 8?",
    choices: ["eight", "three"], answer: "eight",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cup has no pencils in it. How many pencils are in the cup?",
    answer: "0",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Count on from 11: 11, 12, ___, 14. Write the missing number.",
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben counts a row of 6 marbles. He says: \"1, 2, 3, 4, 6, 7.\" He says there are 7 marbles. What did Ben do wrong?",
    answer: "Ben skipped the word 5. His last word was wrong - there are 6 marbles.", accept: ["Ben skipped the word 5", "He skipped the word 5", "Ben skipped 5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A ten frame is full, and 4 more dots sit beside it. How many dots are there in all?",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the numeral for \"eighteen.\"",
    answer: "18",
    hints: ["", "", ""],
  },
];

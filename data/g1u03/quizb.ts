// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U03-comparing-sharing.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has 4 dots on top and 4 dots on the bottom. How many dots are there?",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is one less than 18?",
    answer: "17",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A balance has 9 cubes on the left and 2 cubes on the right. Which side goes down?",
    choices: ["The left side", "The right side", "Neither side"], answer: "The left side",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Share 8 muffins between 2 plates, the same on each plate. How many muffins are on each plate?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Put 14 counters into groups of 2. How many groups do you make?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam spreads 6 counters out so they take up more room. Sam says: \"Now there are 8 counters.\" What did Sam get wrong?",
    answer: "Sam is wrong. Spreading counters out does not add any. There are still 6 counters.", accept: ["There are still 6 counters", "6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which is less: 12 or 7?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write = or ≠: 13 ___ 13.",
    answer: "=",
    hints: ["", "", ""],
  },
];

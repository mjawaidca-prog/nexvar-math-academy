// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U03-comparing-sharing.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has 5 dots on top and 3 dots on the bottom. How many dots are there?",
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
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A balance has 7 cubes on each pan. Max says: \"The sides are not equal.\" What did Max get wrong?",
    choices: [
      "The sides ARE equal. 7 and 7 are the same number.",
      "The sides are not equal. 7 is more than 7.",
      "Max is right. Two pans can never match.",
    ],
    answer: "The sides ARE equal. 7 and 7 are the same number.",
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
    question: "Write = or ≠: 11 ___ 15. Also say: is 11 more or less than 15?",
    answer: "≠; 11 is less than 15", accept: ["≠, 11 is less than 15", "≠; less", "≠ less", "≠, less", "not equal; less"],
    hints: ["", "", ""],
  },
];

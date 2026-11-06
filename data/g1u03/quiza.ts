// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U03-comparing-sharing.md (outcome AB-G1-1N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A ten frame has 5 dots on top and 2 dots on the bottom. How many dots are there?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is two less than 13?",
    answer: "11",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A balance has 3 cubes on the left and 8 cubes on the right. Which side goes down?",
    choices: ["The left side", "The right side", "Neither side"], answer: "The right side",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Share 14 crayons between 2 boxes, the same in each box. How many crayons are in each box?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Put 12 counters into groups of 3. How many groups do you make?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A balance has 4 cubes on each pan. Zoe says: \"The sides are not equal.\" What did Zoe get wrong?",
    choices: ["The sides are equal — 4 and 4 are the same number", "Zoe is right — the sides are not equal", "The right side is more — it was counted last"], answer: "The sides are equal — 4 and 4 are the same number",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which is more: 16 or 19?",
    answer: "19",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write = or ≠: 14 ___ 9. Also say: is 14 more or less than 9?",
    answer: "≠; 14 is more than 9", accept: ["≠, 14 is more than 9", "≠; more", "≠ more", "≠, more", "not equal; more"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G8U01-rational-operations.md (outcome AB-G8-8N1.1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 0.454545... as a fraction in simplest form.",
    answer: "5/11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "-7/10 + 2/5 = ?",
    choices: ["-1/2", "-3/10", "3/10", "-9/10"], answer: "-3/10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Subtract: 1 1/3 - 2 1/6 = ___",
    answer: "-5/6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply: -1.6 x 5/8 = ___",
    answer: "-1",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "An elevator descends 12.6 m in 3 seconds at a steady rate. What is its average rate of change of height, signed, per second?",
    answer: "-4.2 m/s", accept: ["-4.2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Multiply: -5/8 x 16/25 = ___",
    answer: "-2/5",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Divide: 7/9 / 14/3 = ___",
    answer: "1/6",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena evaluates 1/4 + 3/4 / 2 by adding first: (1/4 + 3/4) / 2 = 1 / 2 = 1/2. Find Lena's mistake and write the correct value.",
    answer: "5/8 (division before addition)", accept: ["Lena added before dividing - division comes first. Correct: 3/4 / 2 = 3/8, then 1/4 + 3/8 = 2/8 + 3/8 = 5/8."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Find one rational number between 2/3 and 3/4.",
    answer: "17/24", accept: ["17/24 (any rational with 2/3 < x < 3/4 is correct)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bike costs $120. It is discounted 25%, and then 5% tax is added to the sale price. What is the final price?",
    answer: "$94.50", accept: ["94.50", "$94.5"],
    hints: ["", "", ""],
  },
];

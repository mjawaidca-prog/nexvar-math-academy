// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U01-rational-operations.md (outcome AB-G8-8N1.1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 0.272727... as a fraction in simplest form.",
    answer: "3/11",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "-5/8 + 1/4 = ?",
    choices: ["-3/4", "-3/8", "3/8", "-7/8"], answer: "-3/8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Subtract: 2 1/2 - 3 3/4 = ___",
    answer: "-5/4 = -1 1/4", accept: ["-1 1/4", "-5/4"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Multiply: -1.5 x (-2/3) = ___",
    answer: "1",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Over 4 hours, a temperature fell steadily by 9.6°C in total. What was the average change per hour, signed?",
    answer: "-2.4°C per hour", accept: ["-2.4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Multiply: -3/7 x 14/9 = ___",
    answer: "-2/3",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Divide: 5/6 / 10/3 = ___",
    answer: "1/4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai evaluates 3/5 - 1/5 x 2 by subtracting first: (3/5 - 1/5) x 2 = 2/5 x 2 = 4/5. Find Kai's mistake and write the correct value.",
    answer: "1/5 (multiplication before subtraction)", accept: ["Kai subtracted before multiplying - multiplication comes first (the brackets he inserted are not in the expression). Correct: 1/5 x 2 = 2/5, then 3/5 - 2/5 = 1/5."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Find one rational number between 4/5 and 5/6.",
    answer: "49/60", accept: ["49/60 (any rational with 4/5 < x < 5/6 is correct)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A jacket costs $90. It is discounted by 1/3 off, and then 10% tax is added to the sale price. What is the final price?",
    answer: "$66", accept: ["66", "$66.00"],
    hints: ["", "", ""],
  },
];

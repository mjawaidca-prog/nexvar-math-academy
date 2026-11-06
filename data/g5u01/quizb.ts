// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U01-place-value.md (outcome AB-G5-5N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 5,670,243, what is the value of the digit 6?",
    answer: "600,000", accept: ["600000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 9,040,316 in expanded form.",
    answer: "9,000,000 + 40,000 + 300 + 10 + 6", accept: ["9000000 + 40000 + 300 + 10 + 6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is the largest?",
    choices: ["8.47", "8.407", "8.74", "8.074"], answer: "8.74",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Round 2,385,604 to the nearest ten thousand.",
    answer: "2,390,000", accept: ["2390000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Round 4.926 to the nearest hundredth.",
    answer: "4.93",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Name a decimal number between 0.8 and 0.9 with exactly three decimal places.",
    answer: "0.850", accept: ["Any of 0.801-0.899 with three decimal places, e.g. 0.850", "Any decimal between 0.800 and 0.900 with exactly three decimal places"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write $5.60 in cents.",
    answer: "560 cents", accept: ["560"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina says: \"7.08 is greater than 7.1 because 8 is greater than 1.\" Find Mina's mistake and write the correct comparison.",
    answer: "7.1 > 7.08", accept: ["Mina compared the decimal parts as whole numbers (8 vs 1). Annex a zero: 7.1 = 7.10. Now the tenths place decides it - 7.1 has 1 tenth, 7.08 has 0 tenths - so 7.1 > 7.08. Mina's conclusion is backwards."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from greatest to least: 7.7; 7.07; 7.707; 7.077.",
    answer: "7.707; 7.7; 7.077; 7.07", accept: ["7.707, 7.7, 7.077, 7.07"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A stadium sold \"four million, nine thousand, sixty\" tickets last season. Write the number of tickets in numerals.",
    answer: "4,009,060", accept: ["4009060"],
    hints: ["", "", ""],
  },
];

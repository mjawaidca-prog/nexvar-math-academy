// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U01-place-value.md (outcome AB-G5-5N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 8,304,672, what is the value of the digit 3?",
    answer: "300,000", accept: ["300000"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write in standard form: 5,000,000 + 600,000 + 20,000 + 900 + 40.",
    answer: "5,620,940", accept: ["5620940"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is the largest?",
    choices: ["3.905", "3.95", "3.509", "3.9"], answer: "3.95",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Round 6,749,018 to the nearest hundred thousand.",
    answer: "6,700,000", accept: ["6700000"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Round 12.684 to the nearest tenth.",
    answer: "12.7",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Name a decimal number between 7.3 and 7.4.",
    answer: "7.35", accept: ["Any decimal strictly between 7.3 and 7.4, e.g. 7.35 (also 7.31-7.39, 7.305)", "Any decimal between 7.3 and 7.4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Write 2,075 cents in dollars.",
    answer: "$20.75", accept: ["20.75"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa says: \"6.09 is greater than 6.1 because 9 is greater than 1.\" Find Rosa's mistake and write the correct comparison.",
    answer: "6.1 > 6.09", accept: ["Rosa compared the decimal parts as whole numbers (9 vs 1). Annex a zero: 6.1 = 6.10. Now the tenths place decides it - 6.1 has 1 tenth, 6.09 has 0 tenths - so 6.1 > 6.09. Rosa's conclusion is backwards."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: 45,090; 45,900; 45,009; 45,099.",
    answer: "45,009; 45,090; 45,099; 45,900", accept: ["45,009, 45,090, 45,099, 45,900"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write in words: 3,060,408.",
    answer: "Three million, sixty thousand, four hundred eight", accept: ["three million, sixty thousand, four hundred eight", "Three million, sixty thousand, four hundred and eight"],
    hints: ["", "", ""],
  },
];

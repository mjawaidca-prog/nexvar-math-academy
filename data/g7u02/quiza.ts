// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U02-QUIZ-A-and-B.md (outcomes AB-G7-N2/N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7.48 + 5.6 = ___",
    answer: "13.08",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "14.2 - 6.75 = ___",
    answer: "7.45",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "3.6 x 5 =",
    choices: ["1.8", "18", "180", "8.6"], answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "15.6 / 4 = ___",
    answer: "3.9", accept: ["3.90"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Three ribbons measure 2.35 m, 1.8 m and 3.05 m. What is their total length?",
    answer: "7.20 m", accept: ["7.2 m", "7.20", "7.2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find 40% of 150.",
    answer: "60",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "21 is 70% of what number?",
    answer: "30",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina computes 8.4 / 2 = 42. She says: \"8 / 2 = 4 and 4 / 2 = 2, so the answer is 42.\" Find Mina's mistake and give the correct quotient.",
    answer: "4.2", accept: ["Mina's digits are right but the places are wrong: the 4 is 4 ONES and the 2 is 2 TENTHS, so the quotient is 4.2, not 42.", "8.4 / 2 = 4.2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - percent of a number",
    question: "Find 65% of 80.",
    answer: "52",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Four friends split a restaurant bill of $53.40 equally. How much does each friend pay?",
    answer: "$13.35", accept: ["13.35"],
    hints: ["", "", ""],
  },
];

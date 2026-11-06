// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U02-QUIZ-A-and-B.md (outcomes AB-G7-N2/N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Jae computes 4.7 + 2.35 = 2.82. He says: \"I lined up the last digits - the 7 and the 5 - and added.\" Find Jae's mistake and give the correct sum.",
    answer: "7.05", accept: ["Jae aligned the last digits instead of the decimal points, so he actually added 0.47 + 2.35. Aligning the points (and padding) gives 4.70 + 2.35 = 7.05.", "4.70 + 2.35 = 7.05"],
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
      "Mina computes 9.6 / 3 = 32. She says: \"9 / 3 = 3 and 6 / 3 = 2, so the answer is 32.\" Find Mina's mistake and give the correct quotient.",
    answer: "3.2", accept: ["Mina's digits are right but the places are wrong: the 3 is 3 ONES and the 2 is 2 TENTHS, so the quotient is 3.2, not 32.", "9.6 / 3 = 3.2"],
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

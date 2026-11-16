// Quiz B - second attempt form (parallel to Quiz A)
// ON G8 E2.1 giant and tiny metric prefixes. No hints in quizzes.

import type { PracticeItem } from "../u04";

export const ONG8U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "One megagram is how many grams?",
    choices: ["1,000,000 grams", "1,000 grams", "1,000,000,000 grams"],
    answer: "1,000,000 grams",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 6 terabytes in bytes using exponential notation, like this pattern: 3 x 10^9 bytes. (Tera = 10^12.)",
    answer: "6 x 10^12 bytes", accept: ["6 x 10^12", "6*10^12 bytes"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "How many megahertz are in 2 gigahertz?",
    answer: "2000 megahertz", accept: ["2000", "2,000 megahertz", "2000 MHz"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which is the larger mass: 7 micrograms or 7 nanograms?",
    choices: ["7 nanograms", "7 micrograms", "They are equal"],
    answer: "7 micrograms",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many microseconds are in 1 millisecond? (Milli = 10^-3, which is one ladder step above micro.)",
    answer: "1000 microseconds", accept: ["1000", "1,000 microseconds", "1000 us"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 9,000,000,000,000 using exponential notation, like this pattern: 4 x 10^7.",
    answer: "9 x 10^12", accept: ["9*10^12", "9 x 10^12"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "One nanosecond is equal to...",
    choices: ["10^-6 s", "10^-9 s", "10^-12 s"],
    answer: "10^-9 s",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "How many megabytes are in 1 gigabyte?",
    answer: "1000 megabytes", accept: ["1000", "1,000 megabytes", "1000 MB"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which list orders the units from smallest to largest?",
    choices: [
      "Picolitre, nanolitre, microlitre",
      "Microlitre, nanolitre, picolitre",
      "Nanolitre, microlitre, picolitre",
    ],
    answer: "Picolitre, nanolitre, microlitre",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Convert 2.4 megametres to kilometres. (Kilometre = 10^3 m, one ladder step below mega.) (b) Write 2.4 megametres in metres using exponential notation, like this pattern: 5.1 x 10^9 m.",
    answer: "(a) 2400 kilometres (b) 2.4 x 10^6 m",
    accept: ["2400; 2.4 x 10^6 m", "(a) 2400 (b) 2.4 x 10^6", "2400 kilometres and 2.4 x 10^6 m"],
    hints: ["", "", ""],
  },
];

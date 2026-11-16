// Quiz A - first attempt form
// ON G8 E2.1 giant and tiny metric prefixes. No hints in quizzes.

import type { PracticeItem } from "../u04";

export const ONG8U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "One terabyte is how many bytes?",
    choices: ["1,000,000,000 bytes", "1,000,000,000,000 bytes", "1,000,000 bytes"],
    answer: "1,000,000,000,000 bytes",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 8 gigaseconds in seconds using exponential notation, like this pattern: 4 x 10^12 s. (Giga = 10^9.)",
    answer: "8 x 10^9 s", accept: ["8 x 10^9", "8*10^9 s", "8 x 10^9 seconds"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "How many gigabytes are in 6 terabytes?",
    answer: "6000 gigabytes", accept: ["6000", "6,000 gigabytes", "6000 GB"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which is the smaller time: 9 picoseconds or 9 nanoseconds?",
    choices: ["9 picoseconds", "9 nanoseconds", "They are equal"],
    answer: "9 picoseconds",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many picometres are in 1 nanometre?",
    answer: "1000 picometres", accept: ["1000", "1,000 picometres", "1000 pm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 3,000,000 using exponential notation, like this pattern: 8 x 10^5.",
    answer: "3 x 10^6", accept: ["3*10^6", "3 x 10^6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "One micrometre is equal to...",
    choices: ["10^-9 m", "10^-12 m", "10^-6 m"],
    answer: "10^-6 m",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "How many nanometres are in 1 micrometre?",
    answer: "1000 nanometres", accept: ["1000", "1,000 nanometres", "1000 nm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which list orders the units from largest to smallest?",
    choices: [
      "Teragram, gigagram, megagram",
      "Megagram, teragram, gigagram",
      "Gigagram, megagram, teragram",
    ],
    answer: "Teragram, gigagram, megagram",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Convert 1.5 terabytes to gigabytes. (b) Write 1.5 terabytes in bytes using exponential notation, like this pattern: 2.5 x 10^9 bytes.",
    answer: "(a) 1500 gigabytes (b) 1.5 x 10^12 bytes",
    accept: ["1500; 1.5 x 10^12 bytes", "(a) 1500 (b) 1.5 x 10^12", "1500 gigabytes and 1.5 x 10^12 bytes"],
    hints: ["", "", ""],
  },
];

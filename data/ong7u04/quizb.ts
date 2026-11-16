// Quiz B - parallel retake form
// ON G7 B1.6 rounding + C1.1/C1.4 patterns in context and among integers.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG7U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Round 7.62 to the nearest tenth.",
    choices: ["7.6", "7.7", "8"],
    answer: "7.6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Round 14.381 to the nearest hundredth.",
    answer: "14.38", accept: ["14.38"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Round 12.74 to the nearest whole number.",
    answer: "13", accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Round $8.618 to the nearest cent.",
    choices: ["$8.61", "$8.62", "$8.60"],
    answer: "$8.62",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Extend the integer pattern: -15, -10, -5, 0, ___",
    answer: "5", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Pattern A starts at 3 with rate +5. Pattern B starts at 9 with rate +2. Which statement is true?",
    choices: ["Pattern A starts lower but grows faster", "Pattern B starts lower and grows faster", "Both patterns grow at the same rate"],
    answer: "Pattern A starts lower but grows faster",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pattern has initial value 30 and constant rate -4. What is term 4?",
    answer: "18", accept: ["18"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 4, 10, 16, 22, ...? (b) What is term 7?",
    answer: "(a) 6 (b) 40", accept: ["6; 40", "+6; 40", "(a) +6 (b) 40"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Round 63.278 to the nearest tenth.",
    answer: "63.3", accept: ["63.3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Round 4.537 to the nearest tenth. (b) Round 4.537 to the nearest hundredth.",
    answer: "(a) 4.5 (b) 4.54", accept: ["4.5; 4.54", "4.5 and 4.54", "(a) 4.5 (b) 4.54"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// ON G7 B1.6 rounding + C1.1/C1.4 patterns in context and among integers.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG7U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Round 5.48 to the nearest tenth.",
    choices: ["5.4", "5.5", "6"],
    answer: "5.5",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Round 11.726 to the nearest hundredth.",
    answer: "11.73", accept: ["11.73"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Round 8.35 to the nearest whole number.",
    answer: "8", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Round $3.274 to the nearest cent.",
    choices: ["$3.27", "$3.28", "$3.20"],
    answer: "$3.27",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Extend the integer pattern: -12, -7, -2, 3, ___",
    answer: "8", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Pattern A starts at 6 with rate +2. Pattern B starts at 2 with rate +4. Which statement is true?",
    choices: ["Pattern B starts lower but grows faster", "Pattern A starts lower and grows faster", "Both patterns grow at the same rate"],
    answer: "Pattern B starts lower but grows faster",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A pattern has initial value 20 and constant rate -3. What is term 4?",
    answer: "11", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "(a) What is the constant rate of the pattern 5, 11, 17, 23, ...? (b) What is term 7?",
    answer: "(a) 6 (b) 41", accept: ["6; 41", "+6; 41", "(a) +6 (b) 41"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Round 47.852 to the nearest tenth.",
    answer: "47.9", accept: ["47.9"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Round 9.064 to the nearest tenth. (b) Round 9.064 to the nearest hundredth.",
    answer: "(a) 9.1 (b) 9.06", accept: ["9.1; 9.06", "9.1 and 9.06", "(a) 9.1 (b) 9.06"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U04-QUIZ-A-and-B.md (outcome AB-MAT7-N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: -35 + (-24) = ___",
    answer: "-59",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Add: 47 + (-63) = ___",
    choices: ["-16", "16", "-110", "110"], answer: "-16",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the missing addend: -25 + ___ = -9",
    answer: "16", accept: ["+16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "The temperature was -16°C at night. It rose 11 degrees by morning. What was the temperature then?",
    answer: "-5°C", accept: ["-5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Subtract: 21 - 34 = ___",
    answer: "-13",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: -24 - (-9) = ___",
    choices: ["-33", "15", "-15", "33"], answer: "-15",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Subtract: -53 - 31 = ___",
    answer: "-84",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mei computes -44 - (-72) = -116, saying: \"I added the distances because both numbers are negative.\" Explain her mistake and give the correct difference.",
    answer: "28", accept: ["+28"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A submarine is at -68 m. It rises 25 m, descends 14 m, then rises 40 m. What is its final position?",
    answer: "-17 m", accept: ["-17"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - distance between two positions",
    question: "Town A is at -7°C and Town B is at -19°C. How many degrees warmer is Town A than Town B?",
    answer: "12 degrees", accept: ["12"],
    hints: ["", "", ""],
  },
];

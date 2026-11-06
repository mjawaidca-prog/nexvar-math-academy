// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U04-QUIZ-A-and-B.md (outcome AB-MAT7-N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: -23 + (-16) = ___",
    answer: "-39",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Add: 34 + (-51) = ___",
    choices: ["85", "-85", "-17", "17"], answer: "-17",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the missing start: ___ + (-14) = -31",
    answer: "-17",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "The temperature was -9°C in the morning. It rose 15 degrees during the day. What was the temperature then?",
    answer: "6°C", accept: ["6", "+6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Which is greater: -26 + 18, or -34 + 21?",
    answer: "-26 + 18", accept: ["-26+18", "-26 + 18 = -8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: -13 - (-7) = ___",
    choices: ["-20", "-6", "6", "20"], answer: "-6",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Subtract: -64 - 22 = ___",
    answer: "-86",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tariq computes -31 - (-45) = -76, saying: \"Two negatives - I added 31 and 45 and kept it negative.\" Explain his mistake and give the correct difference.",
    answer: "14", accept: ["+14"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "An account starts at -$12. A deposit of $40 is made. What is the balance?",
    answer: "$28", accept: ["28", "+$28"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - combined multi-step context",
    question: "An account is at $28. A withdrawal of $18 and a fee of $5 are charged. What is the final balance?",
    answer: "$5", accept: ["5", "+$5"],
    hints: ["", "", ""],
  },
];

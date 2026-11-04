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
    question: "Add: -47 + 29 = ___",
    answer: "-18",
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
    question: "Subtract: 18 - 26 = ___",
    answer: "-8",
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
    n: 8, type: "short", gate: true, gateLabel: "Gate - subtracting a negative from a negative",
    question: "Subtract: -31 - (-45) = ___",
    answer: "14", accept: ["+14"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - combined multi-step context",
    question: "An account starts at -$12. A deposit of $40 is made, then a withdrawal of $18, then a fee of $5 is charged. What is the final balance?",
    answer: "$5", accept: ["5", "+$5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A mountain peak is 128 m above sea level. A mine shaft reaches -36 m. What is the vertical distance between the peak and the bottom of the shaft?",
    answer: "164 m", accept: ["164"],
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U07-QUIZ-A-and-B.md (outcomes AB-G7-SS1 + SS2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle has radius 8 cm. What is its diameter?",
    answer: "16 cm", accept: ["16"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A circle has diameter 34 cm. Its radius is:",
    choices: ["68 cm", "17 cm", "34 cm", "8.5 cm"], answer: "17 cm",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A circle is divided into 3 sectors. Two central angles are 100° and 90°. Find the third central angle.",
    answer: "170°", accept: ["170"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the circumference of a circle with diameter 7 cm. (Use π ≈ 3.14.)",
    answer: "21.98 cm", accept: ["21.98"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the area of a circle with radius 3 cm. (Use π ≈ 3.14.)",
    answer: "28.26 cm2", accept: ["28.26 cm²", "28.26", "28.26 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You will construct a circle with diameter 14 cm. To what length do you set the compass opening?",
    answer: "7 cm", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A triangle has base 10 cm and height 6 cm. Find its area.",
    answer: "30 cm2", accept: ["30 cm²", "30", "30 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - circumference",
    question: "A bicycle wheel has radius 35 cm. Find its circumference. (Use π ≈ 3.14.)",
    answer: "219.8 cm", accept: ["219.8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circular mat has diameter 12 cm. Find its area. (Use π ≈ 3.14.)",
    answer: "113.04 cm2", accept: ["113.04 cm²", "113.04", "113.04 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben's problem: \"Find the circumference of a circle with radius 4 cm.\" Ben writes: C = 3.14 x 4 x 4 = 50.24 cm. Find Ben's mistake and write the correct circumference.",
    answer:
      "Ben used the AREA formula (πr^2) for a circumference. Correct: C = 2πr = 2 x 3.14 x 4 = 25.12 cm.",
    accept: ["25.12 cm", "25.12"],
    hints: ["", "", ""],
  },
];

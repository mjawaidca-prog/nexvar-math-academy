// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U07-QUIZ-A-and-B.md (outcomes AB-G7-SS1 + SS2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle has diameter 22 cm. What is its radius?",
    answer: "11 cm", accept: ["11"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A circle has radius 9 cm. Its diameter is:",
    choices: ["4.5 cm", "9 cm", "18 cm", "27 cm"], answer: "18 cm",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A circle is divided into 3 sectors. Two central angles are 80° and 150°. Find the third central angle.",
    answer: "130°", accept: ["130"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the circumference of a circle with diameter 9 cm. (Use π ≈ 3.14.)",
    answer: "28.26 cm", accept: ["28.26"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the area of a circle with radius 2 cm. (Use π ≈ 3.14.)",
    answer: "12.56 cm2", accept: ["12.56 cm²", "12.56", "12.56 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "You will construct a circle with diameter 18 cm. To what length do you set the compass opening?",
    answer: "9 cm", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A parallelogram has base 9 cm, perpendicular height 5 cm, and a slanted side of 6 cm. Find its area.",
    answer: "45 cm2", accept: ["45 cm²", "45", "45 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - circumference",
    question: "A hula hoop has radius 45 cm. Find its circumference. (Use π ≈ 3.14.)",
    answer: "282.6 cm", accept: ["282.6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A circular tray has diameter 10 cm. Find its area. (Use π ≈ 3.14.)",
    answer: "78.5 cm2", accept: ["78.5 cm²", "78.5", "78.5 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara's problem: \"Find the circumference of a circle with radius 6 cm.\" Tara writes: C = 3.14 x 6 = 18.84 cm. Find Tara's mistake and write the correct circumference.",
    answer:
      "Tara used π x r - the radius where the diameter belongs. Correct: C = 2 x 3.14 x 6 = 37.68 cm.",
    accept: ["37.68 cm", "37.68"],
    hints: ["", "", ""],
  },
];

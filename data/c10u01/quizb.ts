// Quiz B - parallel retake form
// Transcribed from curriculum/content/C10U01-measurement-systems.md (outcome AB-MAT10C-M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 6500 mm to metres.",
    answer: "6.5 m",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which unit is best for the distance between two cities?",
    choices: ["mm", "cm", "m", "km"], answer: "km",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 8 ft to centimetres. (Factor: 1 ft = 30.48 cm.)",
    answer: "243.84 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A triangular garden plot has sides 6 m, 8 m, and 10 m. How many metres of edging are needed to go around it?",
    answer: "24 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the circumference of a circle with diameter 22 m. (Use pi = 3.14.)",
    answer: "69.08 m",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which is a reasonable height for a basketball rim?",
    choices: ["0.3 m", "3 m", "30 m", "300 m"], answer: "3 m",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A circle has circumference 47.1 in. Find its diameter. (Use pi = 3.14.)",
    answer: "15 in",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo writes: \"The perimeter of a semicircle with diameter 16 cm is 3.14 x 16 = 50.24 cm.\" Find Leo's TWO mistakes and give the correct perimeter.",
    answer: "41.12 cm - Mistake 1: 50.24 cm is the FULL circle's circumference, so the semicircle's arc is half of that, 25.12 cm. Mistake 2: he omitted the straight diameter edge. Correct: 25.12 + 16 = 41.12 cm", accept: ["Mistake 1: 50.24 cm is the FULL circle's circumference - a semicircle's arc is half of that, 25.12 cm. Mistake 2: he omitted the straight diameter edge. Correct perimeter: 25.12 + 16 = 41.12 cm.", "41.12 cm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A room is 5 yd long and 3 yd wide. Edging tape is placed around the entire perimeter. How many feet of tape are needed?",
    answer: "48 ft", accept: ["48 ft (P = 2(5 + 3) = 16 yd; 16 x 3 = 48 ft)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Board A is 2.4 m long. Board B is 7 ft long. (Factor: 1 ft = 30.48 cm.) Which board is longer, and by how many centimetres?",
    answer: "Board A, by 26.64 cm", accept: ["Board A, by 26.64 cm (B: 7 x 30.48 = 213.36 cm; A: 2.4 m = 240 cm; 240 - 213.36 = 26.64 cm)"],
    hints: ["", "", ""],
  },
];

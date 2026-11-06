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
      "Maya converts 127 cm to inches by writing 127 x 2.54 = 322.58 in. (Factor: 1 in = 2.54 cm.) Find Maya's mistake and give the correct conversion.",
    answer: "50 in - she multiplied instead of dividing; inches are the larger unit, so the count must shrink: 127 / 2.54 = 50 in", accept: ["She multiplied instead of dividing. Inches are the larger unit, so the count must shrink: 127 / 2.54 = 50 in. Reasonableness check: 127 cm is a bit over a metre - about 50 in - nowhere near 322.58 in.", "50 in"],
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
    answer: "Board A, by 26.64 cm", accept: ["Board A, by 26.64 cm (B: 7 x 30.48 = 213.36 cm; A: 2.4 m = 240 cm; 240 - 213.36 = 26.64 cm)", "A; 26.64 cm", "Board A; 26.64 cm"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U04-area-surface-area.md (outcome AB-MAT10-3-M4; A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the best referent for an area of 1 ft²?",
    choices: ["A floor tile measuring 12 in x 12 in", "A bath towel", "A door", "A dime"], answer: "A floor tile measuring 12 in x 12 in",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A shape on an imperial grid (each square 1 in²) covers 20 full squares and 10 partial squares (about half each). Estimate its area.",
    answer: "≈ 25 in2", accept: ["About 25 in2", "25 in²", "23 in2", "27 in2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the area of a parallelogram with base 11 cm and perpendicular height 4 cm.",
    answer: "44 cm2", accept: ["44 cm²", "44"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the area of a circle with diameter 16 cm. (π ≈ 3.14)",
    answer: "200.96 cm2", accept: ["200.96 cm²", "200.96"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Convert 6 yd² to square feet.",
    answer: "54 ft2", accept: ["54 ft²", "54"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A garden is a rectangle 12 m x 5 m. A square shed footprint, 2 m x 2 m, sits inside it and is not planted. Find the planted area.",
    answer: "56 m2", accept: ["56 m²", "56"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the surface area of a closed cylinder with radius 5 cm and height 9 cm. (π ≈ 3.14)",
    answer: "439.6 cm2", accept: ["439.6 cm²", "439.6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "\"Convert 4 yd² to ft².\" Bea multiplies 4 x 3 = 12 and writes 12 ft². Find Bea's error and the correct conversion.",
    answer: "36 ft2",
    accept: ["36 ft2", "36 ft²", "Bea used the LINEAR factor 3 instead of the squared area factor 9. Correct: 4 x 9 = 36 ft2."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "(A1) A triangle has area 36 cm² and base 9 cm. Find its height.",
    answer: "8 cm", accept: ["8 cm - 36 = 1/2 x 9 x h so h = 2 x 36 / 9 = 8; verify: 1/2 x 9 x 8 = 36", "8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the surface area of a cone with radius 5 cm and slant height 9 cm. (π ≈ 3.14)",
    answer: "219.8 cm2", accept: ["219.8 cm²", "219.8"],
    hints: ["", "", ""],
  },
];

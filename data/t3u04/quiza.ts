// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U04-area-surface-area.md (outcome AB-MAT10-3-M4; A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the best referent for an area of 1 m²?",
    choices: ["The top of a card table", "Your thumbnail", "A sheet of paper", "A floor tile"], answer: "The top of a card table",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A shape on a centimetre grid covers 15 full squares and 6 partial squares (about half each). Estimate its area, and state your method in one sentence.",
    answer: "≈ 18 cm2", accept: ["About 18 cm2", "18 cm²", "17 cm2", "19 cm2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Find the area of a triangle with base 8 cm and height 5 cm.",
    answer: "20 cm2", accept: ["20 cm²", "20"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the area of a circle with radius 7 cm. (π ≈ 3.14)",
    answer: "153.86 cm2", accept: ["153.86 cm²", "153.86"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Convert 3 ft² to square inches.",
    answer: "432 in2", accept: ["432 in²", "432"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A patio is a rectangle 7 m x 4 m with a square fire-pit pad, 3 m x 3 m, attached along one side (both are paved). Find the total paved area.",
    answer: "37 m2", accept: ["37 m²", "37"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the surface area of a closed cylinder with radius 4 cm and height 6 cm. (π ≈ 3.14)",
    answer: "251.2 cm2", accept: ["251.2 cm²", "251.2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "\"Convert 2 m² to cm².\" Ari multiplies 2 x 100 = 200 and writes 200 cm². Find Ari's error and the correct conversion.",
    answer: "Ari used the LINEAR factor 100 instead of the squared area factor 10,000. Correct: 2 x 10,000 = 20,000 cm2.",
    accept: ["20,000 cm2", "20000 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangle has area 72 m² and length 9 m. Find its width. Show the isolation steps and verify by substitution.",
    answer: "8 m", accept: ["8 m - 72 = 9 x w so w = 72 / 9 = 8; verify: 9 x 8 = 72", "8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Find the surface area of a cone with radius 7 cm and slant height 12 cm. Show both terms separately. (π ≈ 3.14)",
    answer: "417.62 cm2", accept: ["417.62 cm²", "417.62"],
    hints: ["", "", ""],
  },
];

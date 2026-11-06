// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U11-area-perimeter.md (Unit Quiz A, outcome AB-G5-5M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 11 cm long and 6 cm wide. Find its perimeter.",
    answer: "34 cm", accept: ["34"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A rectangular patio is 14 m long and 3 m wide. Find its area.",
    answer: "42 m2", accept: ["42 m²", "42"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The area of a classroom floor is best expressed in:",
    choices: ["cm2", "m2", "km2"], answer: "m2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A rectangle is 7 cm long and 5 cm wide. Its area is:",
    choices: ["12 cm2", "24 cm2", "35 cm2", "35 cm"], answer: "35 cm2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A rectangle has area 72 cm2. Its width is 8 cm. Find its length.",
    answer: "9 cm", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A ribbon border goes around the edge of a rectangular poster board that is 30 cm long and 20 cm wide. How many centimetres of ribbon are needed?",
    answer: "100 cm", accept: ["100"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A vegetable garden is 11 m long and 6 m wide. Seed is spread over the whole garden. How many square metres does the seed cover?",
    answer: "66 m2", accept: ["66 m²", "66"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam measures a rectangle that is 15 cm long and 4 cm wide. He writes: \"Perimeter = 15 + 4 = 19 cm.\" Find Liam's mistake and write the correct perimeter.",
    answer: "38 cm", accept: ["Liam added only one length and one width - half the walk. Correct: P = 15 + 4 + 15 + 4 = 38 cm.", "38"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two rectangles each have area 48 cm2. Rectangle 1 is 12 cm by 4 cm. Rectangle 2 is 6 cm by 8 cm. Which has the smaller perimeter, and what is it?",
    answer: "Rectangle 2, with P = 28 cm", accept: ["Rectangle 2, with P = 28 cm (Rectangle 1: P = 32 cm).", "Rectangle 2 - 28 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A hall floor is 10 m long and 8 m wide. (a) Find its area in m2. (b) Restate that area in cm2.",
    answer: "(a) 80 m2 (b) 800 000 cm2", accept: ["(a) A = 10 x 8 = 80 m2. (b) 80 x 10 000 = 800 000 cm2.", "80 m2; 800 000 cm2"],
    hints: ["", "", ""],
  },
];

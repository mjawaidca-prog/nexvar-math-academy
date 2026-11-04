// Quiz B - parallel retake form
// Transcribed from curriculum/content/G5U11-area-perimeter.md (Unit Quiz B, outcome AB-G5-5M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 13 cm long and 5 cm wide. Find its perimeter.",
    answer: "36 cm", accept: ["36"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A rectangular rug is 12 m long and 6 m wide. Find its area.",
    answer: "72 m2", accept: ["72 m²", "72"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The area of a city is best expressed in:",
    choices: ["cm2", "m2", "km2"], answer: "km2",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A rectangle is 9 m long and 7 m wide. Its perimeter is:",
    choices: ["16 m", "32 m", "63 m2", "32 m2"], answer: "32 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A rectangle has perimeter 40 cm. Its length is 12 cm. Find its width.",
    answer: "8 cm", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A fence is built around a rectangular dog pen that is 18 m long and 9 m wide. How many metres of fencing are needed?",
    answer: "54 m", accept: ["54"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A patio is 7 m long and 5 m wide. Paving stones cover the whole patio. How many square metres do the stones cover?",
    answer: "35 m2", accept: ["35 m²", "35"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava finds the area of a rectangle that is 11 cm long and 3 cm wide. She writes: \"Area = 11 + 3 = 14 cm2.\" Find Ava's mistake and write the correct area.",
    answer: "33 cm2", accept: ["Ava ADDED the sides instead of multiplying them. Area counts unit squares in rows: A = 11 x 3 = 33 cm2.", "33 cm²", "33"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two rectangles each have area 60 cm2. Rectangle 1 is 15 cm by 4 cm. Rectangle 2 is 10 cm by 6 cm. Which has the smaller perimeter, and what is it?",
    answer: "Rectangle 2, with P = 32 cm", accept: ["Rectangle 2, with P = 32 cm (Rectangle 1: P = 38 cm).", "Rectangle 2 - 32 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangular sign is 2 m long and 1 m wide. (a) Find its area in m2. (b) Restate that area in cm2.",
    answer: "(a) 2 m2 (b) 20 000 cm2", accept: ["(a) A = 2 x 1 = 2 m2. (b) 2 x 10 000 = 20 000 cm2.", "2 m2; 20 000 cm2"],
    hints: ["", "", ""],
  },
];

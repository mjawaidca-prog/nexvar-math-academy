// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U03-linear-measurement.md (outcome AB-MAT10-3-M3, A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate the height of a flagpole. The pole is about 5 door-heights tall, and one door is about 2 m. State your estimate and your referent chain.",
    answer: "≈ 10 m", accept: ["About 10 m (5 doors x 2 m)", "10 m", "9 m", "11 m"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which is the best referent for estimating a length of 1 inch?",
    choices: ["The width of an adult thumb", "The length of a pencil", "The thickness of a dime", "The length of a paper clip"], answer: "The width of an adult thumb",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pipe has an outside diameter of 6.8 cm and a wall thickness of 0.35 cm. Find its inside diameter.",
    answer: "6.1 cm", accept: ["6.1"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A trim piece is 13 1/2 in long. Where is its midpoint, measured from one end?",
    answer: "6 3/4 in", accept: ["6 3/4"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the perimeter of a rectangle 7.4 m long and 3.2 m wide.",
    answer: "21.2 m", accept: ["21.2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the circumference of a circle with diameter 40 cm. (π ≈ 3.14)",
    answer: "125.6 cm", accept: ["125.6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A box measures 55 cm x 35 cm x 25 cm. The carrier's standard limit is L + W + H ≤ 120 cm. Does the box ship standard? Show the sum.",
    answer: "Yes", accept: ["Yes - 55 + 35 + 25 = 115 cm ≤ 120 cm", "Yes, 115 cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam adds 2 3/8 in + 1 1/2 in and writes 3 4/10 in. Find Sam's error and write the correct sum.",
    answer: "Sam added numerators and denominators straight across (3 + 1 over 8 + 2 = 4/10) instead of renaming to a common denominator. Correct: 2 3/8 + 1 4/8 = 3 7/8 in.",
    accept: ["3 7/8 in", "3 7/8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangle has perimeter 54 m and length 15 m. Find its width. Show the isolation steps and verify by substitution.",
    answer: "12 m", accept: ["12 m - 54 = 2(15 + w) so 15 + w = 27, then w = 12; verify: 2(15 + 12) = 54", "12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A circle has circumference 62.8 cm. Find its diameter. Show the isolation and verify by substitution.",
    answer: "20 cm", accept: ["20 cm - d = 62.8 / 3.14 = 20; verify: 3.14 x 20 = 62.8", "20"],
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U08-pythagoras-angles.md (outcome AB-G8-8G2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 6 cm and 2.5 cm. Find the hypotenuse.",
    answer: "6.5 cm", accept: ["6.5"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 10 cm and one leg 6 cm. Find the other leg.",
    answer: "8 cm", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A triangle has sides 5 cm, 6 cm and 9 cm. Is it right-angled?",
    answer: "Not right-angled: 5^2 + 6^2 = 61, not equal to 81 = 9^2", accept: ["Not right-angled", "No - 61 ≠ 81"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Can sides of 3 cm, 7 cm and 11 cm form a triangle? Give the deciding comparison.",
    answer: "No: 3 + 7 = 10 < 11", accept: ["No"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A right triangle has sides 6 cm, 8 cm and 10 cm, with the right angle between the 6 cm and 8 cm sides. The hypotenuse is:",
    choices: ["the 6 cm side", "the 8 cm side", "the 10 cm side", "whichever side is drawn at the bottom"], answer: "the 10 cm side",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Two interior angles of a triangle measure 64 degrees and 49 degrees. Find the third angle.",
    answer: "67", accept: ["67°", "67 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An isosceles triangle has a base angle of 48 degrees. Find the vertex angle.",
    answer: "84", accept: ["84°", "84 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi's problem: \"Find the hypotenuse of a right triangle with legs 6 cm and 8 cm.\" Ravi writes: c = 6 + 8 = 14 cm. Find Ravi's mistake and write the correct hypotenuse.",
    answer: "10 cm - Ravi added the legs instead of applying the theorem", accept: ["Ravi added the legs instead of applying the theorem. Correct: c^2 = 6^2 + 8^2 = 36 + 64 = 100, so c = 10 cm.", "10 cm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A 5 m ladder leans against a wall. Its foot is 3 m from the wall. How high up the wall does the ladder reach?",
    answer: "4 m", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right triangle has legs 5 cm and 6 cm. Give the hypotenuse as an exact value and to the nearest tenth.",
    answer: "sqrt(61) cm, approx 7.8 cm", accept: ["√61 cm ≈ 7.8 cm", "sqrt(61) cm ≈ 7.8 cm", "sqrt(61), 7.8"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U05-pythagoras.md (Quiz B; outcomes AB-MAT10-3-G2 + A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 15 cm and 20 cm. Find the hypotenuse.",
    answer: "25 cm",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 8 m, 15 m and 17 m. Is it a right triangle? Show the check.",
    answer: "Yes", accept: ["Yes - 8^2 + 15^2 = 64 + 225 = 289 = 17^2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which set of lengths is a Pythagorean triple?",
    choices: ["4, 5, 8", "12, 16, 20", "7, 10, 12", "9, 15, 18"], answer: "12, 16, 20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A 10 m ladder leans against a plumb wall. Its foot is 6 m from the wall. How high up the wall does the ladder reach?",
    answer: "8 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In c^2 = a^2 + b^2, c = 34 and a = 16. Find b, showing the isolation step. (A1)",
    answer: "b = 30", accept: ["30"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A right triangle has hypotenuse 41 cm and one leg 9 cm. Which set-up correctly finds the other leg, b?",
    choices: ["b^2 = 9^2 - 41^2", "b^2 = 41^2 + 9^2", "b = 41 - 9", "b^2 = 41^2 - 9^2"], answer: "b^2 = 41^2 - 9^2",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "To square a corner, a builder marks 45 cm along one side and 60 cm along the other. What diagonal measurement proves the corner is square?",
    answer: "75 cm",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student finds a missing leg: hypotenuse 15 cm, known leg 9 cm. The student writes: \"b^2 = 15^2 + 9^2 = 306, so b is about 17.5 cm.\" Find the TWO mistakes and give the correct leg.",
    answer: "12 cm", accept: ["Mistake 1 - added the squares instead of subtracting to isolate the leg: b^2 = 225 - 81 = 144. Mistake 2 - the size check: 17.5 cm is longer than the 15 cm hypotenuse, impossible for a leg. Correct leg: b = √144 = 12 cm.", "Added instead of subtracting, and the answer is longer than the hypotenuse; correct leg 12 cm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "The square on the hypotenuse of a right triangle has area 289 cm2. The square on one leg has area 64 cm2. What is the area of the square on the other leg?",
    answer: "225 cm2", accept: ["225 cm²", "225"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right-triangular brace panel has legs 33 cm and 56 cm. (a) How long is the diagonal brace across it? (b) A second panel has a diagonal of 65 cm and one side of 56 cm. Find its other side.",
    answer: "(a) 65 cm (b) 33 cm", accept: ["(a) 65 cm (d^2 = 1089 + 3136 = 4225; d = √4225) (b) 33 cm (s^2 = 4225 - 3136 = 1089; s = √1089)"],
    hints: ["", "", ""],
  },
];

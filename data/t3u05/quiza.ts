// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U05-pythagoras.md (Quiz A; outcomes AB-MAT10-3-G2 + A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 12 cm and 16 cm. Find the hypotenuse.",
    answer: "20 cm",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 9 m, 12 m and 15 m. Is it a right triangle? Show the check.",
    answer: "Yes", accept: ["Yes - 9^2 + 12^2 = 81 + 144 = 225 = 15^2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which set of lengths is a Pythagorean triple?",
    choices: ["6, 9, 12", "10, 24, 26", "5, 8, 10", "3, 5, 7"], answer: "10, 24, 26",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A 13 m ladder leans against a plumb wall. Its foot is 5 m from the wall. How high up the wall does the ladder reach?",
    answer: "12 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In c^2 = a^2 + b^2, c = 26 and a = 10. Find b, showing the isolation step. (A1)",
    answer: "b = 24", accept: ["24"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A right triangle has hypotenuse 30 cm and one leg 18 cm. Which set-up correctly finds the other leg, b?",
    choices: ["b^2 = 30^2 + 18^2", "b = 30 - 18", "b^2 = 30^2 - 18^2", "b^2 = 18^2 - 30^2"], answer: "b^2 = 30^2 - 18^2",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "To square a corner, a builder marks 90 cm along one side and 120 cm along the other. What diagonal measurement proves the corner is square?",
    answer: "150 cm",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student finds the hypotenuse for legs 7 cm and 24 cm and writes: \"c^2 = 7^2 + 24^2 = 49 + 576 = 625, so c = 625 cm.\" Find the mistake and give the correct hypotenuse.",
    answer: "25 cm", accept: ["The student stopped at c^2 - 625 is the AREA of the square on the hypotenuse, not its length. Correct: c = √625 = 25 cm.", "625 is c^2, not c; c = 25 cm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "The square on the hypotenuse of a right triangle has area 625 cm2. The square on one leg has area 49 cm2. What is the area of the square on the other leg?",
    answer: "576 cm2", accept: ["576 cm²", "576"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A wheelchair ramp rises 0.7 m over a horizontal run of 2.4 m. (a) How long is the ramp's sloped surface? (b) A second ramp has a sloped surface of 2.5 m and a horizontal run of 2.0 m. How high does it rise?",
    answer: "(a) 2.5 m (b) 1.5 m", accept: ["(a) 2.5 m (s^2 = 5.76 + 0.49 = 6.25; s = √6.25) (b) 1.5 m (r^2 = 6.25 - 4.00 = 2.25; r = √2.25)"],
    hints: ["", "", ""],
  },
];

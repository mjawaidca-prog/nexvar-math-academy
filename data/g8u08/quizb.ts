// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U08-pythagoras-angles.md (outcome AB-G8-8G2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 5 cm and 12 cm. Find the hypotenuse.",
    answer: "13 cm", accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 5 cm and one leg 4 cm. Find the other leg.",
    answer: "3 cm", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A triangle has sides 6 cm, 8 cm and 10 cm. Is it right-angled?",
    answer: "Yes, right-angled: 6^2 + 8^2 = 100 = 10^2", accept: ["Right-angled", "Yes - 36 + 64 = 100"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Can sides of 4 cm, 5 cm and 8 cm form a triangle? Give the deciding comparison.",
    answer: "Yes: 4 + 5 = 9 > 8", accept: ["Yes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Triangle PQR has a right angle at vertex P. Its sides are PQ = 3 cm, QR = 5 cm and RP = 4 cm. The hypotenuse is:",
    choices: ["PQ", "RP", "QR", "the side touching P"], answer: "QR",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Two interior angles of a triangle measure 92 degrees and 41 degrees. Find the third angle.",
    answer: "47", accept: ["47°", "47 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An isosceles triangle has a vertex angle of 58 degrees. Find each base angle.",
    answer: "61 each", accept: ["61", "61° each", "61 degrees each"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sana's problem: \"A right triangle has hypotenuse 9 cm and one leg 5 cm. Find the other leg.\" Sana writes: b^2 = 9^2 + 5^2 = 106, so b is approx 10.3 cm. Find Sana's mistake and write the correct leg length (to the nearest tenth).",
    answer: "approx 7.5 cm - Sana added the squares; finding a leg requires subtracting", accept: ["Sana added the squares; finding a leg requires subtracting: b^2 = 9^2 - 5^2 = 81 - 25 = 56, so b = sqrt(56), approx 7.5 cm.", "7.5 cm"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A support cable runs from a point 8 m up a pole to an anchor in the ground. The cable is 10 m long and forms the hypotenuse of a right triangle with the pole and the ground. How far is the anchor from the base of the pole?",
    answer: "6 m", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A right triangle has legs 4 cm and 7 cm. Give the hypotenuse as an exact value and to the nearest tenth.",
    answer: "sqrt(65) cm, approx 8.1 cm", accept: ["√65 cm ≈ 8.1 cm", "sqrt(65) cm ≈ 8.1 cm", "sqrt(65), 8.1"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/C10U03-trigonometry.md (outcome AB-MAT10C Measurement SO 4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle JKM has its right angle at M. J is at the top, K at the bottom left, M at the bottom right. JK = 26 cm (the slanted side), JM = 10 cm (the side running down from J to M), KM = 24 cm (the bottom side). For the marked angle at J, name the hypotenuse, the opposite side and the adjacent side, with lengths.",
    answer: "Hypotenuse JK = 26 cm; opposite side KM = 24 cm; adjacent side JM = 10 cm", accept: ["JK = 26 cm; KM = 24 cm; JM = 10 cm", "Hypotenuse JK = 26 cm, opposite KM = 24 cm, adjacent JM = 10 cm"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A right triangle has, for angle θ: opposite side 20 cm, adjacent side 21 cm, hypotenuse 29 cm. cos θ equals:",
    choices: ["20/29", "21/29", "29/21", "20/21"], answer: "21/29",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A right triangle has hypotenuse 19 cm and a marked angle of 48°. Find the side adjacent to the marked angle.",
    answer: "12.7 cm", accept: ["12.7"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A right triangle has a marked angle of 38° and the side opposite the angle is 11 cm. Find the hypotenuse.",
    answer: "17.9 cm", accept: ["17.9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A right triangle has the side adjacent to the marked angle equal to 18 cm and the hypotenuse equal to 22 cm. Find the marked angle.",
    answer: "35°", accept: ["35", "35.1°", "35.1"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A right triangle has an acute angle of 24° and hypotenuse 36 cm. Find both legs.",
    answer: "Opposite = 14.6 cm; adjacent = 32.9 cm", accept: ["Opposite = 14.6 cm (36 × sin 24°); adjacent = 32.9 cm (36 × cos 24°)", "14.6 cm; 32.9 cm", "14.6; 32.9"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From a point 52 m from a tower, the angle of elevation to the top is 39° (eye at ground level). Find the tower's height.",
    answer: "42.1 m", accept: ["42.1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana's problem: \"A right triangle has hypotenuse 23 cm and a marked angle of 56°. Find the side adjacent to the angle.\" Ana writes: x = 23 ÷ cos 56° = 41.1 cm. Find Ana's mistake and write the correct length.",
    answer: "12.9 cm", accept: ["Ana DIVIDED by cos 56°, but the unknown is on top of cos 56° = x/23, so the fix is to multiply: x = 23 × cos 56° ≈ 12.9 cm.", "12.9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - two steps",
    question: "From a balcony 48 m above the ground, the angle of depression to a bicycle is 31°. (a) Find the bicycle's distance from the base of the building. (b) State the angle of elevation from the bicycle to the balcony.",
    answer: "(a) 79.9 m (b) 31°", accept: ["(a) 79.9 m (d = 48 ÷ tan 31°). (b) 31°", "79.9 m; 31°", "79.9; 31"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A student whose eyes are 1.5 m above the ground stands 22 m from a tree. Using a clinometer, she measures an angle of elevation of 51° to the top of the tree. Find the tree's height.",
    answer: "28.7 m", accept: ["28.7"],
    hints: ["", "", ""],
  },
];

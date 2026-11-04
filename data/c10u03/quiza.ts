// Quiz A - first attempt form
// Transcribed from curriculum/content/C10U03-trigonometry.md (outcome AB-MAT10C Measurement SO 4)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangle PQR has its right angle at R. P is at the top, Q at the bottom left, R at the bottom right. PQ = 25 cm (the slanted side), PR = 7 cm (the side running down from P to R), QR = 24 cm (the bottom side). For the marked angle at P, name the hypotenuse, the opposite side and the adjacent side, with lengths.",
    answer: "Hypotenuse PQ = 25 cm; opposite side QR = 24 cm; adjacent side PR = 7 cm", accept: ["PQ = 25 cm; QR = 24 cm; PR = 7 cm", "Hypotenuse PQ = 25 cm, opposite QR = 24 cm, adjacent PR = 7 cm"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A right triangle has, for angle θ: opposite side 8 cm, adjacent side 15 cm, hypotenuse 17 cm. tan θ equals:",
    choices: ["8/17", "15/8", "15/17", "8/15"], answer: "8/15",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A right triangle has hypotenuse 28 cm and a marked angle of 33°. Find the side opposite the marked angle.",
    answer: "15.2 cm", accept: ["15.2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A right triangle has a marked angle of 52° and the side adjacent to the angle is 13 cm. Find the hypotenuse.",
    answer: "21.1 cm", accept: ["21.1"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A right triangle has the side opposite the marked angle equal to 14 cm and the hypotenuse equal to 20 cm. Find the marked angle.",
    answer: "44°", accept: ["44", "44.4°", "44.4"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A right triangle has an acute angle of 71° and the side opposite it is 19 cm. Find the hypotenuse and the remaining side.",
    answer: "Hypotenuse = 20.1 cm; remaining side = 6.5 cm", accept: ["Hypotenuse = 20.1 cm (19 ÷ sin 71°); remaining side = 6.5 cm (19 ÷ tan 71°)", "20.1 cm; 6.5 cm", "20.1; 6.5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From a point 45 m from a building, the angle of elevation to the roof is 63° (eye at ground level). Find the building's height.",
    answer: "88.3 m", accept: ["88.3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Theo's problem: \"A right triangle has a marked angle of 29° and the adjacent side is 16 cm. Find the opposite side.\" Theo writes: x = 16 ÷ tan 29° = 28.9 cm. Find Theo's mistake and write the correct length.",
    answer: "8.9 cm", accept: ["Theo DIVIDED by tan 29°, but the unknown is on top of tan 29° = x/16, so the fix is to multiply: x = 16 × tan 29° ≈ 8.9 cm.", "8.9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - two steps",
    question: "From the top of an 85 m cliff, the angle of depression to a boat is 24°. (a) Find the boat's distance from the base of the cliff. (b) State the angle of elevation from the boat to the top of the cliff.",
    answer: "(a) 190.9 m (b) 24°", accept: ["(a) 190.9 m (d = 85 ÷ tan 24°). (b) 24°", "190.9 m; 24°", "190.9; 24"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Two guy wires run from the top of a 30 m pole to anchors on opposite sides of the pole. One wire makes a 64° angle with the ground, the other 47°. How far apart are the anchors?",
    answer: "42.6 m", accept: ["42.6"],
    hints: ["", "", ""],
  },
];

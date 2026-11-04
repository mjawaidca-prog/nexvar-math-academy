// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U03-linear-measurement.md (outcome AB-MAT10-3-M3, A1 threaded)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate the length of a hallway. The hallway is about 12 paces long, and one pace is about 1 m. State your estimate and your referent chain.",
    answer: "≈ 12 m", accept: ["About 12 m (12 paces x 1 m)", "12 m", "11 m", "13 m"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which is the best referent for estimating a length of 1 cm?",
    choices: ["The width of a baby fingernail", "The height of a door", "The length of a shoe", "The length of a baseball bat"], answer: "The width of a baby fingernail",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pipe has an outside diameter of 9.6 cm and a wall thickness of 0.3 cm. Find its inside diameter.",
    answer: "9.0 cm", accept: ["9 cm", "9.0"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A board is 8 3/4 in long. Where is its midpoint, measured from one end?",
    answer: "4 3/8 in", accept: ["4 3/8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the perimeter of a rectangle 6.3 m long and 4.1 m wide.",
    answer: "20.8 m", accept: ["20.8"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the circumference of a circle with radius 15 cm. (π ≈ 3.14)",
    answer: "94.2 cm", accept: ["94.2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A box measures 65 cm x 40 cm x 30 cm. The carrier's standard limit is L + W + H ≤ 130 cm. Does the box ship standard? Show the sum.",
    answer: "No", accept: ["No - 65 + 40 + 30 = 135 cm > 130 cm", "No, 135 cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee computes 5 1/4 in - 3 3/4 in and writes 2 1/2 in. Find Lee's error and write the correct difference.",
    answer: "Lee subtracted the numerators without regrouping (he effectively did 3/4 - 1/4 on the fraction parts and kept the whole-number difference of 2). The top fraction 1/4 cannot cover 3/4: regroup one whole - 5 1/4 = 4 5/4, then 4 5/4 - 3 3/4 = 1 2/4 = 1 1/2 in.",
    accept: ["1 1/2 in", "1 1/2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangle has perimeter 68 cm and width 13 cm. Find its length. Show the isolation steps and verify by substitution.",
    answer: "21 cm", accept: ["21 cm - 68 = 2(l + 13) so l + 13 = 34, then l = 21; verify: 2(21 + 13) = 68", "21"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A circle has circumference 125.6 cm. Find its radius. Show the isolation and verify by substitution.",
    answer: "20 cm", accept: ["20 cm - r = 125.6 / (2 x 3.14) = 125.6 / 6.28 = 20; verify: 2 x 3.14 x 20 = 125.6", "20"],
    hints: ["", "", ""],
  },
];

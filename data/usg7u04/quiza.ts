// Quiz A - first attempt form
// CCSS 7.G.B.5, 7.G.A.2, 7.G.A.3
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two angles are supplementary. One measures 67 degrees. Find the other angle.",
    answer: "113 degrees", accept: ["113", "113 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Can sides of length 6 cm, 9 cm, and 14 cm form a triangle? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A square pyramid is sliced by a plane parallel to its base. The cross-section is:",
    choices: [
      "A triangle",
      "A smaller square, similar to the base",
      "A square the same size as the base",
      "A trapezoid",
    ],
    answer: "A smaller square, similar to the base",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Two complementary angles measure x degrees and (x + 30) degrees. Find x.",
    answer: "30", accept: ["x = 30"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A triangle is described only by its three angles: 60 degrees, 60 degrees, 60 degrees. How many different triangles fit?",
    choices: [
      "Exactly one",
      "More than one - any size with the same shape",
      "None",
      "Exactly three",
    ],
    answer: "More than one - any size with the same shape",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "When two lines cross, one angle measures 125 degrees. Find its vertical angle.",
    answer: "125 degrees", accept: ["125", "125 deg"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A rectangular prism is sliced by a plane parallel to one of its side faces. Name the cross-section shape.",
    answer: "A rectangle", accept: ["rectangle"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says sides of 4 cm, 6 cm, and 11 cm form a triangle. Find Sam's error: do they form a triangle? Answer with the verdict and the sums you compared.",
    answer: "No - 4 + 6 = 10, which is not more than 11",
    accept: ["no", "no triangle: 4 + 6 = 10 < 11", "no - the short sides sum to 10, less than 11"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two angles are supplementary. One measures 88 degrees. Find the other angle.",
    answer: "92 degrees", accept: ["92", "92 deg"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two supplementary angles measure (2x) degrees and (3x) degrees. (a) Find x. (b) Find the larger angle.",
    answer: "(a) 36 (b) 108 degrees", accept: ["36; 108", "(a) x = 36. (b) 108 degrees."],
    hints: ["", "", ""],
  },
];

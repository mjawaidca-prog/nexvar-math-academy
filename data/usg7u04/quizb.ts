// Quiz B - parallel retake form
// CCSS 7.G.B.5, 7.G.A.2, 7.G.A.3
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two angles are complementary. One measures 51 degrees. Find the other angle.",
    answer: "39 degrees", accept: ["39", "39 deg"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Can sides of length 3 cm, 8 cm, and 12 cm form a triangle? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A square pyramid is sliced by a vertical plane through its apex. The cross-section is:",
    choices: ["A square", "A rectangle", "A triangle", "A trapezoid"],
    answer: "A triangle",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Two supplementary angles measure (3x) degrees and (x) degrees. Find x.",
    answer: "45", accept: ["x = 45"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Sides of length 10, 10, and 10 determine:",
    choices: [
      "More than one triangle",
      "Exactly one triangle",
      "No triangle",
      "A triangle only with the angles given",
    ],
    answer: "Exactly one triangle",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Two lines cross. One angle measures 59 degrees. Find the angle adjacent to it (on the same straight line).",
    answer: "121 degrees", accept: ["121", "121 deg"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A cube is sliced by a plane parallel to its base. Name the cross-section shape.",
    answer: "A square", accept: ["square"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim says the complement of a 65-degree angle is 115 degrees. Find Kim's mistake: what is the complement really?",
    answer: "25 degrees", accept: ["25", "the complement is 25 degrees"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two angles are complementary. One measures 17 degrees. Find the other angle.",
    answer: "73 degrees", accept: ["73", "73 deg"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Can a triangle have angles of 45 degrees, 45 degrees, and 95 degrees? (b) Sides of 7, 7, and 7: exactly one triangle or more than one?",
    answer: "(a) No (b) Exactly one", accept: ["no; exactly one", "(a) No. (b) Exactly one."],
    hints: ["", "", ""],
  },
];

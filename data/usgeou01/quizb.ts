// Quiz B - parallel retake form
// CCSS HSG-CO.A.1, HSG-CO.A.2, HSG-CO.A.3, HSG-CO.A.4, HSG-CO.A.5, HSG-CO.B.6
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Translate the point (-2, 3) using the rule (x, y) -> (x + 4, y - 5). What is the image?",
    answer: "(2, -2)", accept: ["2, -2", "(2,-2)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the image of the point (6, -2) after a reflection over the x-axis?",
    choices: ["(-6, -2)", "(6, 2)", "(-2, 6)", "(2, -6)"], answer: "(6, 2)",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rotate the point (0, 7) by 180 degrees about the origin. What is the image?",
    answer: "(0, -7)", accept: ["0, -7", "(0,-7)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which statement uses the precise definition of perpendicular lines?",
    choices: ["Perpendicular lines are lines that cross somewhere", "Perpendicular lines are two lines that meet to form a right angle", "Perpendicular lines are lines shaped like the letter T in any position", "Perpendicular lines are lines that are not parallel"], answer: "Perpendicular lines are two lines that meet to form a right angle",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many lines of symmetry does a rectangle that is not a square have?",
    answer: "2", accept: ["2 lines", "two"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Triangle C has angles measuring 40 degrees, 60 degrees and 80 degrees. Triangle D has angles measuring 40 degrees, 60 degrees and 80 degrees, but every side of D is twice as long as the corresponding side of C. Are the triangles congruent, and why?",
    choices: ["Yes, because all corresponding angles are congruent", "No, because rigid motions preserve distances, and the side lengths of D differ from those of C", "Yes, because a dilation is a rigid motion", "No, because congruent triangles must have identical coordinates"], answer: "No, because rigid motions preserve distances, and the side lengths of D differ from those of C",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Start with the point (-4, 1). Reflect it over the y-axis, then translate the result using (x, y) -> (x - 1, y + 3). What is the final point?",
    answer: "(3, 4)", accept: ["3, 4", "(3,4)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"Translating the point (2, 2) using (x, y) -> (x + 3, y - 1) gives (5, 3).\" Find Leo's mistake: what is the correct image?",
    answer: "(5, 1)", accept: ["5, 1", "(5,1)", "Leo added 1 instead of subtracting. 2 - 1 = 1, so the image is (5, 1)."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A figure is carried onto itself by a rotation of 180 degrees about its center, but by no smaller positive rotation. Which figure could it be?",
    choices: ["A square", "A general parallelogram that is not a rhombus or rectangle", "An equilateral triangle", "A regular pentagon"], answer: "A general parallelogram that is not a rhombus or rectangle",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rotate the point (3, 2) by 90 degrees clockwise about the origin. (b) Triangle E has side lengths 4, 5 and 6. Triangle F has side lengths 4, 5 and 7. Are E and F congruent? Answer Yes or No.",
    answer: "(a) (2, -3) (b) No", accept: ["(2,-3); No", "2, -3 and No"],
    hints: ["", "", ""],
  },
];

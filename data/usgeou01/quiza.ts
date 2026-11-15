// Quiz A - first attempt form
// CCSS HSG-CO.A.1, HSG-CO.A.2, HSG-CO.A.3, HSG-CO.A.4, HSG-CO.A.5, HSG-CO.B.6
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USGEOU01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Translate the point (4, -1) using the rule (x, y) -> (x - 2, y + 3). What is the image?",
    answer: "(2, 2)", accept: ["2, 2", "(2,2)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the image of the point (-3, 5) after a reflection over the y-axis?",
    choices: ["(-3, -5)", "(3, 5)", "(5, -3)", "(-5, 3)"], answer: "(3, 5)",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rotate the point (4, 0) by 180 degrees about the origin. What is the image?",
    answer: "(-4, 0)", accept: ["-4, 0", "(-4,0)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which statement uses the precise definition of parallel lines?",
    choices: ["Parallel lines are lines that look like train tracks", "Parallel lines are two lines in the same plane that never meet", "Parallel lines are lines that are far apart", "Parallel lines are any two lines that do not touch in a drawing"], answer: "Parallel lines are two lines in the same plane that never meet",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many lines of symmetry does a square have?",
    answer: "4", accept: ["4 lines", "four"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Triangle A has side lengths 6, 7 and 9. Triangle B has side lengths 7, 9 and 6. Are the triangles congruent, and why?",
    choices: ["No, because the lengths are listed in a different order", "Yes, because all three pairs of corresponding sides can be matched, so a rigid-motion sequence carries one onto the other", "No, because a rigid motion cannot change the order of the vertices", "Yes, but only if a single translation carries one onto the other"], answer: "Yes, because all three pairs of corresponding sides can be matched, so a rigid-motion sequence carries one onto the other",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Start with the point (3, 3). Reflect it over the x-axis, then translate the result using (x, y) -> (x + 2, y + 2). What is the final point?",
    answer: "(5, -1)", accept: ["5, -1", "(5,-1)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"Reflecting the point (1, 6) over the x-axis gives (-1, 6).\" Find Mia's mistake: what is the correct image?",
    answer: "(1, -6)", accept: ["1, -6", "(1,-6)", "Mia negated x instead of y. Reflection over the x-axis uses (x, y) -> (x, -y), so (1, 6) -> (1, -6)."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which of these is NOT a rigid motion?",
    choices: ["A rotation of 40 degrees about a point", "A reflection over a line", "A dilation with scale factor 3", "A translation using (x, y) -> (x + 1, y - 4)"], answer: "A dilation with scale factor 3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rotate the point (1, 5) by 90 degrees counterclockwise about the origin. (b) A general parallelogram that is not a rhombus or rectangle is reflected over its two diagonals and over the lines through its center parallel to its sides. How many of those four reflections carry it onto itself?",
    answer: "(a) (-5, 1) (b) 0", accept: ["(-5,1); 0", "-5, 1 and 0"],
    hints: ["", "", ""],
  },
];

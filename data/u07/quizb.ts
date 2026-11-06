// Quiz B - retake form
// Transcribed from curriculum/content/U07-QUIZ-A-and-B.md (outcomes AB-MAT6-G1 + CG1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "The capital letter M is folded along a vertical line through its middle, and the two halves match exactly. Does M have reflection symmetry? Answer Yes or No.",
    answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the order of rotation symmetry of an equilateral triangle?",
    choices: ["1", "2", "3", "6"], answer: "3",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question:
      "Regular hexagons tessellate. The interior angle of a regular hexagon is 120°. How many hexagons meet at each point of the tessellation?",
    answer: "3", accept: ["3 hexagons"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of shapes is congruent?",
    choices: [
      "A square of side 3 and a square of side 4",
      "A 6 by 1 rectangle and a 3 by 2 rectangle",
      "A right triangle with legs 5 and 2, and a right triangle with legs 2 and 5",
      "A circle of radius 2 and a circle of radius 3",
    ],
    answer: "A right triangle with legs 5 and 2, and a right triangle with legs 2 and 5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A point is plotted 3 across and 9 up from the origin. Write its ordered pair.",
    answer: "(3, 9)", accept: ["(3,9)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question:
      "A polygon is plotted with vertices, in order, (1, 2), (4, 1), (6, 3), (5, 6) and (2, 5). How many sides does it have?",
    answer: "5", accept: ["5 sides"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Translate the point (8, 4) by (x - 3, y + 1). Write the image.",
    answer: "(5, 5)", accept: ["(5,5)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - symmetry identification",
    question:
      "How many lines of symmetry does a regular hexagon have, and through what angle does its smallest rotation map it onto itself?",
    answer: "6 lines of symmetry; smallest turn 60°",
    accept: ["6; 60°", "6 lines, 60°", "6 lines of symmetry and a smallest turn of 60°"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - transformation coordinates",
    question:
      "A rectangle has vertices (1, 1), (3, 1), (3, 4) and (1, 4). It is translated by (x + 3, y + 2). List all four image vertices.",
    answer: "(4, 3); (6, 3); (6, 6); (4, 6)",
    accept: [
      "(4, 3), (6, 3), (6, 6), (4, 6)",
      "(4,3); (6,3); (6,6); (4,6)",
      "(4,3), (6,3), (6,6), (4,6)",
    ],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    question: "The point (1, 4) is rotated 180° about the vertex O (1, 1). Its image is:",
    choices: ["(1, -2)", "(-2, 1)", "(1, 7)", "(4, 1)"], answer: "(1, -2)",
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// Transcribed from curriculum/content/U07-QUIZ-A-and-B.md (outcomes AB-MAT6-G1 + CG1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "A kite drawn on a dot grid has vertices (3, 5), (5, 7), (7, 5) and (5, 1). The vertical line x = 5 runs from the top vertex to the bottom vertex. Does the kite have reflection symmetry across the line x = 5? Answer Yes or No.",
    answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the smallest turn that maps a regular octagon onto itself?",
    choices: ["90°", "45°", "60°", "30°"], answer: "45°",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question:
      "In a tile pattern, 2 square tiles and 3 equilateral triangle tiles meet at one point. Squares have interior angle 90° and equilateral triangles 60°. What is the total of the angles around that point, and does the pattern close with no gap?",
    answer: "360°, and Yes - the pattern closes exactly",
    accept: ["360°", "360°, Yes", "360 degrees, yes"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of shapes is congruent?",
    choices: [
      "A 4 by 4 square and a 5 by 5 square",
      "A 2 by 7 rectangle and a 7 by 2 rectangle",
      "A 3 by 4 rectangle and a 3 by 5 rectangle",
      "A right triangle with legs 3 and 4, and a right triangle with legs 3 and 5",
    ],
    answer: "A 2 by 7 rectangle and a 7 by 2 rectangle",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A point is plotted 6 across and 2 up from the origin. Write its ordered pair.",
    answer: "(6, 2)", accept: ["(6,2)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question:
      "A polygon is plotted with vertices, in order, (2, 2), (5, 1), (8, 2), (8, 5), (5, 6) and (2, 5). How many sides does it have?",
    answer: "6", accept: ["6 sides"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Translate the point (3, 5) by (x + 4, y - 2). Write the image.",
    answer: "(7, 3)", accept: ["(7,3)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - symmetry identification",
    question:
      "The eight-pointed star at the centre of a star blanket design: how many lines of symmetry does it have, and what is the smallest turn that maps it onto itself?",
    answer: "8 lines of symmetry; smallest turn 45°",
    accept: ["8; 45°", "8 lines, 45°", "8 lines of symmetry and a smallest turn of 45°"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - transformation coordinates",
    question:
      "A triangle has vertices (1, 1), (4, 1) and (1, 3). It is translated by (x + 3, y + 2). List all three image vertices.",
    answer: "(4, 3); (7, 3); (4, 5)",
    accept: ["(4, 3), (7, 3), (4, 5)", "(4,3); (7,3); (4,5)", "(4,3), (7,3), (4,5)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc",
    question: "The point (5, 2) is reflected over the y-axis. Its image is:",
    choices: ["(5, -2)", "(-5, 2)", "(2, 5)", "(-5, -2)"], answer: "(-5, 2)",
    hints: ["", "", ""],
  },
];

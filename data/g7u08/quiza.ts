// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U08-QUIZ-A-and-B.md (outcomes AB-G7-SS3 + SS4 + SS5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The perpendicular bisector of a segment crosses the segment:",
    choices: ["At one of its endpoints", "At its midpoint, at 90°", "At any point along it", "At 45°"],
    answer: "At its midpoint, at 90°",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "An angle of 96° is bisected by construction. How large is each resulting angle?",
    answer: "48°", accept: ["48"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "In which quadrant is the point (-5, -6)?",
    answer: "Quadrant III", accept: ["III", "Quadrant 3"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Translate the point (-1, 4) by (x + 3, y - 6). Write the image.",
    answer: "(2, -2)", accept: ["(2,-2)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc", gate: true, gateLabel: "Gate - construction knowledge",
    question: "Point R lies on the perpendicular bisector of segment PQ. The distance from R to P is 9 cm. The distance from R to Q is:",
    choices: ["9 cm", "4.5 cm", "18 cm", "It cannot be known"],
    answer: "9 cm",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question:
      "A triangle has vertices (-2, 1), (-5, 1), (-2, 4). Reflect it over the y-axis. List the three image vertices in the same order.",
    answer: "(2, 1); (5, 1); (2, 4)",
    accept: ["(2, 1), (5, 1), (2, 4)", "(2,1); (5,1); (2,4)", "(2,1), (5,1), (2,4)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Rotate the point (3, -1) by 90° clockwise about the origin. Write the image.",
    answer: "(-1, -3)", accept: ["(-1,-3)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question:
      "Jae reflects the point (-3, 2) over the y-axis and writes the image as (3, -2). Find Jae's mistake and write the correct image.",
    answer:
      "Jae negated BOTH coordinates. Over the y-axis only the x-coordinate negates: correct image (3, 2). (Negating both is a 180° rotation about the origin, not a reflection.)",
    accept: ["(3, 2)", "(3,2)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - transformation coordinates",
    question:
      "A triangle has vertices (1, 2), (4, 2), (1, 5). Rotate it 180° about the origin. List the three image vertices in the same order.",
    answer: "(-1, -2); (-4, -2); (-1, -5)",
    accept: ["(-1, -2), (-4, -2), (-1, -5)", "(-1,-2); (-4,-2); (-1,-5)", "(-1,-2), (-4,-2), (-1,-5)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Two points move under one transformation: (4, -2) -> (-4, -2) and (1, 3) -> (-1, 3). Describe the transformation fully.",
    answer: "A reflection over the y-axis",
    accept: ["Reflection over the y-axis", "Reflection in the y-axis"],
    hints: ["", "", ""],
  },
];

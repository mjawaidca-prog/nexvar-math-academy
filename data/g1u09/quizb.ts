// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U09-2d-shapes.md (outcome AB-G1-1G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A road sign has 3 sides and 3 corners. Name the shape of the sign.",
    answer: "A triangle", accept: ["triangle"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which shape is round and has no corners?",
    choices: ["Circle", "Rectangle", "Square"], answer: "Circle",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Two triangles are on a table. How many sides do the two triangles have in all?",
    answer: "6 sides", accept: ["6", "six sides", "six"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Shapes: a rectangle, a circle, and a square. The rule is: sort by number of sides. Which shape does NOT belong with the other two?",
    answer: "The circle", accept: ["circle"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "You join 2 squares side by side, edge to edge, to make one long shape. What shape do you make?",
    answer: "A rectangle", accept: ["rectangle"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa says: \"A circle has one side — the round edge that goes all the way around.\" What is Rosa's mistake?",
    choices: ["A circle has 0 straight sides — its edge is curved, not a side", "Rosa is right — a circle has 1 side", "A circle has 2 sides"], answer: "A circle has 0 straight sides — its edge is curved, not a side",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A truck picture: the body is a long rectangle, and the wheels are 2 round shapes with no corners. Name the shapes hiding in the truck, and say how many circles there are.",
    answer: "A rectangle and 2 circles", accept: ["1 rectangle and 2 circles", "rectangle and 2 circles", "a rectangle and two circles", "rectangle and two circles"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two shapes: the first has 4 sides, all the same length, and 4 corners. The second has 4 sides, with 2 long sides and 2 short sides. Name both shapes.",
    answer: "The first shape is a square. The second shape is a rectangle.",
    accept: ["Square and rectangle", "square; rectangle", "rectangle and square", "a square and a rectangle"],
    hints: ["", "", ""],
  },
];

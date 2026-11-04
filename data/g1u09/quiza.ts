// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U09-2d-shapes.md (outcome AB-G1-1G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A tile has 4 sides, all the same length, and 4 corners. Name the shape of the tile.",
    answer: "A square", accept: ["square"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which shape has 3 sides?",
    choices: ["Square", "Circle", "Triangle"], answer: "Triangle",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A rectangle and a square are on a table. How many corners do they have in all?",
    answer: "8 corners", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Shapes: a square, a circle, and a triangle. The rule is: has corners. Which shapes go in the has-corners group?",
    answer: "The square and the triangle", accept: ["square and triangle"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A long shape is made of squares joined in a row. The row has 3 squares. You take the row apart. How many squares do you get?",
    answer: "3 squares", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"A circle has one side, because its edge goes all the way around.\" What is Ana's mistake?",
    answer: "A circle has no straight sides at all. Its edge is one curved line, not a side. Sides are straight. A circle has 0 straight sides and 0 corners.",
    accept: ["A circle has no straight sides - its edge is curved, so it has 0 sides and 0 corners"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A snowman picture is made of round shapes with no corners: a big one, a middle one, and a small one. What shape is hiding in the snowman, and how many are there?",
    answer: "Circles - 3 of them", accept: ["3 circles", "circles, 3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "One shape has 3 sides and 3 corners. Another shape has 4 sides and 4 corners, with 2 long sides and 2 short sides. Name both shapes.",
    answer: "The first shape is a triangle. The second shape is a rectangle.",
    accept: ["Triangle and rectangle", "triangle; rectangle"],
    hints: ["", "", ""],
  },
];

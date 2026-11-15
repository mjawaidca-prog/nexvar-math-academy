// Quiz A - first attempt form (BC Grade 3, construction of 3D objects)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many faces does a cube have?",
    answer: "6 faces", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many vertices (corners) does a cube have?",
    answer: "8 vertices", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a net of a cube?",
    choices: ["6 squares joined edge to edge", "5 squares and 1 circle", "6 triangles joined edge to edge", "A single big square"], answer: "6 squares joined edge to edge",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cube skeleton uses one toothpick per edge. How many toothpicks are needed?",
    answer: "12 toothpicks", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many faces does a rectangular prism (a box shape) have?",
    answer: "6 faces", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "How many vertices does a square-based pyramid have? (Count the 4 base corners and the top point.)",
    answer: "5 vertices", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which shape can NOT be a face of a triangular prism?",
    choices: ["Triangle", "Rectangle", "Circle", "Square"], answer: "Circle",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay says a triangular prism has 6 faces because a box has 6 faces. Find Jay's mistake and give the correct number of faces of a triangular prism.",
    answer: "5 faces", accept: ["5", "A triangular prism has 2 triangle faces + 3 rectangle faces = 5 faces"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "How many edges does a square-based pyramid have?",
    answer: "8 edges", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many edges does a rectangular prism have? (b) How many faces does a square-based pyramid have?",
    answer: "(a) 12 (b) 5", accept: ["12; 5", "(a) 12 edges (b) 5 faces"],
    hints: ["", "", ""],
  },
];

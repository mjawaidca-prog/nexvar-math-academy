// Quiz B - parallel retake form (BC Grade 3, construction of 3D objects)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG3U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many edges does a cube have?",
    answer: "12 edges", accept: ["12"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many vertices (corners) does a triangular prism have?",
    answer: "6 vertices", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is a net?",
    choices: ["A flat pattern that folds into a 3D object", "A frame made of sticks and balls", "The corner of a 3D object", "A curved surface"], answer: "A flat pattern that folds into a 3D object",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cube net is built from squares. How many squares are in the net?",
    answer: "6 squares", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many faces does a square-based pyramid have? (Count the base and the triangles.)",
    answer: "5 faces", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "How many edges does a triangular prism have?",
    answer: "9 edges", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which pattern can NOT be a net of a cube?",
    choices: ["A cross of 6 squares", "A cross of 5 squares", "A row of 4 squares with one square above and one below", "A staircase of three steps, each step 2 squares wide"], answer: "A cross of 5 squares",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim says a cube skeleton needs 6 toothpicks — one for each face. Find Kim's mistake and give the correct number of toothpicks.",
    answer: "12 toothpicks", accept: ["12", "Toothpicks are edges, not faces. A cube has 12 edges."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "How many vertices does a rectangular prism have?",
    answer: "8 vertices", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many faces does a cube have? (b) How many edges does a triangular prism have?",
    answer: "(a) 6 (b) 9", accept: ["6; 9", "(a) 6 faces (b) 9 edges"],
    hints: ["", "", ""],
  },
];

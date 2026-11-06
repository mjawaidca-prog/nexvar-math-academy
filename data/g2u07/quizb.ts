// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U07-shapes-attributes.md (outcome AB-MAT2-2G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many sides does a pentagon have?",
    answer: "5 sides", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A cylinder has 2 flat faces and 1 curved surface. How many surfaces does it have in all?",
    answer: "3 surfaces", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "All the faces of a cube are:",
    choices: ["circles", "triangles", "squares"], answer: "squares",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Groups are \"red shapes with 3 sides\" and \"red shapes with 4 sides.\" A red triangle goes in which group?",
    answer: "\"Red shapes with 3 sides\"", accept: ["Red shapes with 3 sides"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Instruction: \"Put a cylinder beside a cube.\" Sam puts a cylinder on top of a cube. Did Sam follow the instruction?",
    answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "An arrow points right. It flips over. Which way does it point now?",
    answer: "Left", accept: ["left"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which rule sorts by 2 attributes?",
    choices: ["All big shapes", "All shapes with 6 sides", "All little hexagons"], answer: "All little hexagons",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eve says: \"A pentagon has 6 vertices: 5 corners and 1 in the middle.\" Is Eve right?",
    choices: ["No — a vertex is a corner, and a pentagon has exactly 5 corners", "Yes — the middle counts as a vertex", "No — a pentagon has 4 vertices"], answer: "No — a vertex is a corner, and a pentagon has exactly 5 corners",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Lee stamps the flat face of a cone with paint. What shape is the stamp print?",
    answer: "A circle", accept: ["circle", "Circle"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A square is flipped. How many vertices does it have after the flip?",
    answer: "4 vertices", accept: ["4"],
    hints: ["", "", ""],
  },
];

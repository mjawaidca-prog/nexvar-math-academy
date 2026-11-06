// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U07-shapes-attributes.md (outcome AB-MAT2-2G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many vertices does a rectangle have?",
    answer: "4 vertices", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many faces does a box (rectangular prism) have?",
    answer: "6 faces", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which solid has a curved surface and 2 circle faces?",
    choices: ["cube", "cylinder", "square pyramid"], answer: "cylinder",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Groups are \"big shapes with 4 sides\" and \"small shapes with 4 sides.\" A big square goes in which group?",
    answer: "\"Big shapes with 4 sides\"", accept: ["Big shapes with 4 sides"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Instruction: \"Draw a circle. Put a small triangle inside the circle.\" Ana draws a circle with a small square inside. Did Ana follow the instruction?",
    answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A hexagon slides across the page. How many vertices does it have now?",
    answer: "6 vertices", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which rule sorts by 2 attributes?",
    choices: ["All blue shapes", "All small squares", "All shapes with 4 sides"], answer: "All small squares",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says: \"A square has 5 vertices: 4 corners and 1 in the middle.\" Is Max right?",
    choices: ["No — a vertex is a corner, and a square has exactly 4 corners", "Yes — the middle counts as a vertex", "No — a square has 3 vertices"], answer: "No — a vertex is a corner, and a square has exactly 4 corners",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A toy pyramid has 1 square face and 4 triangle faces. A face falls off: the square one. How many faces are left on the toy?",
    answer: "4 faces", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A hexagon is turned on the page. How many sides does it have after the turn?",
    answer: "6 sides", accept: ["6"],
    hints: ["", "", ""],
  },
];

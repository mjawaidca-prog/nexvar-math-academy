// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U10-3d-objects-symmetry.md (outcome AB-G1-1G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An object is long like a cereal box. All its faces are flat, and its faces are rectangles. Name the object.",
    answer: "A prism", accept: ["prism", "a prism (a box)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which object has a point?",
    choices: ["Sphere", "Cube", "Cone"], answer: "Cone",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "How many flat faces does a cone have?",
    answer: "1 flat face", accept: ["1"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Objects: a pyramid, a cylinder, a cube, and a sphere. The rule is: has a curved part. Name the objects in the curved-part group.",
    answer: "The cylinder and the sphere", accept: ["cylinder and sphere"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A triangle has two sides that are the same length. It is folded so the two same sides touch. Do the halves match?",
    answer: "Yes", accept: ["Yes - the two parts cover each other exactly"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"A cylinder is a prism, because it is tall.\" What is Tom's mistake?",
    answer: "A prism's faces are all flat. A cylinder has a curved side, so a cylinder is not a prism - being tall is not the test.",
    accept: ["A cylinder has a curved side, but a prism's faces are all flat, so a cylinder is not a prism"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The group rule is: can roll. Objects: a sphere, a cylinder, and a cube. Which object does not belong?",
    answer: "The cube", accept: ["cube"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A mystery object: it has a point at the top. Its bottom is a square, and its side faces are triangles. Name it. Does it have any curved part?",
    answer: "It is a pyramid. No, it has no curved part - all its faces are flat.",
    accept: ["Pyramid; no curved part - all its faces are flat"],
    hints: ["", "", ""],
  },
];

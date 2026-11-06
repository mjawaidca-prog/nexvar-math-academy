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
    question: "How many flat faces does a cylinder have?",
    answer: "2 flat faces", accept: ["2", "two flat faces", "two"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Objects: a pyramid, a cylinder, a cube, and a sphere. The rule is: has a curved part. Name the objects in the curved-part group.",
    answer: "The cylinder and the sphere", accept: ["cylinder and sphere", "sphere and cylinder", "the sphere and the cylinder"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A triangle has two sides that are the same length. It is folded so the two same sides touch. Do the halves match?",
    answer: "Yes", accept: ["Yes - the two parts cover each other exactly"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"A sphere must have a flat face on the bottom — that is how it sits on the shelf.\" What is Ben's mistake?",
    choices: ["A sphere has no flat faces — it is round all over", "Ben is right — sitting still makes a flat face", "A sphere has 1 flat face"], answer: "A sphere has no flat faces — it is round all over",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question:
      "Tom says: \"A cylinder is a prism, because it is tall.\" What is Tom's mistake?",
    choices: ["A prism's faces are all flat — a cylinder has a curved side, so it is not a prism", "Tom is right — tall objects are prisms", "A cylinder is a prism because it can roll"], answer: "A prism's faces are all flat — a cylinder has a curved side, so it is not a prism",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A mystery object: it has a point at the top. Its bottom is a square. Its side faces are triangles. What is the object?",
    choices: ["Pyramid", "Cone", "Prism"], answer: "Pyramid",
    hints: ["", "", ""],
  },
];

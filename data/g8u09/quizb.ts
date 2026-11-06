// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U09-surface-area.md (outcome AB-G8-8M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right rectangular prism measures 6 cm by 3 cm by 2 cm. Find its surface area.",
    answer: "72 cm2", accept: ["72 cm²", "72"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base side 10 cm and slant height 8 cm. Find its surface area.",
    answer: "260 cm2", accept: ["260 cm²", "260"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A closed right cylinder has radius 2 cm and height 9 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "138.16 cm2", accept: ["138.16 cm²", "138.16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A net consists of 1 square and 4 triangles. The net folds into:",
    choices: ["a triangular prism", "a cube", "a square pyramid", "a rectangular prism"], answer: "a square pyramid",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these shapes IS a polyhedron?",
    choices: ["Sphere", "Cylinder", "Cone", "Triangular prism"], answer: "Triangular prism",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A cube has edge length 9 cm. Find its surface area.",
    answer: "486 cm2", accept: ["486 cm²", "486"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A storage crate measures 10 cm by 5 cm by 4 cm. Fabric covers all six faces. How much fabric is used?",
    answer: "220 cm2", accept: ["220 cm²", "220"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar's problem: \"Find the surface area of a rectangular prism 5 cm by 2 cm by 6 cm.\" Omar writes: SA = (5 x 2) + (5 x 6) + (2 x 6) = 10 + 30 + 12 = 52 cm2. Find Omar's mistake and write the correct surface area.",
    answer: "104 cm2", accept: ["104 cm²", "Omar counted one of each face - 3 faces instead of 6. Each face has an identical opposite face: SA = 2 x 10 + 2 x 30 + 2 x 12 = 104 cm2."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A right triangular prism: the triangular bases have base 8 cm, height 3 cm, and side lengths 5 cm, 5 cm, 8 cm. The prism's length is 6 cm. Find the total surface area.",
    answer: "132 cm2", accept: ["132 cm²", "132"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has diameter 6 cm and height 6 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "169.56 cm2", accept: ["169.56 cm²", "169.56"],
    hints: ["", "", ""],
  },
];

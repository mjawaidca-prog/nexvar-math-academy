// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U09-surface-area.md (outcome AB-G8-8M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right rectangular prism measures 5 cm by 2 cm by 4 cm. Find its surface area.",
    answer: "76 cm2", accept: ["76 cm²", "76"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A right square pyramid has base side 6 cm and slant height 7 cm. Find its surface area.",
    answer: "120 cm2", accept: ["120 cm²", "120"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A closed right cylinder has radius 4 cm and height 5 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "226.08 cm2", accept: ["226.08 cm²", "226.08"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A net consists of 2 triangles and 3 rectangles. The net folds into:",
    choices: ["a square pyramid", "a triangular prism", "a rectangular prism", "a cylinder"], answer: "a triangular prism",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which of these shapes is NOT a polyhedron?",
    choices: ["Triangular prism", "Cube", "Cone", "Square pyramid"], answer: "Cone",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A cube has edge length 7 cm. Find its surface area.",
    answer: "294 cm2", accept: ["294 cm²", "294"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A shoebox measures 12 cm by 8 cm by 5 cm. Fabric covers all six faces. How much fabric is used?",
    answer: "392 cm2", accept: ["392 cm²", "392"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev's problem: \"Find the surface area of a rectangular prism 3 cm by 4 cm by 6 cm.\" Dev writes: SA = (3 x 4) + (3 x 6) + (4 x 6) = 12 + 18 + 24 = 54 cm2. Find Dev's mistake and write the correct surface area.",
    answer: "108 cm2", accept: ["108 cm²", "Dev counted one of each face - 3 faces instead of 6. Each face has an identical opposite face: SA = 2 x 12 + 2 x 18 + 2 x 24 = 108 cm2."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A right triangular prism: the triangular bases have base 24 cm, height 5 cm, and side lengths 13 cm, 13 cm, 24 cm. The prism's length is 8 cm. Find the total surface area.",
    answer: "520 cm2", accept: ["520 cm²", "520"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A closed right cylinder has diameter 8 cm and height 9 cm. Find its total surface area. (Use π = 3.14.)",
    answer: "326.56 cm2", accept: ["326.56 cm²", "326.56"],
    hints: ["", "", ""],
  },
];

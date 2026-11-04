// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U09-surface-area.md (outcome AB-G8-8M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right rectangular prism measures 7 cm by 3 cm by 2 cm. Find its surface area.",
    answer: "82 cm2", accept: ["82 cm²", "82"],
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
      "Mia's problem: \"Find the surface area of a square pyramid with base side 8 cm and slant height 5 cm.\" Mia writes: SA = 64 + 4 x (8 x 5) = 64 + 160 = 224 cm2. Find Mia's mistake and write the correct surface area.",
    answer: "144 cm2", accept: ["144 cm²", "Mia computed each lateral face as 8 x 5 = 40, forgetting that the faces are TRIANGLES - each needs the 1/2: 1/2 x 8 x 5 = 20. Correct: SA = 64 + 4 x 20 = 144 cm2."],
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
    question: "A lidless box measures 6 cm by 3 cm at the base and is 4 cm tall. Cardboard is needed for the base and the four walls only. How much cardboard is needed?",
    answer: "90 cm2", accept: ["90 cm²", "90"],
    hints: ["", "", ""],
  },
];

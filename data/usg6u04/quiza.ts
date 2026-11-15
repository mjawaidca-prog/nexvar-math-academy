// Quiz A - first attempt form
// US G6 6.G.A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many faces does a triangular prism have in all?",
    answer: "5", accept: ["5 faces"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many triangular faces does a square pyramid have?",
    answer: "4", accept: ["4 triangles"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A net of 6 equal squares folds up with no overlaps. Which solid does it form?",
    choices: ["A square pyramid", "A triangular prism", "A cube", "A rectangular prism"], answer: "A cube",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the surface area of a cube with side 3 inches, in square inches.",
    answer: "54", accept: ["54 square inches", "54 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the surface area of a rectangular prism 5 by 4 by 3 inches, in square inches.",
    answer: "94", accept: ["94 square inches", "94 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A triangular prism has right-triangle bases with legs 3 cm and 4 cm and hypotenuse 5 cm. The prism is 6 cm long. Find its surface area in square centimeters.",
    answer: "84", accept: ["84 square centimeters", "84 cm^2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A square pyramid has a base with side 5 inches. Each triangular face has base 5 inches and slant height 4 inches. Find the surface area in square inches.",
    answer: "65", accept: ["65 square inches", "65 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah finds the surface area of a cube with side 2 inches by counting only 5 faces: 5 x 4 = 20 square inches. Find Noah's mistake: what is the correct surface area?",
    answer: "24", accept: ["24 square inches"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A net contains 2 triangles and 3 rectangles and folds with no overlaps. Which solid does it form?",
    answer: "Triangular prism", accept: ["a triangular prism"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangular prism is 4 by 3 by 2 inches. (a) What is the area of its front face (4 by 3)? (b) What is its total surface area? Give both answers in square inches.",
    answer: "(a) 12 (b) 52", accept: ["12; 52", "(a) 12. (b) 52"],
    hints: ["", "", ""],
  },
];

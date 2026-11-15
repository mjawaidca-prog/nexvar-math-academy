// Quiz B - parallel retake form
// US G6 6.G.A.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG6U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many faces does a rectangular prism have?",
    answer: "6", accept: ["6 faces"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many faces does a square pyramid have in all?",
    answer: "5", accept: ["5 faces"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A net has 1 square with a triangle attached to each of its 4 sides. Which solid does it form?",
    choices: ["A triangular prism", "A square pyramid", "A cube", "A rectangular prism"], answer: "A square pyramid",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Find the surface area of a cube with side 6 inches, in square inches.",
    answer: "216", accept: ["216 square inches", "216 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Find the surface area of a rectangular prism 7 by 2 by 4 inches, in square inches.",
    answer: "100", accept: ["100 square inches", "100 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A triangular prism has right-triangle bases with legs 5 cm and 12 cm and hypotenuse 13 cm. The prism is 4 cm long. Find its surface area in square centimeters.",
    answer: "180", accept: ["180 square centimeters", "180 cm^2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A square pyramid has a base with side 8 inches. Each triangular face has base 8 inches and slant height 5 inches. Find the surface area in square inches.",
    answer: "144", accept: ["144 square inches", "144 in^2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim finds the surface area of a square pyramid (base side 6 inches, each triangular face base 6 inches and slant height 5 inches) by adding only the 4 triangles: 60 square inches. Find Kim's mistake: what is the correct surface area?",
    answer: "96", accept: ["96 square inches"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A net contains 6 rectangles in 3 matching pairs and folds with no overlaps. Which solid does it form?",
    answer: "Rectangular prism", accept: ["a rectangular prism"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A square pyramid has a base with side 3 inches. Each triangular face has base 3 inches and slant height 2 inches. (a) What is the area of the base? (b) What is the total surface area? Give both answers in square inches.",
    answer: "(a) 9 (b) 21", accept: ["9; 21", "(a) 9. (b) 21"],
    hints: ["", "", ""],
  },
];

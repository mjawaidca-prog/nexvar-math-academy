// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U06-composite-solids.md (outcomes AB-G9-9M2.1/9M2.2)
// Gates: Q8 (composite surface area with a cylinder) and Q10 (error analysis).
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Formulas are given on the quiz, as the outcome specifies; pi = 3.14 throughout.

import type { PracticeItem } from "../u04";

export const G9U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A step block: bottom prism 7 cm long x 6 cm deep x 3 cm high; top prism 3 cm long x 6 cm deep x 2 cm high, sitting on top at one end, flush on that end and front-to-back. Find the surface area.",
    answer: "198 cm2", accept: ["198", "198 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two rectangular prisms are joined: one measures 9 cm x 3 cm x 4 cm, the other 2 cm x 3 cm x 5 cm. Find the total volume.",
    answer: "138 cm3", accept: ["138", "138 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The volume of a composite solid is found by:",
    choices: ["adding the surface areas of its parts", "adding or subtracting the volumes of its parts", "adding the volumes, then subtracting twice the join area", "multiplying the volumes of its parts"], answer: "adding or subtracting the volumes of its parts",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A rectangular prism 6 cm x 6 cm x 3 cm has a cylinder of radius 2 cm and height 9 cm standing on top of it. Find the total volume. (Use pi = 3.14.)",
    answer: "221.04 cm3", accept: ["221.04", "221.04 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A flat square slab 10 cm x 10 cm x 4 cm thick carries a square pyramid with base 10 cm x 10 cm and slant height 6.5 cm. Find the surface area.",
    answer: "390 cm2", accept: ["390", "390 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A block 14 cm x 8 cm x 6 cm has a rectangular piece 5 cm x 8 cm x 4 cm removed. Find the volume that remains.",
    answer: "512 cm3", accept: ["512", "512 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two closed boxes each hold 60 cm3. Box A: 5 x 4 x 3. Box B: 10 x 3 x 2. Find each surface area and state which box uses less material.",
    answer: "Box A: 94 cm2; box B: 112 cm2 - box A uses less", accept: ["A: 94 cm2; B: 112 cm2; A uses less", "Box A uses less (94 cm2 vs 112 cm2)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cylinder of radius 3 cm and height 5 cm stands upright in the middle of the top face of a rectangular prism 8 cm x 8 cm x 3 cm. Find the total surface area. (Use pi = 3.14.)",
    answer: "318.2 cm2", accept: ["318.2", "318.2 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A display stand is two stacked cylinders: the lower cylinder has radius 5 cm and height 2 cm; the upper cylinder has radius 3 cm and height 3 cm. Find the total volume. (Use pi = 3.14.)",
    answer: "241.78 cm3", accept: ["241.78", "241.78 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah's problem: \"Find the volume of a triangular prism whose triangular base has base 8 cm and height 5 cm, and whose length is 10 cm.\" Noah writes: V = 8 x 5 x 10 = 400 cm3. Find Noah's mistake and write the correct volume.",
    answer: "200 cm3 - Noah forgot the base is a triangle (area is (1/2) x 8 x 5 = 20 cm2)", accept: ["Noah forgot that the base is a TRIANGLE: its area is (1/2) x 8 x 5 = 20 cm2, not 40. Correct: V = 20 x 10 = 200 cm3", "200 cm3"],
    hints: ["", "", ""],
  },
];

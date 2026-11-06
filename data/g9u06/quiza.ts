// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U06-composite-solids.md (outcomes AB-G9-9M2.1/9M2.2)
// Gates: Q8 (composite surface area with a cylinder) and Q10 (error analysis).
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Formulas are given on the quiz, as the outcome specifies; pi = 3.14 throughout.

import type { PracticeItem } from "../u04";

export const G9U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A step block: bottom prism 9 cm long x 5 cm deep x 4 cm high; top prism 4 cm long x 5 cm deep x 3 cm high, sitting on top at one end, flush on that end and front-to-back. Find the surface area.",
    answer: "256 cm2", accept: ["256", "256 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two rectangular prisms are joined: one measures 7 cm x 4 cm x 3 cm, the other 5 cm x 4 cm x 6 cm. Find the total volume.",
    answer: "204 cm3", accept: ["204", "204 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Two solids are joined face-to-face. Compared with the sum of their separate surface areas, the surface area of the composite is:",
    choices: ["larger, because the solid is bigger", "the same", "smaller, because the joined faces are no longer surface", "smaller by exactly the volume of the join"], answer: "smaller, because the joined faces are no longer surface",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A cube of edge 5 cm has a cylinder of radius 3 cm and height 7 cm standing on top of it. Find the total volume. (Use pi = 3.14.)",
    answer: "322.82 cm3", accept: ["322.82", "322.82 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A tower is a square prism with base 8 cm x 8 cm and height 6 cm, topped by a square pyramid with base 8 cm x 8 cm and slant height 5 cm. Find the surface area.",
    answer: "336 cm2", accept: ["336", "336 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A block 10 cm x 9 cm x 7 cm has a rectangular piece 6 cm x 9 cm x 3 cm removed. Find the volume that remains.",
    answer: "468 cm3", accept: ["468", "468 cm³"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Two closed boxes each hold 96 cm3. Box A: 8 x 6 x 2. Box B: 12 x 4 x 2. Find each surface area and state which box uses less material.",
    answer: "Box A: 152 cm2; box B: 160 cm2 - box A uses less", accept: ["A: 152 cm2; B: 160 cm2; A uses less", "Box A uses less (152 cm2 vs 160 cm2)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cylinder of radius 2 cm and height 4 cm stands upright in the middle of the top face of a cube of edge 7 cm. Find the total surface area. (Use pi = 3.14.)",
    answer: "344.24 cm2", accept: ["344.24", "344.24 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A machine is shipped in two joined boxes. The lower box measures 1.2 m x 0.8 m x 0.5 m; the upper box measures 0.8 m x 0.8 m x 0.4 m. Find the total volume of the two boxes.",
    answer: "0.736 m3", accept: ["0.736", "0.736 m³"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena's problem: \"Two cubes of edge 6 cm are joined face-to-face. Find the surface area of the result.\" Lena writes: \"Each cube has surface area 216 cm2, so the answer is 216 + 216 = 432 cm2.\" Find Lena's mistake and write the correct surface area.",
    answer: "360 cm2 - Lena counted the two joined faces as surface", accept: ["Lena counted the two joined faces as surface. The join (6 x 6 = 36 cm2) is hidden in BOTH cubes, so subtract it twice: 432 - 72 = 360 cm2", "360 cm2"],
    hints: ["", "", ""],
  },
];

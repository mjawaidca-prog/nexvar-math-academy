// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U06-similarity.md (Quiz A; outcome AB-MAT10-3-G3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rectangles 7 cm by 4 cm and 14 cm by 8 cm: are they similar? Give the scale factor (small to large) if yes.",
    answer: "Yes - scale factor 2", accept: ["Yes - 7/14 = 4/8 = 0.5; small to large x2", "Yes, scale factor 2"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Triangle T1 has angles 35°, 55°, 90°. Triangle T2 has angles 35°, 65°, 80°. Are they similar?",
    answer: "No", accept: ["No - angle sets {35, 55, 90} and {35, 65, 80} differ", "No, the angles don't match"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which pair of polygons is similar?",
    choices: ["Rectangles 2 cm x 3 cm and 4 cm x 5 cm", "Rectangles 3 cm x 9 cm and 2 cm x 6 cm", "Triangles with angles 20°, 70°, 90° and 30°, 60°, 90°", "Rectangles 4 cm x 4 cm and 4 cm x 8 cm"], answer: "Rectangles 3 cm x 9 cm and 2 cm x 6 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A photo 8 cm by 12 cm is enlarged so that its height (the 12 cm side) becomes 30 cm. What is the width of the enlargement?",
    answer: "20 cm",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two triangles are similar. A side of 6 cm in the smaller corresponds to 10 cm in the larger. A second side of the smaller is 9 cm. Find the corresponding side in the larger.",
    answer: "15 cm",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A scale model is built at 1 : 200. The model is 3.5 cm tall. The actual height is:",
    choices: ["0.7 m", "7 m", "70 m", "700 m"], answer: "7 m",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A metre stick (1 m) casts a shadow 0.75 m long. At the same moment, a building casts a shadow 18 m long. How tall is the building?",
    answer: "24 m",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes: \"A square and a rectangle are always similar because all their angles are 90°.\" Find the error, and give a measured counterexample.",
    answer: "Angles-only error - a 2 cm x 2 cm square and a 2 cm x 6 cm rectangle are not similar (2/2 = 1 but 2/6 = 1/3)", accept: ["Angles matching is only one of the two conditions - the sides must also be in one ratio. Counterexample: a 2 cm x 2 cm square and a 2 cm x 6 cm rectangle: corresponding ratios 2/2 = 1 and 2/6 = 1/3 disagree, so they are not similar despite eight 90° angles.", "Not always similar - angles matching is only one of the two conditions"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "The interior angles of a convex quadrilateral sum to 360°. Three angles measure 95°, 85° and 110°. Find the fourth angle.",
    answer: "70°", accept: ["70 degrees", "70"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two rectangular plots are similar. The smaller is 5 m by 7.5 m. The larger has a long side of 22.5 m. (a) Find the larger plot's short side. (b) A third plot measures 10 m by 15 m. Is it similar to the smaller plot? Show both ratios.",
    answer: "(a) 15 m (b) Yes - ratios agree (5/10 = 7.5/15 = 0.5)", accept: ["(a) 15 m (SF = 22.5/7.5 = 3; 5 x 3) (b) Yes - 5/10 = 0.5 and 7.5/15 = 0.5; ratios agree"],
    hints: ["", "", ""],
  },
];

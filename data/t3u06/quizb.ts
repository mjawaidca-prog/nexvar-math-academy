// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/T3U06-similarity.md (Quiz B; outcome AB-MAT10-3-G3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangles have side lengths 4 cm, 6 cm, 9 cm and 6 cm, 9 cm, 13.5 cm. Are they similar? Give the scale factor (small to large) if yes.",
    answer: "Yes - scale factor 1.5", accept: ["Yes - 4/6 = 6/9 = 9/13.5 = 2/3; small to large x1.5", "Yes, scale factor 1.5"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Triangle T1 has angles 48°, 72°, 60°. Triangle T2 has angles 48°, 60°, 72°. Are they similar?",
    answer: "Yes", accept: ["Yes - the angle sets are identical {48, 72, 60}", "Yes, the angle sets match"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which pair of polygons is similar?",
    choices: ["Rectangles 5 cm x 7 cm and 10 cm x 13 cm", "Rectangles 6 cm x 8 cm and 9 cm x 12 cm", "Triangles with angles 25°, 75°, 80° and 25°, 65°, 90°", "Rectangles 3 cm x 6 cm and 5 cm x 9 cm"], answer: "Rectangles 6 cm x 8 cm and 9 cm x 12 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A blueprint uses the scale 1 cm represents 3 m. A room is drawn 5.2 cm long. What is the room's actual length?",
    answer: "15.6 m",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two polygons are similar. A side of 8 cm in the smaller corresponds to 20 cm in the larger. A second side of the smaller is 6 cm. Find the corresponding side in the larger.",
    answer: "15 cm",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A model house is built at scale 1 : 25. The model is 12 cm tall. The actual house is:",
    choices: ["0.3 m", "3 m", "30 m", "2.5 m"], answer: "3 m",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A person 1.8 m tall casts a shadow 1.5 m long. At the same moment, a tower casts a shadow 30 m long. How tall is the tower?",
    answer: "36 m",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes: \"A 4 cm x 4 cm square and a 4 cm x 8 cm rectangle are always similar because all their angles are 90°.\" Find the error, and give the correct verdict with ratios.",
    answer: "Angles-only error - the square and rectangle are not similar (4/4 = 1 but 4/8 = 1/2)", accept: ["Angles matching is only one of the two conditions - the sides must also share one ratio. Here 4/4 = 1 but 4/8 = 1/2 - the ratios disagree, so they are NOT similar despite eight 90° angles.", "Angles-only error; 4x4 square vs 4x8 rectangle are not similar"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Find the measure of one interior angle of a regular decagon (10 sides).",
    answer: "144°", accept: ["144 degrees", "144"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two rectangular gardens are similar. The smaller is 6 m by 10 m. The larger garden's short side is 15 m. (a) Find the larger garden's long side. (b) A third garden measures 9 m by 16 m. Is it similar to the smaller garden? Show both ratios.",
    answer: "(a) 25 m (b) No - ratios disagree (6/9 ≈ 0.667 but 10/16 = 0.625)", accept: ["(a) 25 m (SF = 15/6 = 2.5; 10 x 2.5) (b) No - 6/9 = 2/3 (about 0.667) but 10/16 = 0.625; the ratios disagree"],
    hints: ["", "", ""],
  },
];

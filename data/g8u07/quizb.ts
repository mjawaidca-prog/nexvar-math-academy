// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U07-similarity.md (outcomes AB-G8-8G1.1/8G1.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "An original length of 25 cm has an image of 10 cm. The scale factor is:",
    choices: ["2.5", "0.4", "0.25", "35"], answer: "0.4",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A length of 26 cm is scaled by k = 1/2. What is the image length?",
    answer: "13 cm",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rectangles measure 9 cm x 6 cm and 15 cm x 10 cm. Are they similar? Justify with ratios, and if they are, give the scale factor (second / first).",
    answer: "Yes - similar, k = 5/3", accept: ["Yes. Longer:shorter ratios: 9 / 6 = 1.5 and 15 / 10 = 1.5 - equal, so similar. Scale factor (second / first) = 15 / 9 = 5/3 (check: 10 / 6 = 5/3)."],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "An original figure has area 9 cm2. It is enlarged with linear scale factor 5. Find the image area.",
    answer: "225 cm2", accept: ["225 cm²", "9 x 5^2 = 9 x 25 = 225 cm2"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The linear scale factor is 9. The area scale factor is:",
    choices: ["9", "18", "81", "36"], answer: "81",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Dilate the point (4, -7) about the origin with k = 3. Write the image.",
    answer: "(12, -21)",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Triangle (0, 1), (2, 3), (5, 1) is dilated about the origin with k = 2. List the three image vertices in the same order.",
    answer: "(0, 2), (4, 6), (10, 2)",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For an original of 16 cm and an image of 12 cm, Ben computes k = 16 / 12 = 4/3 and calls the change an enlargement. Find Ben's mistake, give the correct scale factor, and name the change correctly.",
    answer: "k = 3/4 - a reduction", accept: ["Ben divided original / image. The definition is k = image / original = 12 / 16 = 3/4 = 0.75 < 1, so the change is a REDUCTION, not an enlargement.", "k = 0.75, a reduction"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A blueprint has scale factor 1/25 (blueprint / real). A door is 3.2 cm wide on the blueprint. How wide is the real door?",
    answer: "80 cm", accept: ["0.8 m", "3.2 x 25 = 80 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two similar rectangles have areas 30 cm2 (small) and 270 cm2 (large). A length of the small rectangle is 6 cm. Find the corresponding length of the large rectangle.",
    answer: "18 cm", accept: ["Area scale factor = 270 / 30 = 9; linear scale factor = sqrt(9) = 3; length = 6 x 3 = 18 cm"],
    hints: ["", "", ""],
  },
];

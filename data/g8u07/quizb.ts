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
    answer: "13 cm", accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rectangles measure 9 cm x 6 cm and 15 cm x 10 cm. Are they similar? If they are, give the scale factor (second / first).",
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
    answer: "(12, -21)", accept: ["(12,-21)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Triangle (0, 1), (2, 3), (5, 1) is dilated about the origin with k = 2. List the three image vertices in the same order.",
    answer: "(0, 2), (4, 6), (10, 2)", accept: ["(0,2), (4,6), (10,2)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya dilates the point (4, 2) about the origin with k = 3 by writing (4 + 3, 2 + 3) = (7, 5). Find Priya's mistake and give the correct image.",
    answer: "(12, 6) - Priya added the scale factor instead of multiplying", accept: ["Priya ADDED the scale factor. A dilation about the origin MULTIPLIES each coordinate by k: (4 x 3, 2 x 3) = (12, 6). Her (7, 5) is a translation.", "(12, 6)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A blueprint has scale factor 1/25 (blueprint / real). A door is 3.2 cm wide on the blueprint. How wide is the real door?",
    answer: "80 cm", accept: ["80", "80 cm", "0.8 m", "3.2 x 25 = 80 cm"],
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

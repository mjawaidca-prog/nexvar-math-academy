// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U07-similarity.md (outcomes AB-G8-8G1.1/8G1.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "An original length of 8 cm has an image of 20 cm. The scale factor is:",
    choices: ["0.4", "2.5", "12", "1.6"], answer: "2.5",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A length of 7.5 cm is scaled by k = 3. What is the image length?",
    answer: "22.5 cm", accept: ["22.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rectangles measure 5 cm x 12 cm and 10 cm x 22 cm. Are they similar?",
    answer: "No - not similar", accept: ["No. The width ratio is 10 / 5 = 2, but the other pair gives 22 / 12 (approx 1.83), not equal to 2 - the multipliers disagree, so the rectangles are not similar.", "Not similar"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "An original figure has area 11 cm2. It is enlarged with linear scale factor 4. Find the image area.",
    answer: "176 cm2", accept: ["176 cm²", "11 x 4^2 = 11 x 16 = 176 cm2"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "The linear scale factor is 7. The area scale factor is:",
    choices: ["7", "14", "49", "28"], answer: "49",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Dilate the point (-3, 5) about the origin with k = 2. Write the image.",
    answer: "(-6, 10)", accept: ["(-6,10)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Triangle (1, 2), (3, 1), (2, 4) is dilated about the origin with k = 2. List the three image vertices in the same order.",
    answer: "(2, 4), (6, 2), (4, 8)", accept: ["(2,4), (6,2), (4,8)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To dilate (2, 6) about the origin with k = 1/2, Marta writes (2 + 0.5, 6 + 0.5) = (2.5, 6.5). Find Marta's mistake and give the correct image.",
    answer: "(1, 3) - Marta added the scale factor instead of multiplying", accept: ["Marta ADDED the scale factor. A dilation about the origin MULTIPLIES each coordinate by k: (2 x 1/2, 6 x 1/2) = (1, 3). Her (2.5, 6.5) is a translation."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A map uses the scale 1 cm : 5 km. A river measures 6.4 cm on the map. How long is the river in reality?",
    answer: "32 km", accept: ["32", "6.4 x 5 = 32 km"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two similar triangles have areas 18 cm2 (small) and 72 cm2 (large). A side of the small triangle is 5 cm. Find the corresponding side of the large triangle.",
    answer: "10 cm", accept: ["Area scale factor = 72 / 18 = 4; linear scale factor = sqrt(4) = 2; side = 5 x 2 = 10 cm"],
    hints: ["", "", ""],
  },
];

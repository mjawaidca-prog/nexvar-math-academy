// Quiz A - first attempt form
// Transcribed from curriculum/content/U08-QUIZ-A-and-B.md (outcomes AB-MAT6-M1 + M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U08_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A parallelogram has a base of 11 cm and a height of 6 cm. Find its area.",
    answer: "66 cm2", accept: ["66 cm²", "66", "66 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has a base of 8 cm and a height of 7 cm. Find its area.",
    answer: "28 cm2", accept: ["28 cm²", "28", "28 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A parallelogram has an area of 72 cm2 and a base of 9 cm. Its height is:",
    choices: ["63 cm", "8 cm", "648 cm", "81 cm"], answer: "8 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A yard is made of a rectangle 14 m long and 9 m wide joined to a triangular section with a base of 14 m and a height of 5 m. Find the total area of the yard.",
    answer: "161 m2", accept: ["161 m²", "161", "161 square m"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "An arrangement of centimetre cubes is 4 cubes long, 3 cubes wide, and 2 cubes tall. Find its volume.",
    answer: "24 cm3", accept: ["24 cm³", "24", "24 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "The volume of a prism 6 cm x 5 cm x 4 cm is:",
    choices: ["120 cm3", "60 cm3", "30 cm3", "15 cm3"], answer: "120 cm3",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A moving box is 12 cm long, 7 cm wide, and 3 cm high. Find its volume.",
    answer: "252 cm3", accept: ["252 cm³", "252", "252 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, triangle area",
    question:
      "Nia says: \"This triangle has a base of 16 cm and a height of 6 cm, so its area is 96 cm2.\" Find Nia's mistake and write the correct area.",
    answer: "48 cm2",
    accept: ["48 cm²", "48", "48 square cm", "Nia forgot to halve; 16 x 6 / 2 = 48 cm2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - prism volume",
    question: "Find the volume of a right rectangular prism 7 cm long, 4 cm wide, and 6 cm high.",
    answer: "168 cm3", accept: ["168 cm³", "168", "168 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Container A is 5 cm x 4 cm x 6 cm. Container B is 8 cm x 3 cm x 4 cm. Which container holds more, and by how much?",
    answer: "Container A holds more, by 24 cm3",
    accept: ["Container A, by 24 cm3", "A holds more by 24 cm3", "Container A holds more by 24 cm3", "Container A, by 24 cm³", "A, by 24 cm3"],
    hints: ["", "", ""],
  },
];

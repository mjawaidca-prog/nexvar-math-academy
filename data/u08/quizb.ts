// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/U08-QUIZ-A-and-B.md (outcomes AB-MAT6-M1 + M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A parallelogram has a base of 13 cm and a height of 5 cm. Find its area.",
    answer: "65 cm2", accept: ["65 cm²", "65", "65 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A triangle has a base of 12 cm and a height of 5 cm. Find its area.",
    answer: "30 cm2", accept: ["30 cm²", "30", "30 square cm"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A parallelogram has an area of 84 cm2 and a height of 7 cm. Its base is:",
    choices: ["77 cm", "12 cm", "588 cm", "91 cm"], answer: "12 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A patio is made of a rectangle 16 m long and 8 m wide joined to a triangular section with a base of 16 m and a height of 4 m. Find the total area of the patio.",
    answer: "160 m2", accept: ["160 m²", "160", "160 square m"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "An arrangement of centimetre cubes is 5 cubes long, 2 cubes wide, and 3 cubes tall. Find its volume.",
    answer: "30 cm3", accept: ["30 cm³", "30", "30 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "The volume of a prism 8 cm x 3 cm x 5 cm is:",
    choices: ["40 cm3", "120 cm3", "16 cm3", "240 cm3"], answer: "120 cm3",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A crate is 11 cm long, 6 cm wide, and 4 cm high. Find its volume.",
    answer: "264 cm3", accept: ["264 cm³", "264", "264 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, triangle area",
    question:
      "Omar says: \"This triangle has a base of 14 cm and a height of 8 cm, so its area is 112 cm2.\" Find Omar's mistake and write the correct area.",
    answer: "56 cm2",
    accept: ["56 cm²", "56", "56 square cm", "Omar forgot to halve; 14 x 8 / 2 = 56 cm2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - prism volume",
    question: "Find the volume of a right rectangular prism 7 cm long, 6 cm wide, and 5 cm high.",
    answer: "210 cm3", accept: ["210 cm³", "210", "210 cubic cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Container A is 6 cm x 5 cm x 4 cm. Container B is 9 cm x 4 cm x 3 cm. Which container holds more, and by how much?",
    answer: "Container A holds more, by 12 cm3",
    accept: ["Container A, by 12 cm3", "A holds more by 12 cm3", "Container A holds more by 12 cm3", "Container A, by 12 cm³", "A, by 12 cm3"],
    hints: ["", "", ""],
  },
];

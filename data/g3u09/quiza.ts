// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U09-length-perimeter.md (outcome AB-G3-3M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many millimetres are in 4 cm?",
    answer: "40 mm", accept: ["40", "40mm"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A line starts at the 0 mark and ends at the 17 mark. How long is the line, in centimetres?",
    answer: "17 cm", accept: ["17", "17cm"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the best unit for measuring the length of a swimming pool?",
    choices: ["Millimetres", "Centimetres", "Metres", "Inches"], answer: "Metres",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "How many inches are in 3 feet?",
    answer: "36 inches", accept: ["36", "36 in"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A triangle has sides 6 cm, 8 cm, and 9 cm. What is its perimeter?",
    answer: "23 cm", accept: ["23", "23cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A ribbon is 60 cm long. About how many feet long is the ribbon?",
    answer: "About 2 feet", accept: ["2 feet", "about 2 ft", "2 ft"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A picture frame is a rectangle. It is 20 cm long and 15 cm wide. What is the perimeter of the frame?",
    answer: "70 cm", accept: ["70", "70cm"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max finds the perimeter of a rectangle that is 9 cm by 6 cm. He writes 9 + 6 = 15, so the perimeter is 15 cm. Find Max's mistake and write the correct perimeter.",
    answer: "30 cm", accept: ["30", "30 cm - Max added only two sides", "Max added only two sides. A rectangle has four sides - 9, 6, 9, 6 - so the perimeter is 9 + 6 + 9 + 6 = 30 cm."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "About how long is a new pencil?",
    choices: ["2 cm", "15 cm", "15 m", "2 m"], answer: "15 cm",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A triangle has a perimeter of 24 cm. Two sides are 9 cm and 7 cm. How long is the third side?",
    answer: "8 cm", accept: ["8", "8cm"],
    hints: ["", "", ""],
  },
];

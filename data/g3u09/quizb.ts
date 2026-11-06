// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G3U09-length-perimeter.md (outcome AB-G3-3M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many metres are in 200 cm?",
    answer: "2 m", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A line starts at the 3 mark and ends at the 12 mark. How long is the line, in centimetres?",
    answer: "9 cm", accept: ["9", "9cm"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the best unit for measuring the thickness of a coin?",
    choices: ["Metres", "Centimetres", "Millimetres", "Yards"], answer: "Millimetres",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "How many feet are in 2 yards?",
    answer: "6 feet", accept: ["6", "6 ft"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A square has side 7 cm. What is its perimeter?",
    answer: "28 cm", accept: ["28", "28cm"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A plant is 12 cm tall. About how many inches tall is the plant?",
    answer: "About 6 inches", accept: ["6 inches", "about 6 in", "6 in"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A sandbox is a rectangle. It is 4 m long and 3 m wide. What is the perimeter of the sandbox?",
    answer: "14 m", accept: ["14", "14m"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia finds the perimeter of a rectangle that is 8 cm by 5 cm. She writes 8 + 5 = 13, so the perimeter is 13 cm. Find Nia's mistake and write the correct perimeter.",
    answer: "26 cm", accept: ["26", "26 cm - Nia added only two sides", "Nia added only two sides. A rectangle has four sides - 8, 5, 8, 5 - so the perimeter is 8 + 5 + 8 + 5 = 26 cm."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "About how tall is a classroom door?",
    choices: ["2 cm", "20 cm", "2 m", "20 m"], answer: "2 m",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A four-sided garden has a perimeter of 36 m. Three sides are 10 m, 9 m, and 8 m. How long is the fourth side?",
    answer: "9 m", accept: ["9"],
    hints: ["", "", ""],
  },
];

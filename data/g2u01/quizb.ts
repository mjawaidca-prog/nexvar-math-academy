// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U01-place-value-1000.md (outcome AB-MAT2-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 927, what is the value of the digit 2?",
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write in numerals: six hundred thirteen.",
    answer: "613",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 9 in the tens place?",
    choices: ["493", "934", "349", "989"], answer: "493",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 300 + 60 + 9 as one number.",
    answer: "369",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Zoe builds a number with 6 flats, 0 rods, and 4 cubes. What number did she build?",
    answer: "604",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 275 in words.",
    answer: "Two hundred seventy-five", accept: ["two hundred seventy-five", "two hundred seventy five", "two hundred and seventy-five", "two hundred and seventy five"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which number has a zero in the ones place?",
    choices: ["721", "720", "702", "207"], answer: "720",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"The value of the 7 in 473 is 700, because 7 is a big digit.\" Is Ben right? Give the correct value.",
    answer: "70", accept: ["Ben is wrong. In 473 the 7 sits in the tens place, so its value is 70. A digit's value comes from its place, not from the digit alone.", "No, 70", "No - 70"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A line from 200 to 300 has marks every 10. A point is on the 4th mark after 200. What number is the point?",
    answer: "240",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count back by 1s: 402, 401, ___, ___, ___.",
    answer: "400, 399, 398", accept: ["400,399,398"],
    hints: ["", "", ""],
  },
];

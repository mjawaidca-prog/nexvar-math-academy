// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U01-place-value-1000.md (outcome AB-MAT2-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 684, what is the value of the digit 8?",
    answer: "80",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write in numerals: two hundred ninety-five.",
    answer: "295",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number has a 4 in the hundreds place?",
    choices: ["348", "483", "834", "304"], answer: "483",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 700 + 20 + 6 as one number.",
    answer: "726",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Leo builds a number with 3 flats, 8 rods, and 1 cube. What number did he build?",
    answer: "381",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 940 in words.",
    answer: "Nine hundred forty", accept: ["nine hundred forty", "nine hundred and forty"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which number has a zero in the tens place?",
    choices: ["506", "650", "562", "615"], answer: "506",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"The value of the 5 in 257 is 500, because the 5 is in the middle.\" Is Ana right? Give the correct value.",
    answer: "50", accept: ["Ana is wrong. The middle place is the tens place. In 257 the 5 is worth 50, not 500. A digit's value comes from its place."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A point is halfway between 700 and 800 on a number line. What number is at the point?",
    answer: "750",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count back by 1s: 602, 601, ___, ___, ___.",
    answer: "600, 599, 598", accept: ["600,599,598"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U02-skip-counting-money.md (outcome AB-MAT2-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count by 2s: 58, 60, ___, ___.",
    answer: "62, 64", accept: ["62,64"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Count by 10s: 39, 49, ___, ___.",
    answer: "59, 69", accept: ["59,69"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list counts by 20s?",
    choices: ["0, 20, 40, 60, 85", "0, 20, 40, 60, 80", "20, 40, 55, 75", "0, 25, 50, 75"], answer: "0, 20, 40, 60, 80",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Count by 20s: 80, 100, ___, ___.",
    answer: "120, 140", accept: ["120,140"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Each shelf holds 50 stickers. Count by 50s for 4 shelves: 50, 100, 150, ___. How many stickers are there?",
    answer: "200 stickers", accept: ["200"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is the value of 9 dimes?",
    answer: "90¢", accept: ["90 cents", "90"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is the value of 8 quarters?",
    choices: ["8¢", "175¢", "200¢", "80¢"], answer: "200¢",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo counts by 10s from 62: 62, 72, 82, 93, 103. Is Leo right? What number was counted wrong?",
    answer: "92", accept: ["Leo is wrong. Counting by 10s from 62, after 82 comes 92, not 93. Adding 10 never changes the ones digit - every landing from 62 ends in 2."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Sara has 4 toonies in her purse. What is the value of the toonies?",
    answer: "$8", accept: ["8 dollars", "8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 50s: 200, 250, ___, ___, ___.",
    answer: "300, 350, 400", accept: ["300,350,400"],
    hints: ["", "", ""],
  },
];

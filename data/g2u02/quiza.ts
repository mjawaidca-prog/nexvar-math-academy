// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U02-skip-counting-money.md (outcome AB-MAT2-N1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count by 2s: 67, 69, ___, ___.",
    answer: "71, 73", accept: ["71,73"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Count by 10s: 84, 94, ___, ___.",
    answer: "104, 114", accept: ["104,114"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list counts by 25s?",
    choices: ["0, 25, 50, 75, 95", "25, 50, 70, 95", "0, 25, 50, 75, 100", "0, 20, 45, 70"], answer: "0, 25, 50, 75, 100",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Count by 50s: 100, 150, ___, ___.",
    answer: "200, 250", accept: ["200,250"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Each box holds 20 crayons. Count by 20s for 4 boxes: 20, 40, 60, ___. How many crayons are there?",
    answer: "80 crayons", accept: ["80"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is the value of 6 dimes?",
    answer: "60¢", accept: ["60 cents", "60"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is the value of 2 quarters?",
    choices: ["2¢", "25¢", "50¢", "20¢"], answer: "50¢",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana counts by 2s from 40: 40, 42, 44, 45, 47. Is Ana right? What number was counted wrong?",
    answer: "46", accept: ["Ana is wrong. Counting by 2s from 40, after 44 comes 46, not 45. Landings from an even start stay even.", "No, 46"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Tom has 4 $10 bills in his wallet. How much money does Tom have?",
    answer: "$40", accept: ["40 dollars", "40"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 25s: 50, 75, ___, ___, ___.",
    answer: "100, 125, 150", accept: ["100,125,150"],
    hints: ["", "", ""],
  },
];

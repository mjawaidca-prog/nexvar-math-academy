// Quiz A - first attempt form
// CCSS 5.NF.B.7 (a/b/c)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/4 / 2 = ___",
    answer: "1/8", accept: ["1/8 of the whole"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "3 / (1/3) = ___",
    answer: "9", accept: ["9 thirds"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "1/2 / 2 =",
    choices: ["1/4", "1", "1/2", "4"], answer: "1/4",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "2 / (1/5) = ___",
    answer: "10", accept: ["10 fifths"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "1/3 of a gallon of paint is shared equally among 3 painters. How much paint does each painter get?",
    answer: "1/9 gallon", accept: ["1/9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You found 4 / (1/2) = 8. Which multiplication checks it?",
    choices: ["8 x 2 = 16", "4 x 1/2 = 2", "8 x 1/2 = 4", "1/2 x 2 = 1"], answer: "8 x 1/2 = 4",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A trail is 5 miles long. How many 1/4-mile segments make up the whole trail? Use 5 / (1/4).",
    answer: "20", accept: ["20 segments"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"1/2 / 4 = 2, because 4 / 2 = 2.\" Find Tom's mistake: what is the correct quotient of 1/2 / 4?",
    answer: "1/8", accept: ["1/8 of the whole"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "1/5 of a cake is shared equally between 2 friends. How much of the whole cake does each friend get?",
    answer: "1/10 of a cake", accept: ["1/10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many 1/3s are in 6? (b) What is 1/4 / 2?",
    answer: "(a) 18 (b) 1/8", accept: ["18 and 1/8", "(a) 18. (b) 1/8"],
    hints: ["", "", ""],
  },
];

// Quiz B - parallel retake form
// CCSS 5.NF.B.7 (a/b/c)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG5U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/3 / 2 = ___",
    answer: "1/6", accept: ["1/6 of the whole"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "4 / (1/2) = ___",
    answer: "8", accept: ["8 halves"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "1/4 / 4 =",
    choices: ["1", "1/8", "1/16", "1/4"], answer: "1/16",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "3 / (1/6) = ___",
    answer: "18", accept: ["18 sixths"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "1/2 of a liter of juice is shared equally among 5 kids. How much juice does each kid get?",
    answer: "1/10 liter", accept: ["1/10"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "You found 2 / (1/3) = 6. Which multiplication checks it?",
    choices: ["6 x 1/3 = 2", "2 x 1/3 = 2/3", "6 x 3 = 18", "1/3 x 3 = 1"], answer: "6 x 1/3 = 2",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A ribbon is 4 yards long. It is cut into pieces that are each 1/4 yard long. How many pieces are cut?",
    answer: "16 pieces", accept: ["16"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says: \"2 / (1/4) = 1/2, because 2 x 1/4 = 1/2.\" Find Ana's mistake: how many 1/4s are really in 2?",
    answer: "8", accept: ["8 quarters"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "1/3 of a pan of cornbread is shared equally among 4 people. How much of the whole pan does each person get?",
    answer: "1/12 of the pan", accept: ["1/12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many 1/2s are in 5? (b) What is 1/3 / 3?",
    answer: "(a) 10 (b) 1/9", accept: ["10 and 1/9", "(a) 10. (b) 1/9"],
    hints: ["", "", ""],
  },
];

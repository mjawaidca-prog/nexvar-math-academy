// Quiz A - first attempt form
// SK G1 N1.6 "Estimate quantities to 20 by using referents."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a referent?",
    choices: [
      "A group whose size you know, used to judge other groups",
      "A guess you make without looking",
      "The biggest number you can count to",
    ],
    answer: "A group whose size you know, used to judge other groups",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Your referent is a pile of 5 counters. A bowl looks like about 2 referent piles. Estimate the counters in the bowl.",
    answer: "About 10", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Your referent is a row of 10 dots. A group looks like a little more than 1 row. Which estimate is better: about 6 or about 13?",
    answer: "About 13", accept: ["13"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Your referent is a pile of 5. A group looks like about 4 piles. Which is the best estimate?",
    choices: ["About 12", "About 20", "About 9"],
    answer: "About 20",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Your referent is a strip of 10. A ribbon of stickers looks like about 2 strips. Estimate the stickers.",
    answer: "About 20", accept: ["20"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A group looks a bit less than 3 piles of 5. Which is the best estimate?",
    choices: ["About 14", "About 5", "About 20"],
    answer: "About 14",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Your referent is a handful of 5 shells. A pile of shells looks like about 1 handful. Estimate the shells in the pile.",
    answer: "About 5", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo's referent pile has 5 counters. He looks at a group of about 3 piles and says, 'My estimate is about 8.' What should Leo's estimate be?",
    answer: "About 15", accept: ["15", "About 15 - 3 piles of 5 is 3 x 5 = 15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "An estimate is...",
    choices: ["An exact count", "A close guess", "A wild guess"],
    answer: "A close guess",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Your referent is a group of 10. A jar looks like about 2 groups. Estimate the objects in the jar. (b) Is your answer an exact count or an estimate?",
    answer: "(a) About 20 (b) An estimate",
    accept: ["about 20; an estimate", "20 and an estimate"],
    hints: ["", "", ""],
  },
];

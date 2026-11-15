// Quiz B - parallel retake form
// SK G1 N1.6 "Estimate quantities to 20 by using referents."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which of these is a referent?",
    choices: [
      "A wild guess about a jar of buttons",
      "A counted pile of 10 cubes whose size you know",
      "A number you shout out quickly",
    ],
    answer: "A counted pile of 10 cubes whose size you know",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Your referent is a row of 10 dots. A group looks like about 1 row. Estimate the group.",
    answer: "About 10", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Your referent is a pile of 5. A group looks like about 3 piles, and a bit more. Which estimate is better: about 11 or about 16?",
    answer: "About 16", accept: ["16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Your referent is a group of 10. A basket looks like a bit less than 1 group. Which is the best estimate?",
    choices: ["About 9", "About 2", "About 19"],
    answer: "About 9",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Your referent is a pile of 5 counters. A box looks like about 4 piles. Estimate the counters in the box.",
    answer: "About 20", accept: ["20"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A group looks a bit more than 2 piles of 10. Which is the best estimate?",
    choices: ["About 21", "About 10", "About 30"],
    answer: "About 21",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Your referent is a pile of 5 beads. A cup looks like about 2 piles. Estimate the beads in the cup.",
    answer: "About 10", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue's referent is a strip of 10. She looks at a group of about 2 strips and says, 'My estimate is about 25.' What should Sue's estimate be?",
    answer: "About 20", accept: ["20", "About 20 - 2 strips of 10 is 2 x 10 = 20"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "To estimate a group well, you should compare it to...",
    choices: ["A referent you know", "Any number you like", "The biggest number in the room"],
    answer: "A referent you know",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Your referent is a pile of 5. A bag looks like about 3 piles. Estimate the objects in the bag. (b) Is your answer an exact count or an estimate?",
    answer: "(a) About 15 (b) An estimate",
    accept: ["about 15; an estimate", "15 and an estimate"],
    hints: ["", "", ""],
  },
];

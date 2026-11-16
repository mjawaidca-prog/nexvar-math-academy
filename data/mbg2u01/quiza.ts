// Quiz A - first attempt form
// MB G2 2.N.4 / 2.N.7 - numbers to 100 and place value to 100.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG2U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Jae builds 43 with base-ten blocks. How many ten rods does he use?",
    answer: "4", accept: ["four", "4 rods", "4 ten rods"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which is the expanded form of 67?",
    choices: ["60 + 7", "6 + 70", "6 + 7"],
    answer: "60 + 7",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write 52 in words.",
    answer: "Fifty-two", accept: ["fifty-two", "fifty two"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "On ten frames, 2 frames are completely full and the next frame has 8 counters in it. Which number do the frames show?",
    choices: ["82", "28", "20"],
    answer: "28",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write the number that has 7 tens and 6 ones.",
    answer: "76", accept: ["seventy-six"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "In the number 94, what is the value of the digit 9?",
    choices: ["9", "90", "94"],
    answer: "90",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Which number is greater: 38 or 83?",
    answer: "83", accept: ["eighty-three", "83 is greater"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "What number is shown by 6 ten rods and 5 single cubes?",
    answer: "65", accept: ["sixty-five"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Ruth has 17 single cubes. She trades 10 of the cubes for 1 ten rod. How many single cubes does she have left?",
    choices: ["10", "7", "17"],
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Kai says, 'In 72, the digit 7 means 7.' Is Kai correct?",
    choices: [
      "Yes - a 7 always means 7",
      "No - in 72 the 7 is in the tens place, so it means 70",
      "No - in 72 the 7 means 72",
    ],
    answer: "No - in 72 the 7 is in the tens place, so it means 70",
    hints: ["", "", ""],
  },
];

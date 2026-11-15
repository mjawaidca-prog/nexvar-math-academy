// Quiz A - first attempt form
// US G3 equivalent fractions (CCSS 3.NF.A.3a, 3.NF.A.3b)

import type { PracticeItem } from "../u04";

export const USG3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fraction is equivalent to 1/2?",
    choices: ["1/4", "2/4", "2/3", "3/4"], answer: "2/4",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write an equivalent fraction for 2/3 that uses sixths.",
    answer: "4/6", accept: ["4/6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "3/4 = ?/8. Write the missing numerator.",
    answer: "6", accept: ["6/8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of fractions is equivalent?",
    choices: ["1/2 and 2/6", "1/4 and 1/3", "1/3 and 2/6", "2/3 and 3/4"], answer: "1/3 and 2/6",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Are 2/4 and 3/6 equivalent?",
    choices: ["Yes", "No"], answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "6/8 is equivalent to a fraction with denominator 4. Write that fraction.",
    answer: "3/4", accept: ["3/4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Two fractions at the same point on a number line are...",
    choices: ["Different sizes", "The same size", "Both unit fractions", "Both greater than 1"], answer: "The same size",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia says 1/3 and 1/6 are equivalent because both have numerator 1. Is Mia correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "1/4 is equivalent to a fraction with denominator 8. Write that fraction.",
    answer: "2/8", accept: ["2/8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "6/8 matches how many fourths? Write the number of fourths.",
    answer: "3", accept: ["3 fourths", "3/4"],
    hints: ["", "", ""],
  },
];

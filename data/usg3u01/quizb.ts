// Quiz B - parallel retake form
// US G3 equivalent fractions (CCSS 3.NF.A.3a, 3.NF.A.3b)

import type { PracticeItem } from "../u04";

export const USG3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fraction is equivalent to 1/3?",
    choices: ["2/6", "1/6", "2/4", "3/8"], answer: "2/6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write an equivalent fraction for 1/4 that uses eighths.",
    answer: "2/8", accept: ["2/8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "1/2 = ?/6. Write the missing numerator.",
    answer: "3", accept: ["3/6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of fractions is equivalent?",
    choices: ["1/4 and 2/6", "2/4 and 1/2", "1/3 and 3/4", "2/3 and 4/8"], answer: "2/4 and 1/2",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Are 1/2 and 2/6 equivalent?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "4/6 is equivalent to a fraction with denominator 3. Write that fraction.",
    answer: "2/3", accept: ["2/3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Equivalent fractions are fractions that...",
    choices: ["Have the same numerator", "Have the same denominator", "Name the same size", "Use the same numbers"], answer: "Name the same size",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom says 2/4 and 2/8 are equivalent because both have numerator 2. Is Tom correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "2/4 is equivalent to a fraction with denominator 8. Write that fraction.",
    answer: "4/8", accept: ["4/8"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "4/8 matches how many halves? Write the number of halves.",
    answer: "1", accept: ["1 half", "1/2"],
    hints: ["", "", ""],
  },
];

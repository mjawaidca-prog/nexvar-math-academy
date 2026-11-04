// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U03-QUIZ-A-and-B.md (outcome AB-MAT7-N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G7U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 3/13 + 7/13 = ___",
    answer: "10/13",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Add: 2/3 + 1/6 = ___",
    choices: ["3/9", "5/6", "1/2", "4/6"], answer: "5/6",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Subtract: 7/8 - 1/2 = ___",
    answer: "3/8",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A rope 3 2/3 m long is joined to a rope 1 3/4 m long. What is the total length?",
    answer: "5 5/12 m", accept: ["65/12", "65/12 m", "5 5/12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Add: 2 5/8 + 3 5/6 = ___",
    answer: "6 11/24", accept: ["155/24"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 5/6 - 3/10 = ___",
    choices: ["2/4", "8/15", "4/15", "17/30"], answer: "8/15",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Subtract: 5/6 - 1/4 = ___",
    answer: "7/12",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - unlike-denominator addition",
    question: "Add: 3/4 + 5/9 = ___",
    answer: "1 11/36", accept: ["47/36"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - mixed-number subtraction with regrouping",
    question: "Subtract: 7 3/10 - 3 4/5 = ___",
    answer: "3 1/2", accept: ["7/2", "3 5/10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A hiker covers 5/12 of a trail in the morning and 1/4 of the trail in the afternoon. What fraction of the trail has she covered in all?",
    answer: "2/3", accept: ["8/12", "2/3 of the trail"],
    hints: ["", "", ""],
  },
];

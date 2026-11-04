// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G5U05-improper-mixed.md (outcome AB-G5-5N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Counting in sevenths: 4/7, 5/7, 6/7, ___, 8/7. Fill in the missing fraction.",
    answer: "7/7", accept: ["7/7 (= 1)", "1"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Three identical bars are each split into 4 equal parts. The first two bars are completely shaded. On the third bar, 1 part is shaded. Write the total shaded amount as a fraction and as a mixed number.",
    answer: "9/4 = 2 1/4", accept: ["9/4; 2 1/4"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an improper fraction?",
    choices: ["10/17", "17/17", "5/4", "9/20"], answer: "5/4",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 31/9 as a mixed number.",
    answer: "3 4/9",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 5 2/3 as an improper fraction.",
    answer: "17/3",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which fraction is greater than 1/2?",
    choices: ["3/8", "4/9", "5/12", "7/10"], answer: "7/10",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "On a 0-3 number line marked in thirds, where does 8/3 land? Give the mark (counting from 0) and the two whole numbers it sits between.",
    answer: "The 8th third mark; between 2 and 3", accept: ["8th mark; between 2 and 3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia writes 19/6 = 2 7/6, \"because 2 x 6 = 12 and 19 - 12 = 7.\" Find Mia's mistake and write the correct mixed number.",
    answer: "3 1/6", accept: ["Mia stopped grouping too soon - 7/6 still contains a whole (6/6). 19 = 18 + 1, so 19/6 = 3 1/6.", "19/6 = 3 1/6"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to largest: 2/9, 8/9, 4/9, 11/9.",
    answer: "2/9, 4/9, 8/9, 11/9",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A ribbon is marked off in fifths of a metre. A craft project uses 12 fifths of ribbon. (a) Write the length used as a fraction of a metre and as a mixed number. (b) Is it more than 2 metres? Use the fraction to explain.",
    answer: "(a) 12/5 = 2 2/5 m (b) Yes", accept: ["(a) 12/5 of a metre = 2 2/5 m (b) Yes - 2 m = 10/5, and 12/5 > 10/5", "12/5; 2 2/5; yes"],
    hints: ["", "", ""],
  },
];

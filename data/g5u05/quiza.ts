// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U05-improper-mixed.md (outcome AB-G5-5N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Counting in eighths: 5/8, 6/8, 7/8, ___, 9/8. Fill in the missing fraction.",
    answer: "8/8", accept: ["8/8 (= 1)", "1"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two identical bars are each split into 6 equal parts. The first bar is completely shaded. On the second bar, 4 parts are shaded. Write the total shaded amount as a fraction and as a mixed number.",
    answer: "10/6 = 1 2/3", accept: ["10/6 and 1 4/6", "1 4/6", "10/6; 1 2/3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an improper fraction?",
    choices: ["6/13", "13/13", "14/9", "8/15"], answer: "14/9",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 27/8 as a mixed number.",
    answer: "3 3/8",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 4 3/5 as an improper fraction.",
    answer: "23/5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which fraction is less than 1/2?",
    choices: ["5/9", "4/10", "7/12", "6/11"], answer: "4/10",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "On a 0-2 number line marked in fifths, where does 9/5 land? Give the mark (counting from 0) and the two whole numbers it sits between.",
    answer: "The 9th fifth mark; between 1 and 2", accept: ["9th mark; between 1 and 2"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen writes 3 1/4 = 12/4, \"because 3 x 4 = 12 and the denominator stays 4.\" Find Owen's mistake and write the correct improper fraction.",
    answer: "13/4", accept: ["Owen counted only the wholes - 3 wholes are 12 quarters - and forgot the extra 1/4. Correct: 3 1/4 = 13/4.", "3 1/4 = 13/4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to largest: 5/6, 1/6, 7/6, 3/6.",
    answer: "1/6, 3/6, 5/6, 7/6",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Each scoop holds 1/6 of a jug. Sara pours 14 scoops of water into a bowl. (a) Write the water in the bowl as a fraction of a jug and as a mixed number. (b) Is the bowl holding more than 2 full jugs? Use the fraction to explain.",
    answer: "(a) 14/6 = 2 1/3 jugs (b) Yes", accept: ["(a) 14/6 of a jug = 2 1/3 jugs (counting name 2 2/6) (b) Yes - 2 jugs = 12/6, and 14/6 > 12/6", "14/6; 2 1/3; yes"],
    hints: ["", "", ""],
  },
];

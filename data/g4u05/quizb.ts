// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U05-fraction-equivalence.md (outcome AB-G4-4N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rename 3/5 with denominator 15: 3/5 = ?/15.",
    answer: "9/15",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 10/16 in simplest form.",
    answer: "5/8",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is equivalent to 4/3?",
    choices: ["3/4", "8/6", "4/6", "5/4"], answer: "8/6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 58/100 as a decimal.",
    answer: "0.58",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is less than 1/2?",
    choices: ["5/8", "6/12", "4/10", "7/11"], answer: "4/10",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 0.35 as a fraction.",
    answer: "35/100", accept: ["7/20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Of 15 pages in a booklet, 10 have pictures. Write the fraction of pages with pictures in simplest form.",
    answer: "2/3",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says: \"3/5 = 4/6, because I added 1 to the numerator and 1 to the denominator.\" Find Sofia's mistake, and write a correct equivalent fraction for 3/5 with denominator 15.",
    answer: "3/5 = 9/15", accept: ["Adding the same number to both numbers changes the value; only multiplying or dividing both numbers by the same factor renames a fraction. Correct: 3/5 = 9/15", "9/15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to biggest: 3/4, 1/4, 2/4.",
    answer: "1/4, 2/4, 3/4",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - number line",
    question: "On a 0-2 number line, the point 6/9 is marked. Which fraction with denominator 3 names exactly the same point?",
    answer: "2/3",
    hints: ["", "", ""],
  },
];

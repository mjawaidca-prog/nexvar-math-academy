// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U05-fraction-equivalence.md (outcome AB-G4-4N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rename 3/4 with denominator 12: 3/4 = ?/12.",
    answer: "9/12",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 9/12 in simplest form.",
    answer: "3/4",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is equivalent to 7/5?",
    choices: ["8/6", "5/7", "14/10", "7/10"], answer: "14/10",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 45/100 as a decimal.",
    answer: "0.45",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is greater than 1/2?",
    choices: ["3/8", "5/10", "7/12", "4/9"], answer: "7/12",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write 0.6 as a fraction.",
    answer: "6/10", accept: ["3/5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Of 12 buttons, 9 are red. Write the fraction of red buttons in simplest form.",
    answer: "3/4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee says: \"4/6 = 5/7, because I added 1 to the numerator and 1 to the denominator.\" Find Lee's mistake, and write a correct equivalent fraction for 4/6 with denominator 12.",
    answer: "4/6 = 8/12", accept: ["Adding the same number to both numbers changes the value; only multiplying or dividing both numbers by the same factor renames a fraction. Correct: 4/6 = 8/12", "8/12"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to biggest: 1/3, 3/3, 2/3.",
    answer: "1/3, 2/3, 3/3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - number line",
    question: "On a 0-2 number line, the point 9/12 is marked. Which fraction with denominator 4 names exactly the same point?",
    answer: "3/4",
    hints: ["", "", ""],
  },
];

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
    question: "Which fraction is equivalent to 2/5?",
    choices: ["4/10", "2/10", "5/2", "3/5"], answer: "4/10",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 7/10 as a decimal.",
    answer: "0.7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which fraction is the biggest?",
    choices: ["4/6", "1/6", "5/6", "3/6"], answer: "5/6",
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
      "Mia simplifies 8/10 like this: \"8 / 2 = 4 and 10 / 5 = 2, so 8/10 = 4/2.\" Find Mia's mistake and write 8/10 in simplest form.",
    answer: "8/10 = 4/5", accept: ["Mia divided the two numbers by DIFFERENT factors (2 and 5). Both numbers must be divided by the SAME common factor. Correct: divide both by 2 -> 8/10 = 4/5.", "4/5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to biggest: 2/3, 1/3, 3/3.",
    answer: "1/3, 2/3, 3/3",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - number line",
    question: "On a 0-2 number line, the point 6/9 is marked. Which fraction with denominator 3 names exactly the same point?",
    answer: "2/3",
    hints: ["", "", ""],
  },
];

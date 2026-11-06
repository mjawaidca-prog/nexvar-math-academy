// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U04-multiply-divide-sense.md (outcome AB-MAT3-N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "There are 8 groups of 4 counters. Write the multiplication and find the product.",
    answer: "8 x 4 = 32", accept: ["32"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 6 x 5 as repeated addition. Find the product.",
    answer: "5 + 5 + 5 + 5 + 5 + 5 = 30", accept: ["30", "6 + 6 + 6 + 6 + 6 = 30"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "6 x 1 = ___ and 6 x 0 = ___",
    answer: "6; 0", accept: ["6 and 0", "6, 0", "6 x 1 = 6 and 6 x 0 = 0"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "27 marbles are shared equally among 3 friends. How many marbles does each friend get?",
    answer: "9 marbles", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A carton holds 6 eggs. How many eggs are there in 9 cartons?",
    answer: "54 eggs", accept: ["54"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "48 beads are sorted into groups of 8. How many groups are there?",
    answer: "6 groups", accept: ["6 - it counts the groups. The 8 counts the beads in each group."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An array has 4 rows of 8 tiles. Find the product. Then find 32 / 4.",
    answer: "32; 8", accept: ["32 and 8", "32, 8"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"7 x 4 = 11, because multiplication means adding the numbers together.\" Find Mia's mistake and give the correct product.",
    answer: "28", accept: ["Mia added the factors. Multiplication joins equal groups; it never adds the factors. 7 x 4 means 7 groups of 4: 4 + 4 + 4 + 4 + 4 + 4 + 4 = 28. Correct product: 28."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "31 students are put into teams of 6. How many full teams are there, and how many students are left over?",
    answer: "5 r 1", accept: ["5 full teams, 1 student left over", "5 teams, 1 left over"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find 44 / 6 and write it with its remainder.",
    answer: "7 r 2", accept: ["7 r 2 - check: 6 x 7 + 2 = 44, and the remainder 2 is smaller than the divisor 6"],
    hints: ["", "", ""],
  },
];

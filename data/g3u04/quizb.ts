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
    n: 3, type: "mc",
    question: "7 x 1 = ___",
    choices: ["6", "7", "8", "0"], answer: "7",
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
    answer: "6 groups", accept: ["6"],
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
      "Jay says: \"25 / 5 = 4, because 4 x 5 is 24, which is almost 25.\" Find Jay's mistake and give the correct quotient.",
    answer: "5", accept: ["Two errors stack here. First, Jay's multiplication itself is wrong: 4 x 5 = 20, not 24. Second, a division check must rebuild the total EXACTLY - \"almost\" is not a check, and neither 20 nor 24 rebuilds 25. The quotient that rebuilds 25 is 5, because 5 x 5 = 25. Correct quotient: 5."],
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
    question: "Find 44 / 6. Then check your answer using multiplication and the remainder.",
    answer: "7 r 2", accept: ["7 r 2 - check: 6 x 7 + 2 = 44, and the remainder 2 is smaller than the divisor 6"],
    hints: ["", "", ""],
  },
];

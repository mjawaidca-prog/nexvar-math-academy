// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U04-multiply-divide-sense.md (outcome AB-MAT3-N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "There are 6 groups of 7 counters. Write the multiplication and find the product.",
    answer: "6 x 7 = 42", accept: ["42"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 8 x 3 as repeated addition. Find the product.",
    answer: "3 + 3 + 3 + 3 + 3 + 3 + 3 + 3 = 24", accept: ["24", "8 + 8 + 8 = 24"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "8 x 0 = ___ and 8 x 1 = ___",
    answer: "0; 8", accept: ["0 and 8", "0, 8", "8 x 0 = 0 and 8 x 1 = 8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "32 cookies are shared equally among 4 children. How many cookies does each child get?",
    answer: "8 cookies", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A box holds 8 books. How many books are there in 7 boxes?",
    answer: "56 books", accept: ["56"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "36 muffins are placed on trays. Each tray holds 9 muffins. How many trays are there?",
    answer: "4 trays", accept: ["4 - it counts the trays (the number of groups). The 9 counts the muffins on each tray."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "An array has 5 rows of 9 tiles. Find the product. Then find 45 / 5.",
    answer: "45; 9", accept: ["45 and 9", "45, 9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara says: \"6 x 5 = 11, because multiplication means adding the numbers together.\" Find Tara's mistake and give the correct product.",
    answer: "30", accept: ["Tara added the factors. Multiplication joins equal groups; it never adds the factors. 6 x 5 means 6 groups of 5 (or 5 groups of 6): 5 + 5 + 5 + 5 + 5 + 5 = 30. Correct product: 30."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "22 cookies are shared equally among 6 children. How many cookies does each child get, and how many cookies are left over?",
    answer: "3 r 4", accept: ["3 each, 4 left over", "3 each, remainder 4"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find 39 / 7 and write it with its remainder.",
    answer: "5 r 4", accept: ["5 r 4 - check: 7 x 5 + 4 = 39, and the remainder 4 is smaller than the divisor 7"],
    hints: ["", "", ""],
  },
];

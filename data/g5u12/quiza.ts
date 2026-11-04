// Quiz A - first attempt form
// Transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Unit Quiz A, outcome AB-G5-5P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U12_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The sequence 8, 13, 18, 23 is arithmetic. Write the next two terms.",
    answer: "28, 33",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the missing term: 21, 27, __, 39.",
    answer: "33",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list is an arithmetic sequence?",
    choices: ["1, 3, 6, 10", "4, 10, 16, 22", "2, 6, 18", "5, 5, 10, 15"], answer: "4, 10, 16, 22",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the pattern rule for the sequence 6, 12, 18, 24 in symbols, using n for the position.",
    answer: "term = 6n", accept: ["6n"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A sequence has the rule term = n + 30. Find the term at position 9.",
    answer: "39",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write the ordered pairs for the sequence 4, 8, 12 at positions 1, 2, 3.",
    answer: "(1, 4), (2, 8), (3, 12)",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A sequence is graphed with points (1, 11), (2, 12), (3, 13). What is the term at position 4?",
    answer: "14",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the sequence 5, 10, 15, 20, Sam writes the rule \"term = n + 5.\" Show Sam's rule failing at some position, and write the correct rule.",
    answer: "term = 5n", accept: ["n + 5 at position 2 gives 7, but the term at position 2 is 10 - the rule fails (it fails at position 1 too: 6, not 5). The terms are multiples of 5, so the correct rule is term = 5n (check: 5 x 3 = 15).", "5n"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Jae saves exactly $7 each week. At the end of week 1 he has $7, week 2 he has $14, week 3 he has $21. How much will he have saved at the end of week 9?",
    answer: "$63", accept: ["63", "$63 (rule 7n: 7 x 9 = 63)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A table of values shows - Position: 1, 2, 3, 4 - Term: 12, 17, 22, 27. (a) State the constant difference. (b) Find the term at position 10. (c) If these pairs were plotted on a coordinate grid, would the points fit on a straight line? Answer yes or no.",
    answer: "(a) +5 (b) 57 (c) Yes", accept: ["(a) +5. (b) 57 (extend: 32, 37, 42, 47, 52, 57). (c) Yes - an arithmetic sequence's points always fit a straight line.", "+5; 57; yes"],
    hints: ["", "", ""],
  },
];

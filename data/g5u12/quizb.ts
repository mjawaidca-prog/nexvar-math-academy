// Quiz B - parallel retake form
// Transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Unit Quiz B, outcome AB-G5-5P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G5U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The sequence 9, 16, 23, 30 is arithmetic. Write the next two terms.",
    answer: "37, 44",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the missing term: 35, 29, __, 17.",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which list is an arithmetic sequence?",
    choices: ["6, 11, 16, 21", "1, 2, 4, 8", "9, 9, 10, 12", "3, 9, 27"], answer: "6, 11, 16, 21",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the pattern rule for the sequence 20, 21, 22, 23 in symbols, using n for the position.",
    answer: "term = n + 19", accept: ["n + 19"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A sequence has the rule term = 12n. Find the term at position 5.",
    answer: "60",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Write the ordered pairs for the sequence 7, 14, 21 at positions 1, 2, 3.",
    answer: "(1, 7), (2, 14), (3, 21)",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A sequence is graphed with points (1, 3), (2, 6), (3, 9). What is the term at position 6?",
    answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the sequence 9, 10, 11, 12, Lee writes the rule \"term = 9n\" because \"the sequence starts at 9.\" Show Lee's rule failing at some position, and write the correct rule.",
    answer: "term = n + 8", accept: ["9n at position 2 gives 18, but the term at position 2 is 10 - the rule fails (at position 3 it gives 27, not 11). The sequence's constant difference is +1, so it belongs to the ADD family: each term is the position + 8 (1 + 8 = 9, 2 + 8 = 10, ...). Correct rule: term = n + 8. Lee used the first term as the multiplier.", "n + 8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A sunflower is 18 cm tall at the end of week 1. It grows exactly 4 cm each week, so its heights are - Week 1: 18 cm, Week 2: 22 cm, Week 3: 26 cm. How tall will it be at the end of week 7?",
    answer: "42 cm", accept: ["42", "42 cm (extend: week 4 -> 30, week 5 -> 34, week 6 -> 38, week 7 -> 42)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A sequence is graphed with points (1, 5), (2, 9), (3, 13), (4, 17). (a) List the terms. (b) State the constant difference. (c) Find the term at position 9.",
    answer: "(a) 5, 9, 13, 17 (b) +4 (c) 37", accept: ["(a) 5, 9, 13, 17. (b) +4. (c) 37 (extend: 21, 25, 29, 33, 37).", "5, 9, 13, 17; +4; 37"],
    hints: ["", "", ""],
  },
];

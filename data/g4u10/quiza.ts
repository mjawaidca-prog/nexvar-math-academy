// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U10-sequences.md (outcome AB-G4-4P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit's quizzes (per source mastery rule): Q8 and Q9.

import type { PracticeItem } from "../u04";

export const G4U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the sequence 6, 11, 16, 21, ___?",
    answer: "26",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write the first five terms of the sequence with initial term 4 and constant change +7.",
    answer: "4, 11, 18, 25, 32",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "In the sequence 5, 10, 20, 40, the constant change is:",
    choices: ["Add 5 each time", "Multiply by 2 each time", "Add 10 each time", "Multiply by 5 each time"], answer: "Multiply by 2 each time",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the Fibonacci sequence 1, 1, 2, 3, 5, ___, 13, what is the missing term?",
    answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The triangular numbers go 1, 3, 6, ___, 15. What is the missing term?",
    answer: "10",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which sequence is an arithmetic sequence?",
    choices: ["2, 6, 18, 54", "9, 13, 17, 21", "1, 2, 4, 7", "3, 5, 9, 17"], answer: "9, 13, 17, 21",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Sara strings beads in bunches that follow a pattern. Bunch 1 has 5 beads, bunch 2 has 9 beads, bunch 3 has 13 beads. How many beads are in bunch 4?",
    answer: "17 beads", accept: ["17"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom builds the first five terms for initial term 6 and constant change +4. He writes: 6, 10, 14, 18, 21. Find Tom's mistake and write the correct first five terms.",
    answer: "6, 10, 14, 18, 22",
    accept: ["Tom's last step added 3 instead of 4 (18 + 3 = 21). The constant change must be the same at every step. Correct: 6, 10, 14, 18, 22.", "6; 10; 14; 18; 22", "6 10 14 18 22"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five terms of the geometric sequence with initial term 4 and multiplier x3.",
    answer: "4, 12, 36, 108, 324", accept: ["4; 12; 36; 108; 324", "4 12 36 108 324"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Nia says: \"3, 5, 7, 9 is a geometric sequence, because each term is bigger than the one before.\" Find Nia's mistake.",
    answer: "It is arithmetic, not geometric - the gaps are a constant +2",
    accept: ["The sequence grows by ADDING 2 each time - constant gaps make it ARITHMETIC. Geometric requires a constant MULTIPLIER; here 5 / 3 is not 2 and the multipliers are not constant. \"Each term is bigger\" describes almost every increasing sequence and proves nothing about type.", "It is arithmetic - the gaps are a constant +2", "Arithmetic, not geometric"],
    hints: ["", "", ""],
  },
];

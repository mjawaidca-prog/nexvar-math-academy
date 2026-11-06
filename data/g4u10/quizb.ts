// Quiz B - parallel retake form
// Transcribed from curriculum/content/G4U10-sequences.md (outcome AB-G4-4P1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit's quizzes (per source mastery rule): Q8 and Q9.

import type { PracticeItem } from "../u04";

export const G4U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the next term in the sequence 40, 34, 28, 22, ___?",
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write the first five terms of the sequence with initial term 30 and constant change: subtract 5 each time.",
    answer: "30, 25, 20, 15, 10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "In the sequence 4, 12, 36, 108, the constant change is:",
    choices: ["Add 8 each time", "Multiply by 3 each time", "Add 24 each time", "Multiply by 4 each time"], answer: "Multiply by 3 each time",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In the Fibonacci sequence 2, 3, 5, 8, ___, 21, what is the missing term?",
    answer: "13",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The square numbers go 1, 4, 9, ___, 25. What is the missing term?",
    answer: "16",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which sequence is a geometric sequence?",
    choices: ["7, 10, 13, 16", "5, 15, 45, 135", "20, 18, 16, 14", "1, 3, 6, 10"], answer: "5, 15, 45, 135",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A bean plant's height is measured each week: week 1: 6 cm, week 2: 10 cm, week 3: 14 cm, week 4: 18 cm. What is the height in week 5?",
    answer: "22 cm", accept: ["22"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana builds the first five terms for initial term 5 and constant change +6. She writes: 5, 11, 17, 23, 30. Find Ana's mistake and write the correct first five terms.",
    answer: "5, 11, 17, 23, 29",
    accept: ["Ana's last step added 7 instead of 6 (23 + 7 = 30). The constant change must be the same at every step. Correct: 5, 11, 17, 23, 29.", "5; 11; 17; 23; 29", "5 11 17 23 29"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the first five terms of the geometric sequence with initial term 6 and multiplier x2.",
    answer: "6, 12, 24, 48, 96", accept: ["6; 12; 24; 48; 96", "6 12 24 48 96"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Omar says: \"10, 20, 30, 40 is a geometric sequence, because the terms keep growing by the same amount of tens.\" Find Omar's mistake.",
    answer: "It is arithmetic, not geometric - the gaps are a constant +10",
    accept: ["\"Growing by the same amount\" is exactly the ARITHMETIC test - the gaps here are a constant +10, so the sequence is arithmetic. Geometric requires a constant multiplier; 20 / 10 = 2 but 30 / 20 is not 2. Omar used the arithmetic evidence to claim the geometric label.", "It is arithmetic - growing by the same amount (+10) is the arithmetic test", "Arithmetic, not geometric"],
    hints: ["", "", ""],
  },
];

// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U07-equality-equations.md (outcome AB-G3-3A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U07_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is this equation true or false? 8 + 6 = 9 + 4",
    answer: "False", accept: ["false"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the missing number: 7 + □ = 6 + 9",
    answer: "8", accept: ["□ = 8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Rewrite this equation with the sides swapped: 18 = 9 + 9",
    answer: "9 + 9 = 18",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write the equation: \"Five times three is the same as twenty-one minus six.\"",
    answer: "5 x 3 = 21 - 6", accept: ["21 - 6 = 5 x 3"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which equation is true?",
    choices: ["7 + 6 = 14", "22 - 8 = 13", "4 x 5 = 20", "11 + 5 = 17"], answer: "4 x 5 = 20",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A balance is level with 2 x □ on the left pan and 16 on the right pan. What is □?",
    choices: ["8", "14", "18", "32"], answer: "8",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Some eggs were packed into boxes of 6, filling exactly 4 boxes. How many eggs were packed? Write an equation and solve it.",
    answer: "24", accept: ["□ / 6 = 4, so □ = 24 eggs", "24 eggs"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve 15 = □ + 7, Zoe added: 15 + 7 = 22, and said □ = 22. Find Zoe's error and solve correctly.",
    answer: "Zoe added instead of undoing the +7 by subtracting; □ = 8; check: 8 + 7 = 15", accept: ["She should have subtracted; □ = 8", "□ = 8; check: 8 + 7 = 15"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve: 12 = □ - 6",
    answer: "18", accept: ["□ = 18"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and check",
    question: "Solve □ / 3 = 9. A check puts your answer back in place of □ to test the equation.",
    answer: "27", accept: ["□ = 27. Check: 27 / 3 = 9.", "□ = 27"],
    hints: ["", "", ""],
  },
];

// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U07-equality-equations.md (outcome AB-G4-4A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U07_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the value of 3 + 4 x 5.",
    answer: "23",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Build an expression that uses multiplication and has value 20.",
    answer: "4 x 5", accept: ["2 x 10", "20 x 1", "Any multiplication expression whose value is 20"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which expression has the same value as 6 x 3?",
    choices: ["25 - 7", "20 - 4", "9 + 8", "40 / 4"], answer: "25 - 7",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write an equation for: \"A number plus 8 is 21.\" Use n for the unknown.",
    answer: "n + 8 = 21",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Start with the true equation 9 + 3 = 12. You add 5 to the RIGHT side. What must happen to the left side to keep the equation true, and what is the new equation?",
    answer: "Add 5 to the left side too: 14 + 3 = 17",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Solve n + 11 = 26.",
    answer: "n = 15",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve n x 6 = 42.",
    answer: "n = 7",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tia solves n + 6 = 19 by ADDING 6 to both sides and announces n = 25. Show that her answer fails the check, explain her mistake, and solve the equation correctly.",
    answer: "n = 13", accept: ["Check Tia: 25 + 6 = 31, not 19 - her answer is wrong. She repeated the operation instead of undoing it: + 6 is undone by subtracting 6. Correct: subtract 6 from both sides - n = 13. Check: 13 + 6 = 19."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Ben had some trading cards. He gave away 12 cards. Now he has 29 cards. How many cards did Ben start with? Write the equation and solve it.",
    answer: "n = 41 cards", accept: ["n - 12 = 29, so n = 41 cards", "41"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve n / 6 = 8 and check your answer by putting it back into the original equation.",
    answer: "n = 48", accept: ["Multiply both sides by 6: n = 48. Check: 48 / 6 = 8."],
    hints: ["", "", ""],
  },
];

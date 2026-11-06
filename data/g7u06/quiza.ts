// Quiz A - first attempt form
// Transcribed from curriculum/content/G7U06-QUIZ-A-and-B.md (outcomes G7-PR3 + PR4 + PR5 + PR6 + PR7)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit: Q8 and Q10.

import type { PracticeItem } from "../u04";

export const G7U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 5n + 3 = 28 an expression or an equation? Say why.",
    answer: "An equation - it has an equals sign claiming 5n + 3 has the same value as 28",
    accept: ["An equation", "Equation - it has an equals sign", "An equation, because it has an equals sign"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Evaluate 6x - 4 when x = 5.",
    answer: "26",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an expression?",
    choices: ["3k = 15", "3k - 15", "15 = 3k", "3k + 1 = 16"], answer: "3k - 15",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "To solve x - 8 = 10 while preserving equality, you should:",
    choices: ["Subtract 8 from both sides", "Add 8 to both sides", "Add 10 to both sides", "Divide both sides by 8"],
    answer: "Add 8 to both sides",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve x + 6 = -3.",
    answer: "x = -9", accept: ["x=-9", "-9"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "After rising 9°C, the temperature is -1°C. What was the temperature before the rise? Model with an equation and solve it.",
    answer: "-10°C", accept: ["-10", "t = -10", "t = -10°C"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve 6x = 54.",
    answer: "x = 9", accept: ["x=9", "9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - one-step equation",
    question: "Solve x/7 = 8 and verify your solution by substitution.",
    answer: "x = 56. Verification: 56/7 = 8",
    accept: ["x = 56", "56", "x = 56; 56/7 = 8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve 3x + 4 = 25.",
    answer: "x = 7", accept: ["x=7", "7"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-step equation",
    question: "Solve 4x + 7 = 39 and verify your solution by substitution.",
    answer: "x = 8. Verification: 4(8) + 7 = 39",
    accept: ["x = 8", "8", "x = 8; 4(8) + 7 = 39"],
    hints: ["", "", ""],
  },
];

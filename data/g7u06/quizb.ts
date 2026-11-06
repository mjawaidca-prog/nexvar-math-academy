// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G7U06-QUIZ-A-and-B.md (outcomes G7-PR3 + PR4 + PR5 + PR6 + PR7)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit: Q8 and Q10.

import type { PracticeItem } from "../u04";

export const G7U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 28 = 4n + 4 an expression or an equation? Say why.",
    answer: "An equation - it has an equals sign claiming 28 has the same value as 4n + 4",
    accept: ["An equation", "Equation - it has an equals sign", "An equation, because it has an equals sign"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Evaluate 5y + 7 when y = 4.",
    answer: "27",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is an expression?",
    choices: ["2m + 9", "2m = 18", "18 = 2m", "2m + 9 = 18"], answer: "2m + 9",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "To solve 5x = 30 while preserving equality, you should:",
    choices: ["Add 5 to both sides", "Subtract 5 from both sides", "Divide both sides by 5", "Multiply both sides by 5"],
    answer: "Divide both sides by 5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Solve x + 4 = -7.",
    answer: "x = -11", accept: ["x=-11", "-11"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "After rising 12 m, a submarine sits at -3 m (3 m below the surface). At what depth did it start? Model with an equation and solve it.",
    answer: "-15 m", accept: ["-15", "s = -15", "s = -15 m"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve 8k = 72.",
    answer: "k = 9", accept: ["k=9", "9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - one-step equation",
    question: "Solve x/6 = 9 and verify your solution by substitution.",
    answer: "x = 54. Verification: 54/6 = 9",
    accept: ["x = 54", "54", "x = 54; 54/6 = 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Solve 5n + 3 = 33.",
    answer: "n = 6", accept: ["n=6", "6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-step equation",
    question: "Solve 6x + 5 = 47 and verify your solution by substitution.",
    answer: "x = 7. Verification: 6(7) + 5 = 47",
    accept: ["x = 7", "7", "x = 7; 6(7) + 5 = 47"],
    hints: ["", "", ""],
  },
];

// Quiz B - parallel form
// ON G5 C2.4 "solve inequalities that involve one operation and whole
// numbers up to 50, and verify and graph the solutions."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: x + 23 < 48",
    choices: ["x < 25", "x < 71", "x > 25"],
    answer: "x < 25",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve: x - 18 > 14. Write your answer like this: x > ?",
    answer: "x > 32", accept: ["x>32"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Solve: 5x <= 40",
    choices: ["x <= 8", "x <= 35", "x <= 200"],
    answer: "x <= 8",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve: x/2 > 11. Write your answer like this: x > ?",
    answer: "x > 22", accept: ["x>22"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Is 25 a solution of x + 9 <= 34?",
    choices: ["Yes", "No"],
    answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "How is x <= 28 graphed on a number line?",
    choices: [
      "A closed circle at 28 with a ray pointing left",
      "An open circle at 28 with a ray pointing left",
      "A closed circle at 28 with a ray pointing right",
    ],
    answer: "A closed circle at 28 with a ray pointing left",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve: 3x > 39. Write your answer like this: x > ?",
    answer: "x > 13", accept: ["x>13"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Solve: x + 19 > 44. Write your answer like this: x > ?",
    answer: "x > 25", accept: ["x>25"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Solve: x/4 < 8",
    choices: ["x < 32", "x < 4", "x > 32"],
    answer: "x < 32",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Lena says: '12 is a solution of 2x < 24, because 2 x 12 = 24.' Is Lena correct?",
    choices: [
      "Yes, she is correct",
      "No - 24 is not less than 24, so 12 is not a solution",
    ],
    answer: "No - 24 is not less than 24, so 12 is not a solution",
    hints: ["", "", ""],
  },
];

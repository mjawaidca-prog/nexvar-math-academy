// Quiz A - first attempt form
// ON G5 C2.4 "solve inequalities that involve one operation and whole
// numbers up to 50, and verify and graph the solutions."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: x + 16 < 45",
    choices: ["x < 29", "x < 61", "x > 29"],
    answer: "x < 29",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve: x - 22 > 15. Write your answer like this: x > ?",
    answer: "x > 37", accept: ["x>37"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Solve: 4x >= 44",
    choices: ["x >= 11", "x >= 40", "x >= 176"],
    answer: "x >= 11",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve: x/5 < 7. Write your answer like this: x < ?",
    answer: "x < 35", accept: ["x<35"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Is 30 a solution of x - 14 > 16?",
    choices: ["Yes", "No"],
    answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "How is x > 21 graphed on a number line?",
    choices: [
      "An open circle at 21 with a ray pointing right",
      "A closed circle at 21 with a ray pointing right",
      "An open circle at 21 with a ray pointing left",
    ],
    answer: "An open circle at 21 with a ray pointing right",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve: 6x <= 48. Write your answer like this: x <= ?",
    answer: "x <= 8", accept: ["x<=8"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Solve: x + 31 > 49. Write your answer like this: x > ?",
    answer: "x > 18", accept: ["x>18"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Solve: x/6 >= 5",
    choices: ["x >= 30", "x >= 11", "x <= 30"],
    answer: "x >= 30",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Omar says: '9 is a solution of x/3 >= 3, because 9/3 = 3 and the sign includes equal to.' Is Omar correct?",
    choices: [
      "Yes - 3 >= 3 is true, so 9 is a solution",
      "No - the boundary number is never a solution",
    ],
    answer: "Yes - 3 >= 3 is true, so 9 is a solution",
    hints: ["", "", ""],
  },
];

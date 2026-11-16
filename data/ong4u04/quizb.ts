// Quiz B - parallel form
// ON G4 B1.6, C2.3.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward by sixths: 0, 1/6, 2/6, 3/6, 4/6, ___. What number comes next?",
    answer: "5/6", accept: ["five sixths"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Count forward by tenths: 1, 1 1/10, 1 2/10, ___. What number comes next?",
    choices: ["1 3/10", "1 2/10", "2"],
    answer: "1 3/10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve: x - 2 > 5. Write your answer like this: x > ?",
    answer: "x > 7", accept: ["x>7"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Is 6 a solution of x - 3 > 4?",
    choices: ["Yes", "No"],
    answer: "No",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Count backward by thirds: 3, 2 2/3, 2 1/3, ___. What number comes next?",
    answer: "2", accept: ["2 wholes", "6/3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "How is x >= 4 graphed on a number line?",
    choices: [
      "A closed circle at 4 with an arrow pointing right",
      "An open circle at 4 with an arrow pointing right",
      "A closed circle at 4 with an arrow pointing left",
    ],
    answer: "A closed circle at 4 with an arrow pointing right",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve: x + 9 > 16. Write your answer like this: x > ?",
    answer: "x > 7", accept: ["x>7"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Count forward by tenths: 0, 1/10, 2/10, 3/10, 4/10, 5/10, 6/10, 7/10, ___. What number comes next?",
    answer: "8/10", accept: ["4/5", "0.8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Solve: n - 7 > 8",
    choices: ["n > 15", "n > 1", "n < 15"],
    answer: "n > 15",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Kim says: '5 is a solution of x - 4 > 1, because 5 - 4 = 1.' Is Kim correct?",
    choices: [
      "Yes, she is correct",
      "No - 1 is not greater than 1, so 5 is not a solution",
    ],
    answer: "No - 1 is not greater than 1, so 5 is not a solution",
    hints: ["", "", ""],
  },
];

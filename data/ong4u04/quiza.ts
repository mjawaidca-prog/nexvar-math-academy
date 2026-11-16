// Quiz A - first attempt form
// ON G4 B1.6, C2.3.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward by fourths: 0, 1/4, 2/4, 3/4, ___. What number comes next?",
    answer: "1", accept: ["1 whole", "4/4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Count forward by fifths: 1, 1 1/5, 1 2/5, ___. What number comes next?",
    choices: ["1 3/5", "1 2/5", "2"],
    answer: "1 3/5",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Solve: x + 3 < 8. Write your answer like this: x < ?",
    answer: "x < 5", accept: ["x<5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Is 5 a solution of x + 4 < 10?",
    choices: ["Yes", "No"],
    answer: "Yes",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Count backward by halves: 4, 3 1/2, 3, ___. What number comes next?",
    answer: "2 1/2", accept: ["5/2", "2.5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "How is x < 6 graphed on a number line?",
    choices: [
      "An open circle at 6 with an arrow pointing left",
      "A closed circle at 6 with an arrow pointing left",
      "An open circle at 6 with an arrow pointing right",
    ],
    answer: "An open circle at 6 with an arrow pointing left",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve: x - 6 <= 9. Write your answer like this: x <= ?",
    answer: "x <= 15", accept: ["x<=15"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Count forward by eighths: 1/8, 2/8, 3/8, 4/8, ___. What number comes next?",
    answer: "5/8", accept: ["0.625"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Solve: x + 11 < 19",
    choices: ["x < 8", "x < 30", "x > 8"],
    answer: "x < 8",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Jo says: '6 is a solution of x + 8 < 14, because 6 + 8 = 14.' Is Jo correct?",
    choices: [
      "Yes, she is correct",
      "No - 14 is not less than 14, so 6 is not a solution",
    ],
    answer: "No - 14 is not less than 14, so 6 is not a solution",
    hints: ["", "", ""],
  },
];

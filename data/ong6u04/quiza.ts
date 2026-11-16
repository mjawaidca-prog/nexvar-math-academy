// Quiz A - first attempt form
// ON G6 C2.4 inequalities + B2.8/B2.10 division completion.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG6U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: 2x + 7 < 19",
    choices: ["x < 6", "x < 13", "x > 6"],
    answer: "x < 6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve: 4x - 3 <= 21",
    answer: "x <= 6", accept: ["x<=6", "x <=6"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which value is a solution of 3x + 4 > 19?",
    choices: ["4", "5", "6"],
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute: 132 / 0.6",
    answer: "220", accept: ["220"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Compute: 7 / (1/2)",
    answer: "14", accept: ["14"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Compute: 225 / 0.5",
    choices: ["112.5", "450", "45"],
    answer: "450",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute: 6 / (2/3)",
    answer: "9", accept: ["9"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "Solve: 5x - 6 >= 24",
    answer: "x >= 6", accept: ["x>=6", "x >=6"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute: 10 / (2/5)",
    answer: "25", accept: ["25"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Compute: 168 / 0.4. (b) Compute: 8 / (1/4).",
    answer: "(a) 420 (b) 32", accept: ["420; 32", "420 and 32", "(a) 420 (b) 32"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

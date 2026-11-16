// Quiz B - parallel retake form
// ON G6 C2.4 inequalities + B2.8/B2.10 division completion.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG6U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Solve: 3x + 4 < 22",
    choices: ["x < 6", "x < 9", "x > 6"],
    answer: "x < 6",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Solve: 2x - 5 <= 15",
    answer: "x <= 10", accept: ["x<=10", "x <=10"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which value is a solution of 5x + 1 > 21?",
    choices: ["3", "4", "5"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Compute: 144 / 0.8",
    answer: "180", accept: ["180"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Compute: 9 / (1/3)",
    answer: "27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Compute: 135 / 0.5",
    choices: ["67.5", "270", "27"],
    answer: "270",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Compute: 10 / (2/3)",
    answer: "15", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "Solve: 3x + 8 >= 29",
    answer: "x >= 7", accept: ["x>=7", "x >=7"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute: 14 / (2/7)",
    answer: "49", accept: ["49"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Compute: 252 / 0.7. (b) Compute: 6 / (1/6).",
    answer: "(a) 360 (b) 36", accept: ["360; 36", "360 and 36", "(a) 360 (b) 36"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

// Quiz B - parallel retake form
// ON G8 B1.4 percents beyond 100% and below 1%.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG8U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Write 175% as a decimal.",
    choices: ["0.175", "1.75", "17.5"],
    answer: "1.75",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 0.3% as a decimal.",
    answer: "0.003", accept: ["0.003"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Compute: 250% of 70",
    answer: "175", accept: ["175"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Write 0.2% as a fraction in lowest terms.",
    choices: ["1/50", "1/500", "1/5"],
    answer: "1/500",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Compute: 110% of 400",
    answer: "440", accept: ["440"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Compute: 0.7% of 600",
    answer: "4.2", accept: ["4.2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is the largest value?",
    choices: ["1.15", "108%", "1.09"],
    answer: "1.15",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "Compute: 500% of 48",
    answer: "240", accept: ["240"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute: 0.05% of 4000",
    answer: "2", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Write 260% as a decimal. (b) Write 0.15% as a decimal.",
    answer: "(a) 2.6 (b) 0.0015", accept: ["2.6; 0.0015", "2.6 and 0.0015", "(a) 2.6 (b) 0.0015"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

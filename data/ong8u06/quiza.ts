// Quiz A - first attempt form
// ON G8 B1.4 percents beyond 100% and below 1%.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ONG8U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Write 225% as a decimal.",
    choices: ["0.225", "2.25", "22.5"],
    answer: "2.25",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 0.6% as a decimal.",
    answer: "0.006", accept: ["0.006"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Compute: 150% of 90",
    answer: "135", accept: ["135"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Write 0.5% as a fraction in lowest terms.",
    choices: ["1/20", "1/200", "1/50"],
    answer: "1/200",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Compute: 200% of 175",
    answer: "350", accept: ["350"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Compute: 0.4% of 800",
    answer: "3.2", accept: ["3.2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is the smallest value?",
    choices: ["1.02", "98%", "0.99"],
    answer: "98%",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "Compute: 400% of 65",
    answer: "260", accept: ["260"],
    gate: true, gateLabel: "Gate - computed value",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Compute: 0.2% of 1500",
    answer: "3", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "(a) Write 320% as a decimal. (b) Write 0.9% as a decimal.",
    answer: "(a) 3.2 (b) 0.009", accept: ["3.2; 0.009", "3.2 and 0.009", "(a) 3.2 (b) 0.009"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["", "", ""],
  },
];

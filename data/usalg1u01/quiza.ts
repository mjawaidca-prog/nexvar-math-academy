// Quiz A - first attempt form
// Algebra I HSF-LE, HSA-SSE.B.3c, HSF-IF.C.7e
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pattern starts 5, 15, 45, 135. What is the next value?",
    answer: "405", accept: ["405"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A table shows x = 0, 1, 2, 3 with y = 12, 19, 26, 33. Which statement is correct?",
    choices: ["Exponential - it multiplies by 7 each time", "Linear - it adds 7 each time", "Exponential - it adds 7 each time", "Linear - it multiplies by 7 each time"], answer: "Linear - it adds 7 each time",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A quantity grows by 7% per period. What is its growth factor?",
    answer: "1.07", accept: ["1.07"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use f(x) = 400(1.05)^x. What is f(2)?",
    answer: "$441", accept: ["441", "441 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which function models exponential decay?",
    choices: ["f(x) = 900(1.15)^x", "f(x) = 900 + 15x", "f(x) = 900(0.85)^x", "f(x) = 900(1.00)^x"], answer: "f(x) = 900(0.85)^x",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is the value of (1/2)^x when x = 4?",
    answer: "1/16", accept: ["0.0625", "(1/16)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is the equation of the horizontal asymptote of y = 5^x?",
    choices: ["x = 0", "y = 1", "y = 5", "y = 0"], answer: "y = 0",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"$1,000 decaying by 5% in one year becomes $1,050, because 5% of 1,000 is 50.\" Find Ben's mistake: what is the correct value after 1 year?",
    answer: "$950", accept: ["950", "950 dollars", "Ben added instead of decaying. The correct value is 1,000 x 0.95 = $950."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the value of 2^x when x = 5?",
    answer: "32", accept: ["32"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Use f(x) = 200(1.10)^x. What is f(2)? (b) What is the equation of the horizontal asymptote of y = 2^x?",
    answer: "(a) $242 (b) y = 0", accept: ["242; y = 0", "(a) 242 (b) y=0", "$242 and y = 0"],
    hints: ["", "", ""],
  },
];

// Quiz B - parallel retake form
// Algebra I HSF-LE, HSA-SSE.B.3c, HSF-IF.C.7e
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pattern starts 3, 9, 27, 81. What is the next value?",
    answer: "243", accept: ["243"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A table shows x = 0, 1, 2, 3 with y = 50, 41, 32, 23. Which statement is correct?",
    choices: ["Exponential - it multiplies by 9 each time", "Linear - it subtracts 9 each time", "Exponential - it subtracts 9 each time", "Linear - it multiplies by 9 each time"], answer: "Linear - it subtracts 9 each time",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A quantity decays by 12% per period. What is its decay factor?",
    answer: "0.88", accept: ["0.88"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Use f(x) = 600(0.90)^x. What is f(2)?",
    answer: "$486", accept: ["486", "486 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which function models exponential growth?",
    choices: ["f(x) = 250(0.75)^x", "f(x) = 250 - 25x", "f(x) = 250(1.25)^x", "f(x) = 250(1.00)^x"], answer: "f(x) = 250(1.25)^x",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "What is the value of 3^x when x = 3?",
    answer: "27", accept: ["27"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What is the range of y = 4^x?",
    choices: ["All real numbers", "All values less than 0", "All values greater than 0", "Only the whole numbers 1, 4, 16, 64"], answer: "All values greater than 0",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava says: \"The table 6, 12, 24, 48 is linear, because each value is bigger than the one before.\" Is Ava's classification correct? Answer with the correct classification: linear or exponential?",
    answer: "Exponential", accept: ["exponential", "Exponential - each value is multiplied by 2, a constant ratio"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the value of (1/2)^x when x = 2?",
    answer: "1/4", accept: ["0.25", "(1/4)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Use f(x) = 1,000(1.02)^x. What is f(2)? (b) What is the initial value in g(x) = 850(1.06)^x?",
    answer: "(a) $1,040.40 (b) $850", accept: ["1040.40; 850", "(a) 1040.40 (b) 850", "$1,040.40 and $850"],
    hints: ["", "", ""],
  },
];

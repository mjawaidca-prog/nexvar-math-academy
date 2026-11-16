// Quiz A - first attempt form
// ON MPM2D Quadratic Relations II (A2.3-A4.2).
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONMPMU02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "If a quadratic has the factor (x - 7), then one of its zeros is...",
    choices: ["7", "-7", "0"],
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What are the zeros of y = (x - 2)(x + 9)? Give both values.",
    answer: "2 and -9", accept: ["2, -9", "-9 and 2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Write y = x^2 + 4x + 1 in vertex form by completing the square.",
    answer: "y = (x + 2)^2 - 3", accept: ["y=(x+2)^2-3", "(x + 2)^2 - 3"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Solve x^2 - 9x + 20 = 0 using the quadratic formula. Give both solutions.",
    answer: "5 and 4", accept: ["5, 4", "4 and 5"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the maximum value of y = -(x - 3)^2 + 10?",
    answer: "10", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has discriminant -7. Its roots are...",
    choices: ["Non-real - the graph never crosses the x-axis", "Two different real numbers", "One repeated real number"],
    answer: "Non-real - the graph never crosses the x-axis",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A parabola has vertex (2, 1) and passes through (0, 5). Its equation is y = a(x - 2)^2 + 1. Find a.",
    answer: "1", accept: ["1", "a = 1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam completes the square and writes x^2 + 6x + 2 = (x + 3)^2 + 2. (a) Is he right? Answer yes or no. (b) Write the correct vertex form of y = x^2 + 6x + 2.",
    answer: "(a) No (b) y = (x + 3)^2 - 7",
    accept: ["No; y = (x + 3)^2 - 7", "(a) No (b) (x + 3)^2 - 7", "no - (x + 3)^2 - 7"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A ball has height h = -5t^2 + 20t metres after t seconds. What is its height after 1 second?",
    answer: "15 m", accept: ["15", "15 metres"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A ball has height h = -2t^2 + 16t metres after t seconds. (a) After how many seconds does it reach its maximum height? (b) What is the maximum height?",
    answer: "(a) 4 s (b) 32 m",
    accept: ["4 s; 32 m", "(a) 4 (b) 32", "4 seconds and 32 metres"],
    hints: ["", "", ""],
  },
];

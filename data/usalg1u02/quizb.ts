// Quiz B - parallel retake form
// Algebra I HSF-IF.C.7a, HSA-SSE.B.3b, HSF-IF.C.8a, HSA-REI.B.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is f(-2) for f(x) = x^2 + 3x + 2?",
    answer: "0", accept: ["0"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the equation of the axis of symmetry of y = x^2 - 10x + 9?",
    choices: ["x = -5", "x = 5", "x = 10", "x = -10"], answer: "x = 5",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What constant completes the square for x^2 - 18x + ___?",
    answer: "81", accept: ["81"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "What is the minimum value of y = (x + 6)^2 - 3?",
    choices: ["6", "3", "-6", "-3"], answer: "-3",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the discriminant of 2x^2 + 3x + 1 = 0?",
    answer: "1", accept: ["1"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has discriminant 0. How many real solutions does it have?",
    choices: ["No real solutions", "One repeated real solution", "Two real solutions", "Infinitely many real solutions"], answer: "One repeated real solution",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve x^2 + 8x + 15 = 0 with the quadratic formula. What is the larger solution?",
    answer: "-3", accept: ["-3", "x = -3"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen writes: \"x^2 + 12x + 20 = (x + 6)^2 + 20.\" Find Owen's mistake: what is the correct vertex form?",
    answer: "(x + 6)^2 - 16", accept: ["(x+6)^2-16", "(x + 6)^2 - 16"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the y-intercept of y = x^2 - 7x + 12? (Evaluate at x = 0.)",
    answer: "12", accept: ["12", "(0, 12)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rewrite x^2 - 4x + 7 in vertex form. (b) What is its minimum value?",
    answer: "(a) (x - 2)^2 + 3 (b) 3", accept: ["(x - 2)^2 + 3; 3", "(x-2)^2+3 and 3", "Vertex form (x - 2)^2 + 3, minimum value 3"],
    hints: ["", "", ""],
  },
];

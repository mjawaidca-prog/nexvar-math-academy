// Quiz A - first attempt form
// Algebra I HSF-IF.C.7a, HSA-SSE.B.3b, HSF-IF.C.8a, HSA-REI.B.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is f(3) for f(x) = x^2 - 2x + 1?",
    answer: "4", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "What is the vertex of y = (x - 4)^2 + 5?",
    choices: ["(-4, 5)", "(4, -5)", "(4, 5)", "(5, 4)"], answer: "(4, 5)",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "What constant completes the square for x^2 + 14x + ___?",
    answer: "49", accept: ["49"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "What is the vertex form of x^2 + 10x + 30?",
    choices: ["(x + 5)^2 - 5", "(x + 5)^2 + 5", "(x - 5)^2 + 5", "(x + 10)^2 + 30"], answer: "(x + 5)^2 + 5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What is the discriminant of x^2 - 3x + 2 = 0?",
    answer: "1", accept: ["1"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has a negative discriminant. How many real solutions does it have?",
    choices: ["Two real solutions", "One repeated real solution", "No real solutions", "Three real solutions"], answer: "No real solutions",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Solve x^2 - 9x + 20 = 0 with the quadratic formula. What is the larger solution?",
    answer: "5", accept: ["5", "x = 5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"The vertex of y = x^2 - 8x + 15 is (4, 1).\" Find Mia's mistake: what is the correct y-coordinate of the vertex?",
    answer: "-1", accept: ["-1", "The vertex is (4, -1): 16 - 32 + 15 = -1"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "What is the equation of the axis of symmetry of y = x^2 + 12x + 20?",
    answer: "x = -6", accept: ["x=-6", "-6"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For x^2 - 11x + 30 = 0: (a) What is the discriminant? (b) What is the smaller solution?",
    answer: "(a) 1 (b) 5", accept: ["1; 5", "(a) 1 (b) 5", "Discriminant 1, smaller solution 5"],
    hints: ["", "", ""],
  },
];

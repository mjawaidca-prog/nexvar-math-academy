// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G9U03-polynomials.md (outcome AB-G9-9A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the polynomial -x^3 + 4x - 7: state its degree, and state the coefficient of x^3.",
    answer: "Degree 3; coefficient of x^3 is -1", accept: ["3; -1"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Simplify (2x^2 - 3x + 1) + (5x^2 + x - 4).",
    answer: "7x^2 - 2x - 3",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify (9x^2 + x - 5) - (3x^2 - 4x + 2).",
    answer: "6x^2 + 5x - 7",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Expand -2x(x^2 + 3x - 5).",
    answer: "-2x^3 - 6x^2 + 10x",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Expand (x - 2)(x + 7).",
    answer: "x^2 + 5x - 14",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Factor 14x^3 + 7x^2 completely.",
    answer: "7x^2(2x + 1)",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Factor x^2 - 3x - 18.",
    answer: "(x - 6)(x + 3)", accept: ["(x + 3)(x - 6)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student expands (x + 4)^2 and writes x^2 + 16. Find the mistake and give the correct expansion.",
    answer: "x^2 + 8x + 16",
    accept: ["x^2 + 8x + 16", "The student squared each term separately and deleted the middle term. (x + 4)^2 = (x + 4)(x + 4) has four cells: x^2, 4x, 4x, 16. Correct expansion: x^2 + 8x + 16."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Factor 16x^2 - 1.",
    answer: "(4x - 1)(4x + 1)", accept: ["(4x + 1)(4x - 1)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor x^2 - 6x + 8 completely.",
    answer: "(x - 2)(x - 4)",
    accept: ["(x - 4)(x - 2)", "(x - 2)(x - 4)"],
    hints: ["", "", ""],
  },
];

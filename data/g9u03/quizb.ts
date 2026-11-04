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
      "Ana factors x^2 + 7x + 10 as (x + 5)(x + 7). Expand her answer to check it, find her mistake, and give the correct factorization.",
    answer: "Ana's expansion: (x + 5)(x + 7) = x^2 + 12x + 35, which is not x^2 + 7x + 10. Her pair multiplies to 35, not 10 - she used the x-coefficient 7 as one of her constants instead of finding a pair for the constant 10. The pair must multiply to 10 AND add to 7: 2 and 5. Correct factorization: (x + 2)(x + 5).",
    accept: ["(x + 2)(x + 5)", "(x + 5)(x + 2)"],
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
    question: "Factor x^2 - 6x + 8 completely, and justify your factorization by expanding it.",
    answer: "(x - 2)(x - 4). Justification by expansion: (x - 2)(x - 4) = x^2 - 4x - 2x + 8 = x^2 - 6x + 8 - the original is recovered.",
    accept: ["(x - 2)(x - 4)", "(x - 4)(x - 2)"],
    hints: ["", "", ""],
  },
];

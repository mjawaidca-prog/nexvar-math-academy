// Quiz A - first attempt form
// Transcribed from curriculum/content/G9U03-polynomials.md (outcome AB-G9-9A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G9U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the polynomial 3x^2 - 5x + 2: state its degree, and state the coefficient of x.",
    answer: "Degree 2; coefficient of x is -5", accept: ["2; -5"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Simplify (4x^2 + x - 3) + (x^2 + 3x + 5).",
    answer: "5x^2 + 4x + 2",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Simplify (7x^2 - 2x + 3) - (4x^2 + x - 1).",
    answer: "3x^2 - 3x + 4",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Expand 3x(2x^2 - x + 4).",
    answer: "6x^3 - 3x^2 + 12x",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Expand (x + 4)(x - 3).",
    answer: "x^2 + x - 12",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Factor 9x^2 - 6x completely.",
    answer: "3x(3x - 2)",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Factor x^2 + 5x + 6.",
    answer: "(x + 2)(x + 3)", accept: ["(x + 3)(x + 2)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ren expands (x + 2)^2 and writes x^2 + 4. Find Ren's mistake and give the correct expansion.",
    answer: "Ren squared each term separately and deleted the middle term. (x + 2)^2 = (x + 2)(x + 2) has four cells: x^2, 2x, 2x, 4. Correct expansion: x^2 + 4x + 4.",
    accept: ["x^2 + 4x + 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Factor x^2 - 81.",
    answer: "(x - 9)(x + 9)", accept: ["(x + 9)(x - 9)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor x^2 + 2x - 35 completely, and justify your factorization by expanding it.",
    answer: "(x + 7)(x - 5). Justification by expansion: (x + 7)(x - 5) = x^2 - 5x + 7x - 35 = x^2 + 2x - 35 - the original is recovered.",
    accept: ["(x + 7)(x - 5)", "(x - 5)(x + 7)"],
    hints: ["", "", ""],
  },
];

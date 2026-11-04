// Quiz A - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Expand 4x(2x^2 - 3x + 5).", answer: "8x^3 - 12x^2 + 20x", hints: ["", "", ""] },
  { n: 2, type: "short", question: "Expand (x + 5)(x - 3).", answer: "x^2 + 2x - 15", hints: ["", "", ""] },
  { n: 3, type: "short", question: "Expand (x + 2)(x^2 - 4x + 1).", answer: "x^3 - 2x^2 - 7x + 2", hints: ["", "", ""] },
  {
    n: 4, type: "mc",
    question: "Which is the FULLY factored form of 12x^3 + 18x^2?",
    choices: ["6x^2(2x + 3)", "6x(2x^2 + 3x)", "3x^2(4x + 6)", "2x^2(6x + 9)"], answer: "6x^2(2x + 3)",
    hints: ["", "", ""],
  },
  { n: 5, type: "short", question: "Factor x^2 - 6x - 16 completely.", answer: "(x - 8)(x + 2)", hints: ["", "", ""] },
  { n: 6, type: "short", question: "Factor 3x^2 + 11x + 6 completely.", answer: "(3x + 2)(x + 3)", hints: ["", "", ""] },
  { n: 7, type: "short", question: "Factor 25x^2 - 4 completely.", answer: "(5x - 2)(5x + 2)", hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben factored x^2 - 5x - 14 as (x - 7)(x - 2). Expand Ben's answer, explain his error, and give the correct factorization.",
    answer: "Ben's form expands to x^2 - 9x + 14 - both the middle coefficient (-9, not -5) and the constant (+14, not -14) are wrong. With c = -14 < 0 the constants must have opposite signs. Correct: (x - 7)(x + 2) (pair -7, +2: product -14, sum -5).",
    accept: ["(x - 7)(x + 2)"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "A rectangular poster has area x^2 + 9x + 18. Find expressions for its length and width.", answer: "(x + 3) and (x + 6)", accept: ["(x + 3)(x + 6)"], hints: ["", "", ""] },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 4x^2 + 14x + 6 completely, and verify by expanding your factorization.",
    answer: "2(2x + 1)(x + 3). Verification: (2x + 1)(x + 3) = 2x^2 + 7x + 3; x 2 = 4x^2 + 14x + 6.",
    accept: ["2(2x + 1)(x + 3)"],
    hints: ["", "", ""],
  },
];

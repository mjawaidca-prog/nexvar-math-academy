// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Expand 3a(4a^2 + a - 2).", answer: "12a^3 + 3a^2 - 6a", hints: ["", "", ""] },
  { n: 2, type: "short", question: "Expand (x - 4)(x - 6).", answer: "x^2 - 10x + 24", hints: ["", "", ""] },
  { n: 3, type: "short", question: "Expand (x - 1)(x^2 + 3x + 5).", answer: "x^3 + 2x^2 + 2x - 5", hints: ["", "", ""] },
  {
    n: 4, type: "mc",
    question: "Which is the FULLY factored form of 20x^2 - 30x?",
    choices: ["10x(2x - 3)", "5x(4x - 6)", "10(2x^2 - 3x)", "2x(10x - 15)"], answer: "10x(2x - 3)",
    hints: ["", "", ""],
  },
  { n: 5, type: "short", question: "Factor x^2 + 3x - 28 completely.", answer: "(x + 7)(x - 4)", hints: ["", "", ""] },
  { n: 6, type: "short", question: "Factor 2x^2 - 7x + 3 completely.", answer: "(2x - 1)(x - 3)", hints: ["", "", ""] },
  { n: 7, type: "short", question: "Factor 16x^2 - 81 completely.", answer: "(4x - 9)(4x + 9)", hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar factored x^2 - 2x - 15 as (x + 3)(x + 5). Expand Omar's answer, explain his error, and give the correct factorization.",
    answer: "Omar's form expands to x^2 + 8x + 15 - both the middle coefficient (+8, not -2) and the constant (+15, not -15) are wrong. With c = -15 < 0 the constants must have opposite signs. Correct: (x - 5)(x + 3) (pair -5, +3: product -15, sum -2).",
    accept: ["(x - 5)(x + 3)"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "A rectangular garden has area 5x^2 + 16x + 3. Find expressions for its length and width.", answer: "(5x + 1) and (x + 3)", accept: ["(5x + 1)(x + 3)"], hints: ["", "", ""] },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 6x^2 + 21x + 15 completely, and verify by expanding your factorization.",
    answer: "3(2x + 5)(x + 1). Verification: (2x + 5)(x + 1) = 2x^2 + 7x + 5; x 3 = 6x^2 + 21x + 15.",
    accept: ["3(2x + 5)(x + 1)"],
    hints: ["", "", ""],
  },
];

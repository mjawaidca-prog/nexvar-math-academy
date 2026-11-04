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
    question: "Sofia factored 2x^2 + 5x + 2 as (2x + 1)(x + 1). Expand Sofia's answer, explain her error, and give the correct factorization.",
    answer: "Sofia's form expands to 2x^2 + 3x + 1 - her constants multiply to 1, but c = 2; the pair for ac = 4 summing to b = 5 is 4 and 1, giving constants 1 and 2 across the factors. Correct: (2x + 1)(x + 2).",
    accept: ["(2x + 1)(x + 2)"],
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

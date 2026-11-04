// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U04-powers-monomials.md (outcome AB-G8-8A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many terms does 4x³ + 2x - 9 have, and what is it called by its number of terms?",
    answer: "3 terms - a trinomial",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the degree of 7x⁴ - 3x² + 1?",
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which expression equals 9 · b · b · b?",
    choices: ["9b²", "27b", "9b³", "b⁹"], answer: "9b³",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Evaluate 3x³ when x = 2.",
    answer: "24",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Rewrite 5 + x³ - 2x in conventional descending order of degree.",
    answer: "x³ - 2x + 5", accept: ["x^3 - 2x + 5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Simplify 8x² + 5x².",
    answer: "13x²", accept: ["13x^2"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Is 6x⁻² + 3 a polynomial? Justify your answer.",
    answer: "No - the exponent -2 is not a natural number", accept: ["No - the exponent -2 is not a natural number, so the expression fails the definition of a polynomial."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes 2x³ + 4x³ = 6x⁶. Find the mistake and simplify correctly.",
    answer: "6x³ - adding like terms changes only the coefficient; the exponents are not added", accept: ["The student added the exponents along with the coefficients. Adding like terms changes only the count (coefficient); the unit x³ is unchanged. Correct: 6x³.", "6x³"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Simplify -5x + 9x - 2x.",
    answer: "2x",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Simplify 3x⁴ - 7x⁴ + 2x⁴, and verify your result by evaluating both the original expression and your answer at x = 2.",
    answer: "-2x⁴ (verification at x = 2: both give -32)", accept: ["-2x⁴. Verification at x = 2 (x⁴ = 16): original = 3(16) - 7(16) + 2(16) = 48 - 112 + 32 = -32; answer = -2(16) = -32.", "-2x^4"],
    hints: ["", "", ""],
  },
];

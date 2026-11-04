// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U04-powers-monomials.md (outcome AB-G8-8A1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many terms does 9 - 2x⁵ have, and what is it called by its number of terms?",
    answer: "2 terms - a binomial",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "What is the degree of 3x² + 8x⁶ - 5?",
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which expression equals 4 · p · p · p · p · p?",
    choices: ["4p⁴", "4p⁵", "20p", "p²⁰"], answer: "4p⁵",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Evaluate 2x⁴ when x = 3.",
    answer: "162",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Rewrite -4x + 7 + 3x² in conventional descending order of degree.",
    answer: "3x² - 4x + 7", accept: ["3x^2 - 4x + 7"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Simplify 6x⁵ - 2x⁵.",
    answer: "4x⁵", accept: ["4x^5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Is 8√x + 1 a polynomial? Justify your answer. (Recall: √x means x raised to the power 1/2.)",
    answer: "No - √x is x^(1/2), and 1/2 is not a natural number", accept: ["No - √x is x^(1/2), and 1/2 is not a natural number, so the expression fails the definition of a polynomial."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes 5x² + 5x² = 10x⁴. Find the mistake and simplify correctly.",
    answer: "10x² - combining like terms changes only the coefficient; the exponents are not added", accept: ["The student added the exponents as well as the coefficients. Combining like terms changes only the coefficient; the unit x² is unchanged. Correct: 10x².", "10x²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Simplify 3x³ - 8x³ + 6x³.",
    answer: "x³", accept: ["x^3", "1x³"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Simplify -x² + 6x² - 2x², and verify your result by evaluating both the original expression and your answer at x = 3.",
    answer: "3x² (verification at x = 3: both give 27)", accept: ["3x². Verification at x = 3 (x² = 9): original = -9 + 54 - 18 = 27; answer = 3(9) = 27.", "3x^2"],
    hints: ["", "", ""],
  },
];

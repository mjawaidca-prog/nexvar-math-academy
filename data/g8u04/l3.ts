// Lesson G8U04 L3 - transcribed from curriculum/content/G8U04-powers-monomials.md
import type { PracticeItem } from "../u04";

export const G8U04L3_GOAL =
  "I can add and subtract monomials by combining like terms - operating on the coefficients only, leaving the variable part unchanged - and I can prove a simplification by evaluating both versions at the same value of x.";

export const G8U04L3_VOCAB = [
  { term: "Like terms", def: "terms with the same variable and the same degree (review from L2): the only terms that can be combined." },
  { term: "Combine", def: "to add or subtract like monomials into a single monomial by adding or subtracting their coefficients." },
  { term: "Additive inverse", def: "the opposite of a term: the additive inverse of 5x³ is -5x³, and a term plus its inverse is 0. Subtracting a monomial means adding its additive inverse." },
];

export const G8U04L3_TEACHING = {
  workedExample:
    "Simplify 5x² + 3x². Step 1: Both terms are counts of the same unit, x². Five x²-units plus three more x²-units. Step 2: Add the counts (the coefficients): 5 + 3 = 8. Step 3: The unit itself does not change: the result is 8x². Step 4: Sanity-check with a number, x = 2: original 5(4) + 3(4) = 20 + 12 = 32; simplified 8(4) = 32 ✓. Combining never changes the value - it only shortens the writing. Say it plainly: adding like monomials is counting. You would not say 5 apples + 3 apples = 8 apple² - the unit stays an apple. The variable part is the unit; the coefficient is the count.",
  selfExplanation: {
    prompt: "Why does the exponent stay 2 in 5x² + 3x² = 8x²?",
    choices: [
      "Because we are counting x²-units; adding counts does not change the unit being counted",
      "Because exponents are never allowed to change in algebra",
    ],
    answer: "Because we are counting x²-units; adding counts does not change the unit being counted",
  },
  paired: "Simplify 9x³ - 4x³ -> 5x³ (coefficients 9 - 4 = 5; check at x = 2: 9(8) - 4(8) = 72 - 32 = 40 and 5(8) = 40 ✓)",
  faded:
    "\"4x + 7x: coefficients 4 + 7 = 11, so the sum is ___\" -> 11x",
};

export const G8U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify 6x + 2x.",
    answer: "8x",
    hints: [
      "Are these like terms? And when like terms combine, what stays unchanged?",
      "Both are x-terms: add the coefficients 6 + 2; the variable part x stays as it is.",
      "8x.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Simplify 11x³ - 5x³.",
    answer: "6x³", accept: ["6x^3"],
    hints: [
      "For a subtraction of like terms, which part of the term do you operate on?",
      "Only the coefficients: 11 - 5. The x³ is the unit being counted and does not change.",
      "6x³.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "4x² + x² equals:",
    choices: ["5x⁴", "5x²", "4x⁴", "5x³"], answer: "5x²",
    hints: [
      "The term x² has an unwritten coefficient - what is it?",
      "x² = 1x², so the coefficients are 4 and 1; combining like terms never changes the variable part.",
      "(4 + 1)x² = 5x².",
    ],
  },
  {
    n: 4, type: "short",
    question: "Simplify -3x + 8x.",
    answer: "5x",
    hints: [
      "Work with the signed coefficients on a number line: start at -3 and move +8.",
      "-3 + 8 = 5.",
      "5x.",
    ],
  },
  {
    n: 5, type: "short",
    question: "The perimeter of an equilateral triangle with side length x is x + x + x. Write the perimeter as a single monomial.",
    answer: "3x",
    hints: [
      "The three terms are like terms - what is each one's coefficient?",
      "Each is 1x. Add the coefficients: 1 + 1 + 1.",
      "3x.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Simplify 2x⁴ - 9x⁴.",
    answer: "-7x⁴", accept: ["-7x^4"],
    hints: [
      "Operate on the coefficients only: compute 2 - 9.",
      "2 - 9 = -7, and the variable part x⁴ is unchanged. A negative count is a valid result.",
      "-7x⁴.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Simplify 5x + 5x + 5x + 5x.",
    answer: "20x",
    hints: [
      "Four identical like terms - this is also a multiplication in disguise: 4 × 5x.",
      "Coefficients: 5 + 5 + 5 + 5 = 20.",
      "20x.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam simplifies 3x² + 2x² as 5x⁴, saying \"add the coefficients and add the exponents.\" Find Sam's mistake and simplify correctly.",
    answer: "5x² - exponents do NOT change when like terms are added", accept: ["Exponents do NOT change when like terms are added - the variable part is a unit being counted, not a factor being multiplied. 3x² + 2x² = 5x². (Proof by number: at x = 2, the original is 3(4) + 2(4) = 20, Sam's 5x⁴ is 5(16) = 80, and 5x² is 5(4) = 20.)", "5x²"],
    hints: [
      "Test Sam's rule with a number: let x = 2 and compute the original expression and Sam's answer separately.",
      "Original: 12 + 8 = 20. Sam's: 5 × 16 = 80. They disagree, so the rule is wrong. When you count 3 of a unit and 2 more of the same unit, the unit itself does not change.",
      "Coefficients add (3 + 2 = 5); the unit x² stays: 5x².",
    ],
  },
  {
    n: 9, type: "short",
    question: "Simplify 10x² - 3x² - 2x².",
    answer: "5x²", accept: ["5x^2"],
    hints: [
      "All three terms are like terms; work through the coefficients left to right.",
      "10 - 3 = 7; then 7 - 2 = 5.",
      "5x².",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Simplify -4x³ + 9x³ - x³, and verify your result by evaluating both the original expression and your answer at x = 2.",
    answer: "4x³ (verification at x = 2: both give 32)", accept: ["4x³. Verification: original at x = 2 (x³ = 8): -4(8) + 9(8) - 8 = -32 + 72 - 8 = 32. Answer at x = 2: 4(8) = 32 - equal values, so the simplification is correct.", "4x³"],
    hints: [
      "List the three signed coefficients - remembering that -x³ has coefficient -1.",
      "-4 + 9 - 1 = 4, giving 4x³. For the verification, substitute x = 2 (so x³ = 8) into BOTH the original and the simplified form.",
      "Original: -32 + 72 - 8 = 32; simplified: 4 × 8 = 32 ✓.",
    ],
  },
];

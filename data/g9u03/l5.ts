// Lesson G9U03 L5 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L5_GOAL =
  "I can factor a polynomial by removing its greatest common factor - coefficients and variable powers together - and I can prove the factoring is right, and complete, by expanding it back.";

export const G9U03L5_VOCAB = [
  { term: "Factor (verb)", def: "rewrite a polynomial as a product: the reverse of expanding. (Noun: one of the multipliers in that product.)" },
  { term: "Common factor", def: "a term that divides every term of the polynomial." },
  { term: "Greatest common factor (GCF) of the terms", def: "the largest common factor: the GCF of the coefficients, times the lowest power of the variable that appears in every term." },
  { term: "Fully factored", def: "the factoring is finished when the bracket that remains has no common factor left (other than 1 or -1)." },
];

export const G9U03L5_TEACHING = {
  workedExample:
    "Factor 6x^2 + 9x. Step 1: GCF of the coefficients: GCF(6, 9) = 3. Step 2: Variable part: x^2 and x share the lowest power present in both, which is x^1 = x. (Not x^2 - the 9x term does not have an x^2 to give.) Step 3: The GCF is 3x. Divide each term by it: 6x^2 / 3x = 2x; 9x / 3x = 3. Step 4: Write the product: 3x(2x + 3). Step 5 - the non-negotiable check: expand back. 3x · 2x = 6x^2; 3x · 3 = 9x. The original is recovered, and the bracket (2x + 3) has no common factor left: fully factored.",
  selfExplanation: {
    prompt: "Why is the variable part of the GCF x, and not x^2?",
    choices: [
      "Every term must contain the factor. The term 9x contains only one x, so only one x can come out of both terms",
      "Because the GCF always uses the smallest exponent written anywhere in the lesson",
      "Because x^2 appears in the first term, so x^2 must come out of every term",
    ],
    answer: "Every term must contain the factor. The term 9x contains only one x, so only one x can come out of both terms",
  },
  paired: "Factor 8x^3 - 4x^2, and check by expanding. -> 4x^2(2x - 1) (GCF: 4 from the coefficients; x^2 is the lowest power in both terms. Check: 4x^2 · 2x = 8x^3; 4x^2 · (-1) = -4x^2)",
  faded:
    "\"10x^2 - 15x = 5x(___ - 3). What is the missing term in the bracket?\" -> 2x (10x^2 / 5x = 2x; and -15x / 5x = -3)",
};

export const G9U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor 5x^2 + 10x completely.",
    answer: "5x(x + 2)",
    hints: [
      "Two decisions: GCF of the coefficients (5 and 10), and the lowest power of x in both terms.",
      "Coefficient GCF is 5; both terms contain x, so the GCF is 5x. Divide each term by 5x.",
      "Quotients: 5x^2 / 5x = x; 10x / 5x = 2. Write GCF x (the two quotients in a bracket).",
    ],
    wrongFeedback:
      "The GCF of 5x^2 and 10x is 5x. Divide both terms: 5x^2 / 5x = x and 10x / 5x = 2: 5x(x + 2). Expand back to check.",
  },
  {
    n: 2, type: "short",
    question: "Factor 12x^3 - 8x^2 completely.",
    answer: "4x^2(3x - 2)",
    hints: [
      "GCF(12, 8) first; then the variable part - x^3 and x^2 share which power?",
      "Coefficient GCF 4; lowest shared power x^2. GCF is 4x^2.",
      "Quotients: 12x^3 / 4x^2 = 3x; -8x^2 / 4x^2 = -2. Write the product.",
    ],
    wrongFeedback:
      "GCF(12, 8) = 4 and both terms carry at least x^2: GCF is 4x^2. Quotients: 3x and -2: 4x^2(3x - 2).",
  },
  {
    n: 3, type: "mc",
    question: "The fully factored form of 6x^2 - 9x is:",
    choices: ["3(2x^2 - 3x)", "3x(2x - 3)", "x(6x - 9)", "3x(2x + 3)"], answer: "3x(2x - 3)",
    hints: [
      "Three of the four options expand back to 6x^2 - 9x, but two of those three are unfinished. \"Fully\" means nothing more can come out of the bracket - and the fourth option does not even expand back (wrong sign).",
      "3(2x^2 - 3x) leaves an x common to both bracket terms; x(6x - 9) leaves a 3 common to both. 3x(2x + 3) expands to 6x^2 + 9x - wrong sign.",
      "The GCF is 3x (coefficients 3; one x in every term). Its quotients are 2x and -3. Find the option built exactly that way.",
    ],
    wrongFeedback:
      "Fully means nothing more can come out: 3x(2x - 3). Options like 3(2x^2 - 3x) and x(6x - 9) still hide a common factor inside the bracket.",
  },
  {
    n: 4, type: "short",
    question: "Factor 7x^3 + 14x^2 - 21x completely.",
    answer: "7x(x^2 + 2x - 3)",
    hints: [
      "Three terms: GCF(7, 14, 21) and the shared power - even the -21x term carries one x.",
      "GCF is 7x. Divide all three terms by it before writing anything.",
      "Quotients: x^2; 2x; -3. Write the GCF times the bracket of quotients.",
    ],
    wrongFeedback:
      "All three coefficients share 7 and every term has an x: GCF 7x. Quotients: x^2, 2x, -3: 7x(x^2 + 2x - 3).",
  },
  {
    n: 5, type: "short",
    question: "Factor -8x^2 + 16x completely, using a negative GCF so the bracket starts positive.",
    answer: "-8x(x - 2)",
    hints: [
      "Magnitude first: GCF(8, 16) = 8, shared power x. The stem asks for a negative GCF, so attach the negative sign: the GCF to use is -8x.",
      "GCF is -8x. Dividing by a negative flips each quotient's sign: -8x^2 / -8x is positive; 16x / -8x is negative.",
      "Quotients: x and -2. Write the negative GCF times the bracket.",
    ],
    wrongFeedback:
      "The stem asks for a negative GCF: -8x. Divide: -8x^2 / -8x = x and 16x / -8x = -2, so -8x(x - 2) - the bracket starts positive, as required.",
  },
  {
    n: 6, type: "short",
    question: "Factor 20x^2 - 5x completely.",
    answer: "5x(4x - 1)",
    hints: [
      "GCF(20, 5) = 5 and every term has an x. Divide term by term.",
      "The second quotient is the trap: -5x / 5x = -1, not 0 and not -5. A term never vanishes in factoring - it becomes 1 or -1.",
      "Quotients: 4x and -1. Write the product.",
    ],
    wrongFeedback:
      "GCF(20, 5) = 5 with one shared x: 5x. Quotients: 4x and -1: 5x(4x - 1). Do not drop the -1 - every term must be divided.",
  },
  {
    n: 7, type: "short",
    question: "The area of a rectangle is 9x^2 + 6x. One side of the rectangle is 3x. Write the factored form of the area and state the other side.",
    answer: "9x^2 + 6x = 3x(3x + 2); the other side is 3x + 2",
    accept: ["3x(3x + 2); other side 3x + 2"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, sideLabels: ["3x", "?", "3x", "?"], label: "rectangle — area 9x² + 6x" }],
      caption:
        "The rectangle from the question: one side is 3x, the other side is the ? side, and the covering is the given area, 9x² + 6x. The drawing is not to scale — the labels carry the measures. The ? side is what remains when 3x is factored out of the area.",
    },
    hints: [
      "Area = side x other side, so the other side is what remains when 3x is factored out. Find the GCF and confirm 3x is it.",
      "GCF(9, 6) = 3, shared power x - so 3x is exactly the GCF. Divide each term by 3x.",
      "Quotients: 3x and 2. The bracket they form is the other side.",
    ],
    wrongFeedback:
      "Divide the area by the GCF: each term of 9x^2 + 6x over 3x gives 3x and 2, so area = 3x(3x + 2) and the other side is 3x + 2 - both parts are required.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam factors 4x^2 + 6x and writes 2x(2x + 3x). Expand Liam's answer to check it, find his mistake, and give the correct fully factored form.",
    answer: "2x(2x + 3)",
    accept: ["2x(2x + 3)"],
    hints: [
      "Factor-checking is expanding: multiply Liam's 2x through his bracket and compare with 4x^2 + 6x, term by term.",
      "His second product is 2x · 3x = 6x^2, but the original's second term is 6x - a whole power of x too big. Where did the extra x survive?",
      "In the division: 6x / 2x - the x in the numerator cancels the x in the divisor, leaving 3. The correct bracket holds quotients 2x and 3. State the mistake and write the corrected product.",
    ],
    wrongFeedback:
      "When you divide powers of the same variable, the exponents subtract: 6x / 2x = 3x^0 = 3. Always run the check - expanding your answer exposes a surviving x immediately.",
  },
  {
    n: 9, type: "mc",
    question: "Which polynomial, when multiplied by 3x, gives 15x^3 - 9x^2?",
    choices: ["5x^2 - 3x", "5x^3 - 3x^2", "5x^2 + 3x", "15x^2 - 9x"], answer: "5x^2 - 3x",
    hints: [
      "This is factoring with the first factor given: divide each term of 15x^3 - 9x^2 by 3x.",
      "15x^3 / 3x = 5x^2; -9x^2 / 3x = -3x. 5x^3 - 3x^2 kept the exponents untouched - division by x lowers each exponent by 1.",
      "The quotients are 5x^2 and -3x. Find the option that is exactly those two terms as a polynomial.",
    ],
    wrongFeedback:
      "Divide each term by 3x: 15x^3 / 3x = 5x^2 and -9x^2 / 3x = -3x. The multiplier's partner is 5x^2 - 3x.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 18x^3 - 12x^2 + 6x completely.",
    answer: "6x(3x^2 - 2x + 1)",
    accept: ["6x(3x^2 - 2x + 1)"],
    hints: [
      "GCF of three coefficients (18, 12, 6), and the shared power - the last term, 6x, limits it.",
      "GCF is 6x. Divide all three terms by 6x, one at a time, watching the middle term's sign.",
      "Quotients: 3x^2; -2x; 1. Write the product, then run the verification: multiply your GCF through your bracket and match all three original terms.",
    ],
    wrongFeedback:
      "The GCF is 6x: GCF(18, 12, 6) = 6 and the last term, 6x, limits the shared power to one x. Quotients: 3x^2, -2x, 1. Expand back to check: 6x(3x^2 - 2x + 1) recovers 18x^3 - 12x^2 + 6x exactly.",
  },
];

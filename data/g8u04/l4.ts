// Lesson G8U04 L4 - transcribed from curriculum/content/G8U04-powers-monomials.md
import type { PracticeItem } from "../u04";

export const G8U04L4_GOAL =
  "I can move fluently among all of 8A1's skills - unfolding and folding terms, evaluating powers inside terms, classifying and ordering polynomials, justifying whether an expression is a polynomial, and combining like monomials - and check my work by substitution.";

export const G8U04L4_VOCAB = [
  { term: "Justify", def: "to prove a claim using the definition, not by appearance: \"it is a polynomial BECAUSE every exponent is a natural number.\"" },
  { term: "Clinic set", def: "a mixed set where the first skill is deciding WHICH tool each item needs before computing anything." },
];

export const G8U04L4_TEACHING = {
  workedExample:
    "Run the full checklist on 9x² - 4x + 1. Step 1: Polynomial? Exponents on the variable are 2, 1, and 0 (the constant) - all natural numbers; coefficients 9, -4, 1 are real. YES, it is a polynomial. Step 2: Terms: three - a trinomial. Degrees: 2, 1, 0 - the polynomial's degree is 2, so it is quadratic. It is already in conventional descending order. Step 3: Contrast: 3√x - 2 is NOT a polynomial: √x is x raised to the power 1/2, which is not a natural number. The checklist, not the look of the expression, decides.",
  selfExplanation: {
    prompt: "Why does the justification for 9x² - 4x + 1 mention exponents at all?",
    choices: [
      "Because natural-number exponents are part of the definition of a polynomial - the justification must cite the defining conditions",
      "Because exponents are the hardest part",
    ],
    answer: "Because natural-number exponents are part of the definition of a polynomial - the justification must cite the defining conditions",
  },
  paired: "Run the checklist on 7x³ - 2: polynomial? classification? degree? -> Yes (exponents 3 and 0 are natural); binomial; degree 3 (cubic)",
  faded:
    "\"x⁶ - 4x² has degrees 6 and 2, so its degree is 6, and with two terms it is a ___\" -> binomial",
};

export const G8U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 10 · z · z · z · z as a single algebraic term.",
    answer: "10z⁴", accept: ["10z^4"],
    hints: [
      "Count the z factors.",
      "Four z's fold into z⁴; the 10 is the coefficient.",
      "10z⁴.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Justify, using the definition, whether 9x² - 4x + 1 is a polynomial.",
    answer: "It IS a polynomial: every variable exponent (2, 1, and 0 for the constant term) is a natural number, and all coefficients (9, -4, 1) are real numbers", accept: ["It is a polynomial - exponents are natural numbers and coefficients are real"],
    hints: [
      "The definition has two conditions - what are they?",
      "Check each: exponents must be natural numbers; coefficients must be real. List this expression's exponents: 2, 1, 0.",
      "Both conditions hold - it is a polynomial.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which expression is NOT a polynomial?",
    choices: ["5x³ - x", "2x⁻³ + 7", "4x² + 3", "x⁵"], answer: "2x⁻³ + 7",
    hints: [
      "Scan the exponents in each option for one that is not a natural number.",
      "One option carries the exponent -3; every other option uses natural-number exponents only.",
      "2x⁻³ + 7 is not a polynomial.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Evaluate 5x² when x = -3.",
    answer: "45",
    hints: [
      "Square first - and be careful with the negative base: what is (-3)²?",
      "(-3)² = +9. Then multiply by the coefficient 5.",
      "45.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Give the degree and the term-count classification of x⁶ - 4x².",
    answer: "Degree 6; binomial", accept: ["Degree 6, binomial"],
    hints: [
      "Two separate questions: greatest exponent, and number of terms.",
      "Exponents are 6 and 2 → degree 6. Terms: x⁶ and -4x² → two terms.",
      "Degree 6, binomial.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Simplify 8x⁵ - 3x⁵.",
    answer: "5x⁵", accept: ["5x^5"],
    hints: [
      "Like terms: subtract the coefficients only.",
      "8 - 3 = 5; the unit x⁵ is unchanged.",
      "5x⁵.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A square garden plot has side length x metres. The gardener writes the area as x · x. Write the area as a single term, and find the area when x = 6 m.",
    answer: "x²; 36 m²", accept: ["x^2; 36 m^2", "x²; 36 m2"],
    hints: [
      "x · x is a power: how many x factors are there?",
      "Two factors fold into x². At x = 6 the value is 6².",
      "x²; 36 m².",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee rewrites 2 - 5x³ + x in descending order as x - 5x³ + 2, and says the polynomial's degree is 1. Find BOTH mistakes and correct them.",
    answer: "Correct descending order: -5x³ + x + 2; degree 3", accept: ["Mistake 1: the order is not descending - Lee's sequence of degrees is 1, 3, 0. Correct descending order: -5x³ + x + 2. Mistake 2: the degree of a polynomial is the greatest term degree, which is 3, not the degree of any single chosen term."],
    hints: [
      "Tag every term with its degree first: 2 → 0, -5x³ → 3, x → 1. Now read the degrees in Lee's written order.",
      "Lee's order runs 1, 3, 0 - that climbs before it falls, so it is not descending. And the polynomial's degree is the maximum tag, 3.",
      "Descending: -5x³ + x + 2; degree 3.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Simplify 7x - 2x + 4x.",
    answer: "9x",
    hints: [
      "Work the coefficients left to right: 7 - 2, then + 4.",
      "7 - 2 = 5; 5 + 4 = 9.",
      "9x.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Simplify -2x² + 5x² - 3x², and verify your result by evaluating the original expression at x = 3.",
    answer: "0", accept: ["0. Verification: at x = 3 (x² = 9): -2(9) + 5(9) - 3(9) = -18 + 45 - 27 = 0 - the original evaluates to 0, matching the simplification; the terms cancel completely."],
    hints: [
      "List the signed coefficients: -2, +5, -3. Combine them in pairs.",
      "-2 + 5 = 3; 3 - 3 = 0. A zero result is possible - but prove it by substitution before trusting it.",
      "0; check: -18 + 45 - 27 = 0 ✓.",
    ],
  },
];

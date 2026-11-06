// Lesson C10U06 L2 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L2_GOAL =
  "I can multiply two binomials using the area model or the distributive record, relate the product to multiplying two-digit numbers, and verify the product by substitution.";

export const C10U06L2_VOCAB = [
  { term: "Binomial", def: "a polynomial with exactly two terms (e.g. x + 3, 2x - 5)." },
  { term: "Area model", def: "a rectangle split into regions by the terms of both factors; each region is one partial product, and the total area is the full product." },
  { term: "Partial product", def: "one region's product: one term of the first factor times one term of the second. Two binomials always give four partial products before collecting." },
  { term: "Verify by substitution", def: "replace the variable with the same number in the original factors and in the expanded product; the values must be equal." },
];

export const C10U06L2_TEACHING = {
  workedExample:
    "Expand (x + 3)(x + 5). Step 1: Draw the 2x2 area model in words: rows x and 3; columns x and 5. Four regions: x*x, x*5, 3*x, 3*5. Step 2: Partial products: x^2, 5x, 3x, 15. Step 3: Collect the like terms (the two x-regions): x^2 + 8x + 15. Step 4: This is exactly two-digit multiplication: 15 x 23 = (10 + 5)(20 + 3) = 200 + 30 + 100 + 15 = 345. Four partial products, then add. Algebra tiles are just base-ten blocks that keep going past 9.",
  selfExplanation: {
    prompt: "Why do (x + 3)(x + 5) and 15 x 23 both produce four partial products?",
    choices: [
      "Each factor has two parts, and every part of one must multiply every part of the other: 2 x 2 = 4 pairings",
      "Because both answers have three digits/terms",
      "Because the middle term comes from multiplying the two x-terms twice",
    ],
    answer: "Each factor has two parts, and every part of one must multiply every part of the other: 2 x 2 = 4 pairings",
  },
  paired: "Expand (x + 2)(x + 7) -> x^2 + 9x + 14 (partials: x^2, 7x, 2x, 14; middle collects to 9x)",
  faded:
    "\"(x - 4)(x + 6): partials x^2, 6x, -4x, ___; collected: x^2 + 2x - 24\" -> -24 (-4 * 6)",
};

export const C10U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Expand (x + 4)(x + 6).",
    answer: "x^2 + 10x + 24",
    hints: [
      "List the four pairings before computing any of them.",
      "Partials: x*x, x*6, 4*x, 4*6.",
      "The partials are x^2, 6x, 4x, 24 - the two middle regions are like terms; combine them and write all three terms in descending powers.",
    ],
    wrongFeedback: "Four partial products: x * x = x^2, x * 6 = 6x, 4 * x = 4x, 4 * 6 = 24. The middle collects: 6x + 4x = 10x, giving x^2 + 10x + 24.",
  },
  {
    n: 2, type: "short",
    question: "Expand (x - 3)(x + 8).",
    answer: "x^2 + 5x - 24",
    hints: [
      "One factor subtracts, one adds. Which regions turn negative?",
      "Partials: x^2, 8x, -3x, and (-3)(8) = -24.",
      "The middle regions 8x and -3x combine to a positive 5x; the constant is -24. Assemble the three terms.",
    ],
    wrongFeedback: "(x - 3)(x + 8): partials x^2, +8x, -3x, -24. The middle is 8x - 3x = +5x - the two middle partials have opposite signs, so they partially cancel: x^2 + 5x - 24.",
  },
  {
    n: 3, type: "short",
    question: "A rectangle has length (x + 5) and width (x + 2). Write its area as a polynomial in descending powers.",
    answer: "x^2 + 7x + 10",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 5,
          h: 4,
          sideLabels: ["x + 5", "x + 2", "x + 5", "x + 2"],
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its length is x + 5 and its width is x + 2. Its area is length times width — write the product as a polynomial in descending powers.",
    },
    hints: [
      "Area = (x + 5)(x + 2) - a binomial x binomial. How many partial products?",
      "x^2, 2x, 5x, 10.",
      "The middle partials 2x and 5x collect to 7x. Write the full area.",
    ],
    wrongFeedback: "Area = (x + 5)(x + 2): the middle partials are 2x and 5x, collecting to 7x, and the constant is 5 * 2 = 10: x^2 + 7x + 10.",
  },
  {
    n: 4, type: "mc",
    question: "(x - 5)(x - 2) equals:",
    choices: ["x^2 - 7x + 10", "x^2 + 7x + 10", "x^2 - 7x - 10", "x^2 - 3x + 10"], answer: "x^2 - 7x + 10",
    hints: [
      "The constant is (-5)(-2): positive or negative? Strike any option that disagrees.",
      "C fails the constant test; B fails the middle sign test (both middle partials are negative: -2x and -5x).",
      "Partials: x^2, -2x, -5x, +10 - the middle collects to -7x. Match the surviving option.",
    ],
    wrongFeedback: "The middle must be -7x and the constant +10: only (x - 5)(x - 2) gives both (-2x - 5x = -7x; (-5)(-2) = +10). A positive constant with a negative middle means both constants are negative.",
  },
  {
    n: 5, type: "short",
    question: "Expand (2x + 1)(x + 3).",
    answer: "2x^2 + 7x + 3",
    hints: [
      "The first partial is 2x * x - not 2x^2 by accident; say why.",
      "Partials: 2x^2, 6x, x, 3.",
      "Middle: 6x + x = 7x. Write the product in descending powers.",
    ],
    wrongFeedback: "(2x + 1)(x + 3): partials 2x^2, 6x, x, 3 - the middle collects 6x + x = 7x. If your middle is 3x or 19x, a partial product was skipped or a coefficient was added instead of multiplied.",
  },
  {
    n: 6, type: "short",
    question: "Expand (3x - 2)(x + 4).",
    answer: "3x^2 + 10x - 8",
    hints: [
      "This is the worked example's twin: predict all four signs first.",
      "Partials: 3x^2, 12x, -2x, -8.",
      "12x - 2x = 10x. Assemble: x^2-term, x-term, constant.",
    ],
    wrongFeedback: "(3x - 2)(x + 4): partials 3x^2, 12x, -2x, -8. The middle is 12x - 2x = 10x - keep the -2's sign attached through every partial it touches: 3x^2 + 10x - 8.",
  },
  {
    n: 7, type: "short",
    question: "Expand (2x - 5)(2x + 3).",
    answer: "4x^2 - 4x - 15",
    hints: [
      "Both first terms are 2x: the leading partial is (2x)(2x).",
      "Partials: 4x^2, 6x, -10x, -15.",
      "Middle: 6x - 10x = -4x. Write the three terms.",
    ],
    wrongFeedback: "(2x - 5)(2x + 3): partials 4x^2, 6x, -10x, -15. Middle: 6x - 10x = -4x. The constant is (-5)(3) = -15, not +15 - unlike signs in the constant pairing.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya expanded (x + 2)(x - 6) and wrote x^2 - 4x + 12. Find her error and give the correct expansion.",
    answer: "Correct expansion: x^2 - 4x - 12. Priya's middle term is right (2x - 6x = -4x) but her constant is wrong: (2)(-6) = -12, not +12. She treated the constant pairing as if both factors were positive.",
    accept: ["x^2 - 4x - 12"],
    hints: [
      "Verify Priya at x = 1: her answer gives 1 - 4 + 12 = 9; the factors give (3)(-5) = -15. So she is wrong - which term can explain a gap that big?",
      "Check each partial separately: x^2 ok, 2x - 6x = -4x ok, and 2 x (-6).",
      "2 x (-6) = -12 - negative, because only ONE of the pair is negative. Replace the constant and write the corrected product.",
    ],
    wrongFeedback: "The constant comes from ONE pairing: the two constants. Count the negatives in that pairing only - one negative means a negative constant.",
  },
  {
    n: 9, type: "short",
    question: "Expand (a + 7)(a - 3).",
    answer: "a^2 + 4a - 21",
    hints: [
      "Partials first: a^2, -3a, 7a, and 7 x (-3).",
      "The constant is -21.",
      "Middle: -3a + 7a = +4a. Assemble in descending powers of a.",
    ],
    wrongFeedback: "(a + 7)(a - 3): partials a^2, -3a, 7a, -21. Middle: -3a + 7a = +4a. Watch which constant carries the minus - it belongs to the 3: a^2 + 4a - 21.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Expand (3x - 1)(x + 2), then verify by substituting x = 2 into both forms.",
    answer: "3x^2 + 5x - 2. Verification at x = 2: factors: (3*2 - 1)(2 + 2) = 5 * 4 = 20. Expansion: 3(4) + 5(2) - 2 = 12 + 10 - 2 = 20.",
    accept: ["3x^2 + 5x - 2"],
    hints: [
      "Predict the constant's sign before expanding: (-1)(2).",
      "Partials: 3x^2, 6x, -x, -2 - collect the middle, then evaluate both forms at x = 2.",
      "Middle collects to 5x; at x = 2 the factors give 5 x 4 = 20 and the expansion gives 12 + 10 - 2 - finish the comparison.",
    ],
    wrongFeedback: "Substitution is your lie detector. If (3)(-5)-style checks and your expansion disagree at a test value, the expansion is wrong - find the region that changed.",
  },
];

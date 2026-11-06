// Lesson C10U06 L7 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L7_GOAL =
  "I can factor two-variable trinomials ax^2 + bxy + cy^2 with the same pair and ac methods - treating the y-parts as part of every term - plus two-variable common factors and differences of squares, verifying by expanding.";

export const C10U06L7_VOCAB = [
  { term: "Two-variable polynomial", def: "a polynomial in two variables (e.g. x^2 + 5xy + 6y^2); its terms carry x-parts, y-parts, or both." },
  { term: "xy-term", def: "the middle term of ax^2 + bxy + cy^2; in the factored form it is built from BOTH cross partials, exactly as in L2." },
  { term: "y-multiple constant", def: "in (x + 3y)(x + 2y) the \"constants\" are 3y and 2y: they multiply to 6y^2 (the c-term) and their cross partials with x build the xy-term." },
  { term: "Factored form", def: "(review) product form; in this lesson the binomials mix x and y." },
];

export const C10U06L7_TEACHING = {
  workedExample:
    "Factor x^2 + 5xy + 6y^2. Step 1: Set y = 1 mentally: the skeleton is x^2 + 5x + 6, whose pair is 2 and 3 (L5). Step 2: Restore the y's: the constants become 2y and 3y. Check both conditions in the two-variable world: (2y)(3y) = 6y^2 = the c-term; cross partials: x*3y + x*2y = 3xy + 2xy = 5xy = the middle. Step 3: x^2 + 5xy + 6y^2 = (x + 2y)(x + 3y). Step 4: Verify by expanding fully: x^2 + 3xy + 2xy + 6y^2.",
  selfExplanation: {
    prompt: "Why do the constants have to carry y (2y, 3y) rather than being plain 2 and 3?",
    choices: [
      "Their product must be 6y^2 — plain 2 and 3 lose the y^2, and their cross terms would give 5x, not 5xy",
      "Because every term in the answer must contain y",
      "Because the y belongs only to terms that already show one",
    ],
    answer: "Their product must be 6y^2 — plain 2 and 3 lose the y^2, and their cross terms would give 5x, not 5xy",
  },
  paired: "Factor x^2 - 7xy + 12y^2 -> (x - 3y)(x - 4y) (pair -3, -4 with y attached: product +12y^2, cross sum -7xy)",
  faded:
    "\"x^2 + 4xy - 12y^2 = (x + 6y)(x - ___)\" -> 2y ((6y)(-2y) = -12y^2; cross: -2xy + 6xy = +4xy)",
};

export const C10U06L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor x^2 + 8xy + 15y^2 completely.",
    answer: "(x + 3y)(x + 5y)",
    hints: [
      "Run the y = 1 skeleton first: which L5 trinomial is hiding here, and what was its pair?",
      "Skeleton pair: 3 and 5. Attach y to each constant and re-test both conditions with y present: product must be 15y^2.",
      "(3y)(5y) = 15y^2 and cross partials 5xy + 3xy = 8xy. Write the factors.",
    ],
    wrongFeedback: "The y-skeleton is x^2 + 8x + 15 in disguise: the pair for +15 adding to +8 is 3 and 5, and each constant carries a y: (x + 3y)(x + 5y).",
  },
  {
    n: 2, type: "short",
    question: "Factor x^2 - 9xy + 20y^2 completely.",
    answer: "(x - 4y)(x - 5y)",
    hints: [
      "Signs: c-term positive, middle negative - the y-multiples share which sign?",
      "Pair of 20 summing to -9 (both negative): -4 and -5.",
      "Attach y: -4y and -5y. Write the factors and expand to verify the cross sum is -9xy.",
    ],
    wrongFeedback: "Set y = 1 mentally: x^2 - 9x + 20 factors with the pair -4, -5. Restore the y on each constant: (x - 4y)(x - 5y) - their product must be +20y^2, not 20.",
  },
  {
    n: 3, type: "short",
    question: "Factor x^2 + xy - 6y^2 completely.",
    answer: "(x + 3y)(x - 2y)",
    hints: [
      "The middle coefficient is just 1 (an invisible 1xy). c-term negative: the y-multiples oppose; the bigger wears the middle's sign (positive).",
      "Pair of 6 with difference 1: 3 and 2 -> +3y and -2y.",
      "Check: (3y)(-2y) = -6y^2; cross: -2xy + 3xy = +xy. Write the factors.",
    ],
    wrongFeedback: "c is negative (in y terms): the pair for -6 adding to +1 is +3 and -2, carrying y: (x + 3y)(x - 2y).",
  },
  {
    n: 4, type: "mc",
    question: "x^2 - 2xy - 8y^2 factors as:",
    choices: ["(x - 4y)(x + 2y)", "(x + 4y)(x - 2y)", "(x - 8y)(x + y)", "(x - 4y)(x - 2y)"], answer: "(x - 4y)(x + 2y)",
    hints: [
      "The c-term is -8y^2: eliminate any option whose y-multiples multiply to +8y^2.",
      "D's pair (-4y, -2y) gives +8y^2 - out. B's cross sum is +2xy (wrong sign of the middle); C's pair multiplies to -8y^2 but its cross sum is -7xy.",
      "A's pair: (-4y)(2y) = -8y^2 and cross partials 2xy - 4xy = -2xy. Confirm by expanding.",
    ],
    wrongFeedback: "Only (x - 4y)(x + 2y) gives product -8y^2 AND cross sum -2xy. Dropping the y from a constant breaks the y^2 product; swapping signs breaks the cross term.",
  },
  {
    n: 5, type: "short",
    question: "Factor 2x^2 + 7xy + 3y^2 completely.",
    answer: "(2x + y)(x + 3y)",
    hints: [
      "a != 1: work in ac-units - ac = 6 (pair multiplies to 6y^2) and the cross sum must be 7xy.",
      "Pair: 6 and 1. Split: 2x^2 + 6xy + xy + 3y^2.",
      "Group: 2x(x + 3y) + y(x + 3y). Write the factors - note the second factor pulled out is y itself.",
    ],
    wrongFeedback: "Treat it as a one-variable problem in x with y riding along: ac = 6y^2, and the pair +6y, +y splits the middle: 2x^2 + 6xy + xy + 3y^2 = 2x(x + 3y) + y(x + 3y) = (2x + y)(x + 3y).",
  },
  {
    n: 6, type: "short",
    question: "Factor 3x^2 - 2xy - 8y^2 completely.",
    answer: "(3x + 4y)(x - 2y)",
    hints: [
      "Rebuild the ac-units pair (ac = -24, cross sum -2).",
      "Pair: +4 and -6. Split: 3x^2 + 4xy - 6xy - 8y^2.",
      "Group: x(3x + 4y) - 2y(3x + 4y). Write the factors.",
    ],
    wrongFeedback: "ac = -24 (in y terms): the pair adding to -2 is -6 and +4, carrying y: split 3x^2 - 6xy + 4xy - 8y^2 = 3x(x - 2y) + 4y(x - 2y) = (3x + 4y)(x - 2y).",
  },
  {
    n: 7, type: "short",
    question: "Factor 4x^2y + 6xy^2 completely (common factor).",
    answer: "2xy(2x + 3y)",
    hints: [
      "This is an L4 item in two variables: GCF of the number parts? Of the x-powers? Of the y-powers?",
      "GCF = 2xy. Divide each term: 4x^2y / 2xy and 6xy^2 / 2xy.",
      "Quotients: 2x and 3y. Assemble and expand to verify.",
    ],
    wrongFeedback: "GCF first, always, in any number of variables: 2xy divides both terms, so 2xy(2x + 3y) is the complete answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom factored x^2 + 6xy + 8y^2 as (x + 4y)(x + 2). Expand Tom's answer, explain what he dropped and what it cost, and give the correct factorization.",
    answer: "Tom's form expands to x^2 + 2x + 4xy + 8y - it contains two terms (2x and 8y) that do not exist in the target, and its xy-coefficient is 4, not 6. He dropped the y from the second constant: it must be 2y, not 2. Correct: (x + 4y)(x + 2y), expanding to x^2 + 2xy + 4xy + 8y^2.",
    accept: ["(x + 4y)(x + 2y)"],
    hints: [
      "Expand Tom's answer completely and sort its terms: which ones have no counterpart in x^2 + 6xy + 8y^2?",
      "The stray terms 2x and 8y both come from the plain 2 in his second factor: 2 * x = 2x and 2 * 4y = 8y. What should that 2 have been carrying?",
      "The constant must be 2y: (4y)(2y) = 8y^2 and cross partials 2xy + 4xy = 6xy. Write the corrected factors and expand them to confirm.",
    ],
    wrongFeedback: "The constants in a two-variable factorization are y-multiples. A plain 2 multiplies x to give 2x - a term the original does not have. Expand your answer: every term must carry exactly the variable parts of some original term.",
  },
  {
    n: 9, type: "short",
    question: "Factor x^2 - 16y^2 completely.",
    answer: "(x - 4y)(x + 4y)",
    hints: [
      "Difference of squares: the roots are sqrt(x^2) and sqrt(16y^2). What is the second root - careful, the root itself contains y.",
      "Roots: x and 4y.",
      "Write (root - root)(root + root) and verify the middle partials cancel (+4xy - 4xy).",
    ],
    wrongFeedback: "Difference of squares in two variables: x^2 and 16y^2 = (4y)^2. The roots with opposite signs: (x - 4y)(x + 4y).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 2x^2 - 3xy - 9y^2 completely, then verify by expanding your factors.",
    answer: "(2x + 3y)(x - 3y). Verification: 2x^2 - 6xy + 3xy - 9y^2 = 2x^2 - 3xy - 9y^2.",
    accept: ["(2x + 3y)(x - 3y)"],
    hints: [
      "GCF? None. ac-units: 2 * (-9) = -18; cross sum -3. List the pairs of 18 and look for a difference of 3 with the right sign pattern (bigger one negative).",
      "Pair: +3 and -6. Split: 2x^2 + 3xy - 6xy - 9y^2.",
      "Group: x(2x + 3y) - 3y(2x + 3y). Write the factors, then expand all four partials and match all three terms of the original.",
    ],
    wrongFeedback: "The constants are y-multiples: the pair must multiply to -9y^2 and cross to -3xy - that is +3y and -3y. (2x + 3y)(x - 3y). Expand to verify every term carries its y's.",
  },
];

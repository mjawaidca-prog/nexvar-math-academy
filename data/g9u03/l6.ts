// Lesson G9U03 L6 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L6_GOAL =
  "I can factor x^2 + bx + c by finding the integer pair that multiplies to c and adds to b, factor a difference of squares on sight, and recognize a trinomial that does not factor over the integers - verifying every answer by expanding.";

export const G9U03L6_VOCAB = [
  { term: "Factor pair", def: "two integers with a stated product (and, here, a stated sum): for c = 12, the pairs are (1, 12), (2, 6), (3, 4) and their negatives." },
  { term: "Product-sum method", def: "to factor x^2 + bx + c: find two integers with product c and sum b; they become the constants in (x + p)(x + q)." },
  { term: "Difference of squares", def: "a binomial of the form a^2 - b^2, which always factors as (a - b)(a + b). The middle term of the expansion cancels: that is the recognition cue." },
  { term: "Non-factorable", def: "a polynomial that cannot be written as a product of polynomials with integer coefficients. \"It doesn't factor\" is sometimes the correct answer, and it must be earned by exhausting the factor pairs." },
];

export const G9U03L6_TEACHING = {
  workedExample:
    "Factor x^2 + 7x + 12. Recall from L4 what the answer's expansion looks like: (x + p)(x + q) expands to x^2 + (p + q)x + pq. So the two constants we need must satisfy: pq = 12 (the constant) and p + q = 7 (the x-coefficient). Step 1: List factor pairs of 12: (1, 12) sum 13; (2, 6) sum 8; (3, 4) sum 7. Step 2: The pair (3, 4) hits both targets. Answer: (x + 3)(x + 4). Step 3 - verify by expanding: x^2 + 4x + 3x + 12 = x^2 + 7x + 12. Sign logic, stated once and used all lesson: if c is positive, p and q have the same sign, and b tells you which. If c is negative, p and q have opposite signs, and the one with the larger absolute value carries b's sign.",
  selfExplanation: {
    prompt: "In x^2 + 7x + 12, why must the two constants multiply to exactly 12 and add to exactly 7?",
    choices: [
      "Because expanding (x + p)(x + q) produces the constant pq and the x-coefficient p + q - factoring must undo the expansion exactly",
      "Because 7 and 12 are the two numbers printed in the question",
      "Because the constants must multiply to 7 and add to 12, matching the printed order",
    ],
    answer: "Because expanding (x + p)(x + q) produces the constant pq and the x-coefficient p + q - factoring must undo the expansion exactly",
  },
  paired: "Factor x^2 + 2x - 15. -> (x + 5)(x - 3) (c negative - opposite signs; pairs for 15: (1, 15), (3, 5); with sum +2, take +5 and -3. Check: x^2 - 3x + 5x - 15 = x^2 + 2x - 15)",
  faded:
    "\"x^2 - 8x + 15 = (x - 3)(x - ___). What is the missing constant?\" -> 5 (pair must multiply to +15 and add to -8: both negative, -3 and -5)",
};

export const G9U03L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor x^2 + 9x + 20.",
    answer: "(x + 4)(x + 5)",
    hints: [
      "You need two integers: product 20, sum 9. List the factor pairs of 20 first.",
      "Pairs: (1, 20) sum 21; (2, 10) sum 12; (4, 5) sum 9.",
      "The pair is 4 and 5 - both positive, since c and b are both positive. Write each as the constant of a binomial.",
    ],
    wrongFeedback:
      "Find a pair multiplying to 20 and adding to 9: 4 and 5. So (x + 4)(x + 5) - expand to check: x^2 + 9x + 20 ✓.",
  },
  {
    n: 2, type: "short",
    question: "Factor x^2 - 11x + 28.",
    answer: "(x - 4)(x - 7)",
    hints: [
      "Product +28 with sum -11: c is positive so the signs match, and b is negative so both constants are negative.",
      "Pairs for 28: (1, 28), (2, 14), (4, 7) - check the negative versions' sums.",
      "-4 + -7 = -11 and (-4)(-7) = 28. Write the two binomials with those constants.",
    ],
    wrongFeedback:
      "Product +28, sum -11: both constants negative - -4 and -7 multiply to 28 and add to -11: (x - 4)(x - 7).",
  },
  {
    n: 3, type: "mc",
    question: "x^2 + x - 6 factors as:",
    choices: ["(x + 3)(x - 2)", "(x - 3)(x + 2)", "(x + 6)(x - 1)", "(x - 6)(x + 1)"], answer: "(x + 3)(x - 2)",
    hints: [
      "Test options by their two targets: the constants must multiply to -6 and add to +1.",
      "(x - 3)(x + 2)'s constants give product -6 but sum -1. (x + 6)(x - 1)'s give product -6 but sum +5. (x + 2)(x - 3)'s give product -6 but sum -1.",
      "Only one option has constants with product -6 AND sum +1: 3 and -2. Find it.",
    ],
    wrongFeedback:
      "Product -6, sum +1: opposite signs - 3 and -2 multiply to -6 and add to +1: (x + 3)(x - 2). Watch for distractors that are the same product with factors swapped.",
  },
  {
    n: 4, type: "short",
    question: "Factor x^2 - 49.",
    answer: "(x - 7)(x + 7)",
    hints: [
      "Recognition check: two terms, a minus sign, both perfect squares? x^2 is x squared; what is 49 the square of?",
      "This is a difference of squares with a = x and b = 7. The identity is (a - b)(a + b).",
      "Place x and 7 into the identity's two brackets, one with a minus, one with a plus.",
    ],
    wrongFeedback:
      "Difference of squares: a^2 - b^2 = (a - b)(a + b). Here a = x, b = 7: (x - 7)(x + 7). There is no middle term to find.",
  },
  {
    n: 5, type: "short",
    question: "Factor 25x^2 - 16.",
    answer: "(5x - 4)(5x + 4)",
    hints: [
      "Both terms are squares - of what? 25x^2 = (something)^2 and 16 = (something)^2. Find both roots first.",
      "25x^2 = (5x)^2 and 16 = 4^2, so a = 5x and b = 4 in the difference-of-squares identity.",
      "Write (a - b)(a + b) with a = 5x, b = 4.",
    ],
    wrongFeedback:
      "Both terms are squares: 25x^2 = (5x)^2 and 16 = 4^2. Difference of squares: (5x - 4)(5x + 4).",
  },
  {
    n: 6, type: "short",
    question: "Factor x^2 + 6x + 9.",
    answer: "(x + 3)^2", accept: ["(x + 3)(x + 3)"],
    hints: [
      "Product 9, sum 6. List the pairs of 9 - and notice something about the winning pair.",
      "Pairs: (1, 9) sum 10; (3, 3) sum 6. The pair is the same number twice.",
      "Both binomials are identical, so the factored form is a square: write the binomial (constant 3) raised to the power 2.",
    ],
    wrongFeedback:
      "Product 9, sum 6: the pair is 3 and 3 - a repeated factor, written as a square: (x + 3)^2.",
  },
  {
    n: 7, type: "short",
    question: "Decide, with justification: is x^2 + 4x + 7 factorable over the integers?",
    answer: "No - it is non-factorable over the integers. The factor pairs of 7 are (1, 7) with sum 8 and (-1, -7) with sum -8; no pair sums to 4, and all pairs have been checked.",
    accept: ["No - no factor pair of 7 sums to 4"],
    hints: [
      "The claim \"non-factorable\" must be earned: list EVERY factor pair of 7, positive and negative.",
      "Pairs: (1, 7) and (-1, -7) - 7 is prime, so there are no others. Their sums are 8 and -8.",
      "Neither sum is the required 4, and the list is complete - that completeness is the justification. State the conclusion with the exhausted list as evidence.",
    ],
    wrongFeedback:
      "A verdict must be earned by exhaustion: the factor pairs of 7 are (1, 7), sum 8, and (-1, -7), sum -8. Neither sums to 4, so x^2 + 4x + 7 is non-factorable over the integers.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya factors x^2 - 3x - 10 as (x - 5)(x - 2). Expand her answer to check it, find her mistake, and give the correct factorization.",
    answer: "(x - 5)(x + 2)",
    accept: ["(x - 5)(x + 2)"],
    hints: [
      "Check Priya by expanding her brackets. Compare all three numbers - constant and x-coefficient - with the original.",
      "Her constant came out +10, but the original's is -10. A negative product needs one positive and one negative constant. Her -5 is right in size; the partner's sign is the problem.",
      "The pair must multiply to -10 and add to -3: that is -5 and +2. State the sign error and write the corrected pair of binomials.",
    ],
    wrongFeedback:
      "A negative constant in the trinomial means the two constants have OPPOSITE signs - their product must be negative. Two negatives multiply to a positive, which is why your expansion came out with +10 instead of -10.",
  },
  {
    n: 9, type: "short",
    question: "A rectangle has area x^2 + 8x + 15 cm^2. Its length and width are both binomials in x. Write expressions for the length and the width.",
    answer: "(x + 3) cm and (x + 5) cm", accept: ["(x + 5) cm and (x + 3) cm", "(x + 3) and (x + 5)"],
    hints: [
      "Area = length x width, so factoring the area polynomial gives the two side expressions. Product 15, sum 8.",
      "Pairs of 15: (1, 15) sum 16; (3, 5) sum 8.",
      "The pair 3 and 5 becomes the two constants. Write each side as a binomial, in cm.",
    ],
    wrongFeedback:
      "Factor pairs of 15 adding to 8: 3 and 5. The sides are (x + 3) cm and (x + 5) cm - expand to check against x^2 + 8x + 15.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor x^2 - 2x - 24 completely.",
    answer: "(x - 6)(x + 4)",
    accept: ["(x - 6)(x + 4)"],
    hints: [
      "Product -24, sum -2. c is negative: opposite signs, and the constant with the larger absolute value takes b's (negative) sign.",
      "Pairs for 24: (1, 24), (2, 12), (3, 8), (4, 6). With opposite signs, which pair can differ by 2?",
      "6 and 4 differ by 2; make the 6 negative and the 4 positive so the sum is -2. Write the binomials, then expand them as your verification.",
    ],
    wrongFeedback:
      "Product -24, sum -2: opposite signs, and the larger constant takes the negative sign - that is -6 and +4. Expand (x - 6)(x + 4) to check: x^2 - 2x - 24, the original.",
  },
];

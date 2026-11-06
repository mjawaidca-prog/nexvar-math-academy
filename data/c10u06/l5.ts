// Lesson C10U06 L5 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L5_GOAL =
  "I can factor x^2 + bx + c by finding the pair of integers that multiplies to c and adds to b, and verify every factorization by expanding.";

export const C10U06L5_VOCAB = [
  { term: "Factor pair", def: "two integers whose product is a given number (3 and 4 are a factor pair of 12)." },
  { term: "Constant term", def: "the term with no variable (the c in x^2 + bx + c); it equals the product of the two binomials' constants." },
  { term: "Middle coefficient", def: "the b in x^2 + bx + c; it equals the SUM of the two binomials' constants." },
  { term: "Factored form", def: "(review) the product form: (x + p)(x + q), where p * q = c and p + q = b." },
];

export const C10U06L5_TEACHING = {
  workedExample:
    "Factor x^2 + 7x + 12. Step 1: The answer will look like (x + p)(x + q) (tiles: a rectangle with x-tiles along both sides). Step 2: From L2, p * q = 12 (constant) and p + q = 7 (middle). Step 3: Pairs of 12: (1, 12) sums 13; (2, 6) sums 8; (3, 4) sums 7. Step 4: x^2 + 7x + 12 = (x + 3)(x + 4). Step 5: Verify by expanding: x^2 + 4x + 3x + 12 = x^2 + 7x + 12. Sign rule for c > 0: p and q have the SAME sign - both positive if b > 0, both negative if b < 0.",
  selfExplanation: {
    prompt: "For x^2 - 10x + 21, both constants in the factors must be negative because...",
    choices: [
      "Their product must be +21 (positive) AND their sum must be -10 (negative) - only two negatives do both",
      "Negative answers are expected whenever a minus sign appears",
      "Because a positive c means both constants must be positive",
    ],
    answer: "Their product must be +21 (positive) AND their sum must be -10 (negative) - only two negatives do both",
  },
  paired: "Factor x^2 + 9x + 20 -> (x + 4)(x + 5) (4 * 5 = 20; 4 + 5 = 9)",
  faded:
    "\"x^2 - 8x + 15 = (x - ___)(x - 3)\" -> 5 (the pair is (-5, -3): product +15, sum -8)",
};

export const C10U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor x^2 + 8x + 15 completely.",
    answer: "(x + 3)(x + 5)",
    hints: [
      "You need p * q = 15 and p + q = 8. List the pairs of 15 first.",
      "Pairs: (1, 15) -> 16; (3, 5) -> 8. Only one pair satisfies both conditions.",
      "The pair is 3 and 5 - write (x + p)(x + q) with them, then expand to double-check the middle term.",
    ],
    wrongFeedback: "Hunt the pair for +15 that adds to +8: 3 and 5 (1 and 15 add to 16). Both positive, since b and c are both positive: (x + 3)(x + 5).",
  },
  {
    n: 2, type: "short",
    question: "Factor x^2 - 11x + 28 completely.",
    answer: "(x - 4)(x - 7)",
    hints: [
      "c > 0 and b < 0 - what signs must p and q have (the sign rule at the end of the worked example)?",
      "Both negative. Pairs of 28: (1, 28), (2, 14), (4, 7). Which pair sums to -11 when both are negative?",
      "-4 and -7: product +28, sum -11. Write the two binomials.",
    ],
    wrongFeedback: "The pair must pass BOTH tests: product +28 and sum -11. (1, 28) sums to 29 and (2, 14) to 16 - only (4, 7) sums to 11, and both constants are negative because b is negative while c is positive: (x - 4)(x - 7).",
  },
  {
    n: 3, type: "short",
    question: "Factor x^2 + 2x - 15 completely.",
    answer: "(x + 5)(x - 3)",
    hints: [
      "c < 0: opposite signs, and the bigger constant takes b's sign. b is positive - so the bigger constant is...?",
      "Pairs of 15 with a difference of 2: 5 and 3. Assign the signs.",
      "+5 and -3: product -15, sum +2. Write the factors and expand to verify.",
    ],
    wrongFeedback: "c is negative, so the constants have opposite signs; the pair for -15 adding to +2 is +5 and -3: (x + 5)(x - 3). The larger constant carries b's sign.",
  },
  {
    n: 4, type: "mc",
    question: "x^2 - 4x - 12 factors as:",
    choices: ["(x - 6)(x + 2)", "(x + 6)(x - 2)", "(x - 4)(x + 3)", "(x - 12)(x + 1)"], answer: "(x - 6)(x + 2)",
    hints: [
      "The constant must be -12 and the sum -4. Expand-test the options' constants first: which options even multiply to -12?",
      "All four multiply to -12 - so the middle decides. B's sum is +4 (sign flipped); C's pair is (-4, 3), sum -1; D's pair is (-12, 1), sum -11.",
      "The pair with sum -4 is (-6, +2). Write the match.",
    ],
    wrongFeedback: "Only (x - 6)(x + 2) passes both tests: product -12 and sum -4. (x + 6)(x - 2) sums to +4 - the same pair with the signs swapped lands on the wrong middle.",
  },
  {
    n: 5, type: "short",
    question: "Factor x^2 - 13x + 36 completely.",
    answer: "(x - 4)(x - 9)",
    hints: [
      "Signs first (c > 0, b < 0). Then list ALL pairs of 36 - the list is longer this time; be systematic.",
      "Pairs: (1, 36), (2, 18), (3, 12), (4, 9), (6, 6). With both negative, which sums to -13?",
      "-4 and -9: product +36, sum -13. Write the factors.",
    ],
    wrongFeedback: "List factor pairs systematically - 1, 2, 3, ... up to the square root of |c|. The right pair is always on the complete list; a short list is a guess.",
  },
  {
    n: 6, type: "short",
    question: "A rectangle's area is x^2 + 11x + 30. Find expressions for its two side lengths.",
    answer: "(x + 5) and (x + 6)", accept: ["(x + 5)(x + 6)"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "x² + 11x + 30",
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its area is x² + 11x + 30, and the ? sides are its two side lengths. The sides are the factors — hunt the pair that multiplies to 30 and adds to 11, then dress each side as a binomial.",
    },
    hints: [
      "The sides are the factors (tiles in reverse). You need a pair multiplying to 30 and adding to 11.",
      "Pairs of 30: (1, 30), (2, 15), (3, 10), (5, 6).",
      "5 + 6 = 11. Write the sides as two binomials.",
    ],
    wrongFeedback: "The sides are the factors: the pair for +30 adding to +11 is 5 and 6, both positive: (x + 5) and (x + 6). Expand to check the middle before you commit.",
  },
  {
    n: 7, type: "short",
    question: "Factor x^2 + 5x - 24 completely.",
    answer: "(x + 8)(x - 3)",
    hints: [
      "Rebuild it from the sign rules. c < 0, b > 0 - which constant is bigger and what is its sign?",
      "Pairs of 24: you need a pair 5 apart: 8 and 3.",
      "+8 and -3. Write the factors, expand to verify.",
    ],
    wrongFeedback: "Two negative constants multiply to a POSITIVE constant - but c is -24. When c < 0 the constants oppose, and the bigger one wears b's sign.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo factored x^2 - 7x + 10 as (x - 5)(x + 2). Expand Leo's answer, explain exactly which condition his pair fails, and give the correct factorization.",
    answer: "Leo's form expands to x^2 - 3x - 10: BOTH conditions fail in one move - his constants multiply to -10, not +10, and sum to -3, not -7. Because c = +10 > 0, the constants must have the same sign; because b = -7, both must be negative. Correct: (x - 5)(x - 2) (product +10, sum -7).",
    accept: ["(x - 5)(x - 2)"],
    hints: [
      "Expand (x - 5)(x + 2) fully and compare all three coefficients with the target, one at a time.",
      "The product of Leo's constants is -10 but c = +10 - with c positive, his mixed signs were impossible from the start. What sign pattern does c > 0, b < 0 force?",
      "Both constants negative; the pair of 10 summing to -7 is (-5, -2). Write the corrected factors and expand them to confirm.",
    ],
    wrongFeedback: "A factor pair must pass BOTH tests: product = c AND sum = b. Check the product first - its sign alone tells you whether the constants share a sign or oppose.",
  },
  {
    n: 9, type: "short",
    question: "Factor x^2 - x - 20 completely.",
    answer: "(x - 5)(x + 4)",
    hints: [
      "b is -1 - the pair is 1 apart, and the bigger constant is negative.",
      "Pairs of 20: (1, 20), (2, 10), (4, 5). One pair is 1 apart.",
      "-5 and +4: product -20, sum -1. Write the factors.",
    ],
    wrongFeedback: "c negative means opposite signs; the pair for -20 adding to -1 is -5 and +4: (x - 5)(x + 4). The negative constant is the larger one because b is negative.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor x^2 + 12x + 35 completely, then verify by expanding your factors.",
    answer: "(x + 5)(x + 7). Verification: x^2 + 7x + 5x + 35 = x^2 + 12x + 35.",
    accept: ["(x + 5)(x + 7)"],
    hints: [
      "Pairs of 35 is a short list. Write it, with sums.",
      "(1, 35) -> 36; (5, 7) -> 12.",
      "The pair 5 and 7 meets both conditions. Write the factors, then run the four-partial expansion and match all three coefficients.",
    ],
    wrongFeedback: "Hunt a pair that multiplies to +35 AND adds to +12: 5 and 7. So x^2 + 12x + 35 = (x + 5)(x + 7). A pair passing only one of the two tests is the classic miss.",
  },
];

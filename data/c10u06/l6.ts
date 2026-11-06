// Lesson C10U06 L6 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L6_GOAL =
  "I can factor ax^2 + bx + c by splitting the middle term with a pair that multiplies to ac and adds to b, and I can recognize and factor a difference of squares - explaining why it is the b = 0 case of trinomial factoring.";

export const C10U06L6_VOCAB = [
  { term: "Leading coefficient", def: "the coefficient of the x^2 term (the a in ax^2 + bx + c)." },
  { term: "Split the middle term", def: "rewrite bx as two terms whose coefficients multiply to ac and add to b, so the four terms can be grouped." },
  { term: "Difference of squares", def: "a^2 - b^2 form: (a - b)(a + b). As a trinomial it is ax^2 + 0x - c: the pair that works is +k and -k, summing to 0." },
  { term: "ac product", def: "the product of the leading coefficient and the constant; the split pair multiplies to ac (not just to c - this is the one change from L5)." },
];

export const C10U06L6_TEACHING = {
  workedExample:
    "Factor 2x^2 + 7x + 3. Step 1: GCF? None. a = 2, c = 3, so ac = 6. Need a pair multiplying to 6 and adding to b = 7: 6 and 1. Step 2: Split: 2x^2 + 6x + x + 3. Step 3: Group: 2x(x + 3) + 1(x + 3). The brackets MATCH - that is the signal the split was right. Step 4: 2x^2 + 7x + 3 = (2x + 1)(x + 3). Step 5: Verify by expanding: 2x^2 + 6x + x + 3.",
  selfExplanation: {
    prompt: "Why must the two grouped brackets be identical?",
    choices: [
      "Both groups must produce the same bracket (x + 3): that matching bracket is the shared factor being pulled out",
      "It is a coincidence that happens with small numbers",
      "Because matching brackets happen automatically once the ac pair is right",
    ],
    answer: "Both groups must produce the same bracket (x + 3): that matching bracket is the shared factor being pulled out",
  },
  paired: "Factor 3x^2 + 10x + 8 -> (3x + 4)(x + 2) (ac = 24; pair 6, 4: 3x^2 + 6x + 4x + 8 = 3x(x + 2) + 4(x + 2))",
  faded:
    "\"5x^2 + 13x + 6: ac = 30; the pair is 10 and 3; split: 5x^2 ___ + 3x + 6; group: 5x(x + 2) + 3(x + 2)\" -> + 10x",
};

export const C10U06L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor 2x^2 + 9x + 10 completely.",
    answer: "(2x + 5)(x + 2)",
    hints: [
      "Compute ac first, then hunt the pair by ac and b - not by c alone.",
      "ac = 20, b = 9: pair 5 and 4. Split: 2x^2 + 5x + 4x + 10.",
      "Group: x(2x + 5) + 2(2x + 5) - brackets match. Write the two factors.",
    ],
    wrongFeedback: "With a != 1 the middle term is built from ac, not c. The pair multiplies to ac and adds to b - the a is part of the hunt now.",
  },
  {
    n: 2, type: "short",
    question: "Factor 3x^2 - 5x - 2 completely.",
    answer: "(3x + 1)(x - 2)",
    hints: [
      "ac is negative (-6): the pair has opposite signs, and the bigger one takes b's sign (negative here).",
      "Pair: -6 and +1 (product -6, sum -5). Split: 3x^2 - 6x + x - 2.",
      "Group: 3x(x - 2) + 1(x - 2). Write the factors.",
    ],
    wrongFeedback: "ac = -6; the pair multiplying to -6 and adding to -5 is -6 and +1. Split: 3x^2 - 6x + x - 2 = 3x(x - 2) + (x - 2) = (3x + 1)(x - 2). A pair that only multiplies right (like -3 and 2) fails the sum.",
  },
  {
    n: 3, type: "short",
    question: "Factor x^2 - 49 completely.",
    answer: "(x - 7)(x + 7)",
    hints: [
      "Which kind is this - is there a middle term at all? Read it as a trinomial with b = 0.",
      "The roots: sqrt(x^2) = x, sqrt(49) = 7. The pair is +7, -7.",
      "Write (root - root)(root + root) with 7.",
    ],
    wrongFeedback: "Difference of squares: both terms are perfect squares (x^2 and 49 = 7^2) joined by a minus. The factors are the roots, once with + and once with -: (x - 7)(x + 7).",
  },
  {
    n: 4, type: "mc",
    question: "3x^2 + 14x + 8 factors as:",
    choices: ["(3x + 2)(x + 4)", "(3x + 4)(x + 2)", "(3x + 8)(x + 1)", "(3x + 1)(x + 8)"], answer: "(3x + 2)(x + 4)",
    hints: [
      "All four options have constants multiplying to 8 (2*4, 4*2, 8*1, 1*8), so the constant cannot decide it - test the middle instead: you need a split pair of ac = 24 adding to b = 14.",
      "The constant pairs give middle splits: A -> 12x and 2x (sum 14); B -> 6x and 4x (10); C -> 3x and 8x (11); D -> 24x and x (25). Only one sums to b.",
      "A: 3x^2 + 12x + 2x + 8 groups to (3x + 2)(x + 4). Confirm by expanding.",
    ],
    wrongFeedback: "Every option's constants multiply to 8, so the constant test cannot separate them - the middle term must. Only (3x + 2)(x + 4) expands with 12x + 2x = 14x; the others give 10x, 11x and 25x.",
  },
  {
    n: 5, type: "short",
    question: "Factor 4x^2 - 25 completely.",
    answer: "(2x - 5)(2x + 5)",
    hints: [
      "Square roots of each term: sqrt(4x^2) and sqrt(25).",
      "Roots: 2x and 5.",
      "Write (2x - 5)(2x + 5) and verify: the middle partials +10x and -10x cancel, constants give -25.",
    ],
    wrongFeedback: "Expand (2x - 5)^2: you get 4x^2 - 20x + 25 - a middle term appears and the constant flips. Difference of squares needs the CONJUGATE pair: (2x - 5)(2x + 5), whose middle partials cancel.",
  },
  {
    n: 6, type: "short",
    question: "Factor 6x^2 + 11x + 3 completely.",
    answer: "(2x + 3)(3x + 1)", accept: ["(3x + 1)(2x + 3)"],
    hints: [
      "ac = 18, b = 11. List pairs of 18 with their sums.",
      "Pair 9 and 2. Split: 6x^2 + 9x + 2x + 3.",
      "Group: 3x(2x + 3) + 1(2x + 3). Write the factors.",
    ],
    wrongFeedback: "ac = 18; the pair multiplying to 18 and adding to 11 is 9 and 2. Split: 6x^2 + 9x + 2x + 3 = 3x(2x + 3) + (2x + 3) = (2x + 3)(3x + 1).",
  },
  {
    n: 7, type: "short",
    question: "A rectangle's area is 2x^2 + 5x - 12. Find expressions for its two side lengths.",
    answer: "(2x - 3) and (x + 4)", accept: ["(2x - 3)(x + 4)"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "2x² + 5x - 12",
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its area is 2x² + 5x - 12, and the ? sides are its two side lengths. The sides are the factors — run the ac hunt, split the middle term, and group.",
    },
    hints: [
      "Sides are factors. ac = -24, b = +5: opposite signs, bigger one positive.",
      "Pair: +8 and -3. Split: 2x^2 + 8x - 3x - 12.",
      "Group: 2x(x + 4) - 3(x + 4). Write the two sides.",
    ],
    wrongFeedback: "The sides are the factors: ac = -24; the pair adding to +5 is +8 and -3. Split: 2x^2 + 8x - 3x - 12 = 2x(x + 4) - 3(x + 4) = (2x - 3)(x + 4).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana factored 2x^2 + 3x - 5 as (2x + 5)(x + 1). Expand her answer, identify every coefficient that disagrees with the target, and produce the correct factorization.",
    answer: "Ana's form expands to 2x^2 + 7x + 5: her middle coefficient (7, not 3) and constant (+5, not -5) are both wrong - with c negative, the constants cannot both be positive. Correct: ac = -10, pair +5 and -2: 2x^2 + 5x - 2x - 5 = x(2x + 5) - 1(2x + 5) = (2x + 5)(x - 1).",
    accept: ["(2x + 5)(x - 1)"],
    hints: [
      "Expand (2x + 5)(x + 1) and line its three coefficients up against 2, +3, -5.",
      "Two disagree. The constant alone convicts her: (+5)(+1) = +5, but c = -5 - so one constant MUST be negative. Now run the ac method: pair of -10 adding to +3.",
      "Pair: +5, -2. Split 2x^2 + 5x - 2x - 5 and group - the shared bracket is (2x + 5). Write the factors and expand to confirm all three coefficients.",
    ],
    wrongFeedback: "Expand Ana's answer first: (2x + 5)(x + 1) = 2x^2 + 7x + 5 - the middle coefficient AND the constant both disagree, and with c negative the constants cannot both be positive. The ac pair is +5 and -2: (2x + 5)(x - 1).",
  },
  {
    n: 9, type: "short",
    question: "Factor 9x^2 - 16 completely.",
    answer: "(3x - 4)(3x + 4)",
    hints: [
      "Difference of squares: roots of 9x^2 and 16?",
      "Roots: 3x and 4.",
      "Write (root - root)(root + root).",
    ],
    wrongFeedback: "Difference of squares with coefficients: 9x^2 = (3x)^2 and 16 = 4^2. The factors are the roots with opposite signs: (3x - 4)(3x + 4). Do not forget the 3 travels with the x.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 4x^2 + 8x + 3 completely, then verify by expanding your factors.",
    answer: "(2x + 1)(2x + 3). Verification: 4x^2 + 6x + 2x + 3 = 4x^2 + 8x + 3.",
    accept: ["(2x + 1)(2x + 3)"],
    hints: [
      "First question of the whole unit: is there a GCF? (4, 8, 3 - no.) Then ac and b.",
      "ac = 12, b = 8: pair 6 and 2. Split: 4x^2 + 6x + 2x + 3.",
      "Group: 2x(2x + 3) + 1(2x + 3). Write the factors, then expand all four partials and match coefficients.",
    ],
    wrongFeedback: "ac = 12; the pair multiplying to 12 and adding to 8 is 2 and 6. Split: 4x^2 + 2x + 6x + 3 = 2x(2x + 1) + 3(2x + 1) = (2x + 1)(2x + 3).",
  },
];

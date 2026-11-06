// Lesson G9U03 L7 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L7_GOAL =
  "I can look at any polynomial problem from this unit, choose the right move - combine, subtract with a flip, expand, factor out a GCF, product-sum, difference of squares, or declare non-factorable - and carry it out with a check.";

export const G9U03L7_VOCAB = [
  { term: "Factor (verb)", def: "rewrite a polynomial as a product: the reverse of expanding." },
  { term: "Greatest common factor (GCF) of the terms", def: "the largest common factor: the GCF of the coefficients, times the lowest power of the variable that appears in every term." },
  { term: "Product-sum method", def: "to factor x^2 + bx + c: find two integers with product c and sum b; they become the constants in (x + p)(x + q)." },
  { term: "Difference of squares", def: "a binomial of the form a^2 - b^2, which always factors as (a - b)(a + b)." },
];

export const G9U03L7_TEACHING = {
  workedExample:
    "Three problems, three different first moves. Problem 1: Simplify (2x^2 + 3x - 4) - (x^2 - 5x + 1). The - between brackets says: flip, then combine. Flip: -x^2 + 5x - 1. Combine: x^2 + 8x - 5. Problem 2: Expand (x + 2)(x^2 - x + 3). The x between brackets says: grid, 2 x 3 = six cells. Cells: x^3, -x^2, 3x, 2x^2, -2x, 6 - combine: x^3 + x^2 + x + 6. Problem 3: Factor 3x^2 + 12x + 9. \"Rewrite as a product\" says: factor - and the FIRST factoring move is always the GCF. GCF is 3: 3(x^2 + 4x + 3). Now the bracket is an x^2 + bx + c: pair product 3, sum 4 - (1, 3). Fully factored: 3(x + 1)(x + 3). Verify the inner factoring: (x + 1)(x + 3) = x^2 + 4x + 3. Say it plainly: the operation symbol in the problem is the instruction. Read it before touching a single term.",
  selfExplanation: {
    prompt: "Why did Problem 3 need the GCF step BEFORE product-sum?",
    choices: [
      "Product-sum only applies to a trinomial whose x^2 coefficient is 1. Removing the GCF of 3 first produced exactly that form inside the bracket",
      "Because 3 is a prime number",
      "Because product-sum works on any trinomial once the terms are in descending order",
    ],
    answer: "Product-sum only applies to a trinomial whose x^2 coefficient is 1. Removing the GCF of 3 first produced exactly that form inside the bracket",
  },
  paired: "Factor 2x^2 - 8x + 6 completely. -> 2(x - 1)(x - 3) (GCF 2 out: 2(x^2 - 4x + 3); pair product 3, sum -4: -1 and -3. Check inner: (x - 1)(x - 3) = x^2 - 4x + 3)",
  faded:
    "\"Expand (x - 4)(x^2 + 3x - 2): the six cells are x^3, 3x^2, -2x, ___, ___, +8.\" -> -4x^2 and -12x (the -4 row crossing x^2 and 3x; full result: x^3 - x^2 - 14x + 8)",
};

export const G9U03L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify (3x^2 - x + 4) + (2x^2 + 5x - 6).",
    answer: "5x^2 + 4x - 2",
    hints: [
      "The + between brackets: brackets off unchanged, then group by degree.",
      "Groups: (3x^2, 2x^2), (-x, 5x), (4, -6).",
      "Group sums: 5x^2; 4x; -2. Assemble in descending order.",
    ],
    wrongFeedback:
      "Combine like terms: 3x^2 + 2x^2 = 5x^2; -x + 5x = 4x; 4 - 6 = -2: 5x^2 + 4x - 2.",
  },
  {
    n: 2, type: "short",
    question: "Simplify (6x^2 + 3x - 1) - (2x^2 - x + 4).",
    answer: "4x^2 + 4x - 5",
    hints: [
      "The - between brackets: flip every sign in the second bracket FIRST, in writing.",
      "Flipped: -2x^2 + x - 4. Note -(-x) = +x.",
      "Group sums: 4x^2; 3x + x = 4x; -1 - 4 = -5. Assemble.",
    ],
    wrongFeedback:
      "Flip the subtracted bracket first: -(2x^2 - x + 4) = -2x^2 + x - 4. Then 6x^2 - 2x^2 = 4x^2, 3x + x = 4x, -1 - 4 = -5: 4x^2 + 4x - 5.",
  },
  {
    n: 3, type: "short",
    question: "Expand -2x(3x^2 - x + 5).",
    answer: "-6x^3 + 2x^2 - 10x",
    hints: [
      "A monomial x trinomial: three products, each with its own sign decision.",
      "Products: -2x·3x^2; -2x·(-x); -2x·5. The middle one is negative x negative.",
      "Products: -6x^3; +2x^2; -10x. Assemble in descending order.",
    ],
    wrongFeedback:
      "Distribute -2x to all three terms: -6x^3, +2x^2 (negative · negative), -10x: -6x^3 + 2x^2 - 10x.",
  },
  {
    n: 4, type: "mc",
    question: "(x + 6)(x - 6) equals:",
    choices: ["x^2 + 36", "x^2 - 12x - 36", "x^2 - 36", "x^2 + 12x - 36"], answer: "x^2 - 36",
    hints: [
      "Recognize the shape: the two factors differ only in sign. What happened to the middle term when this pattern appeared in L6?",
      "Cells: x^2, -6x, +6x, -36. The x-cells are opposites.",
      "The x-cells cancel to 0 and the constant is -36. Find the option with no x-term and constant -36 (this is the difference-of-squares pattern inside an expansion).",
    ],
    wrongFeedback:
      "This is a difference of squares in reverse: (x + 6)(x - 6) = x^2 - 36 - the middle terms +6x and -6x cancel.",
  },
  {
    n: 5, type: "short",
    question: "Expand (2x + 3)(x - 5).",
    answer: "2x^2 - 7x - 15",
    hints: [
      "Four cells; the first row carries the coefficient 2.",
      "Cells: 2x·x; 2x·(-5); 3·x; 3·(-5).",
      "Cells: 2x^2; -10x; 3x; -15. The x-cells combine to -7x. Assemble.",
    ],
    wrongFeedback:
      "Cells: 2x^2, -10x, 3x, -15. The x-cells combine to -7x (not -13x - watch the signs): 2x^2 - 7x - 15.",
  },
  {
    n: 6, type: "short",
    question: "Factor 10x^2 + 15x completely.",
    answer: "5x(2x + 3)",
    hints: [
      "\"Factor completely\" - one move only here: the GCF. GCF(10, 15) and the shared power?",
      "GCF is 5x. Divide each term by it.",
      "Quotients: 2x and 3. Write the product - then glance at the bracket: nothing more can come out.",
    ],
    wrongFeedback:
      "GCF(10, 15) = 5 with one shared x: 5x(2x + 3). Dividing 10x^2 by 5x gives 2x, and 15x by 5x gives 3.",
  },
  {
    n: 7, type: "short",
    question: "Factor x^2 - x - 20.",
    answer: "(x - 5)(x + 4)",
    hints: [
      "Product -20, sum -1: opposite signs, and the larger constant carries the negative sign (b = -1).",
      "Pairs for 20: (1, 20), (2, 10), (4, 5). With opposite signs, which pair differs by exactly 1?",
      "5 and 4: make the 5 negative, the 4 positive: sum -5 + 4 = -1. Write the two binomials.",
    ],
    wrongFeedback:
      "Product -20, sum -1: opposite signs, larger constant negative - -5 and +4: (x - 5)(x + 4). Expand to check: x^2 - x - 20 ✓.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah expands (x - 2)(x^2 + 3x + 1) and gets x^3 + x^2 + 7x - 2. Expand carefully yourself, find his error, and give the correct expansion.",
    answer: "x^3 + x^2 - 5x - 2",
    accept: ["x^3 + x^2 - 5x - 2"],
    hints: [
      "Don't trust Noah's grouping - rebuild all six cells yourself, row by row: the x-row, then the -2-row.",
      "x-row: x^3, 3x^2, x. -2-row: -2x^2, -6x, -2. Compare your cells with Noah's result degree by degree: x^3 matches, x^2 group 3 - 2 = 1 matches, constant -2 matches - only the x-group disagrees.",
      "x-group: 1x + (-6x) = -5x, not +7x. State the dropped-sign error and assemble the corrected expansion.",
    ],
    wrongFeedback:
      "Rebuild all six cells: x-row x^3, 3x^2, x; -2-row -2x^2, -6x, -2. The x-group is x - 6x = -5x - Noah dropped the negative sign on the -2 row's middle product.",
  },
  {
    n: 9, type: "short",
    question: "The area of a rectangular banner is x^2 + 11x + 30 square units. (a) Factor the area to find expressions for the banner's length and width. (b) If x = 4, find the actual area, and confirm it using your factored form.",
    answer: "(a) (x + 5) and (x + 6) units. (b) Area = 4^2 + 11·4 + 30 = 16 + 44 + 30 = 90 square units; factored check: (4 + 5)(4 + 6) = 9 · 10 = 90.",
    accept: ["(a) (x + 5)(x + 6) (b) 90 square units", "(x + 5)(x + 6); area 90"],
    hints: [
      "Part (a) is product-sum on the area: product 30, sum 11. Part (b) evaluates BOTH forms at x = 4 - they must agree.",
      "Pairs of 30: (1, 30), (2, 15), (3, 10), (5, 6). The last pair sums to 11.",
      "Sides: the binomials with constants 5 and 6. At x = 4 they become 9 and 10; 9 · 10 = 90, matching the direct evaluation 16 + 44 + 30. Assemble both parts.",
    ],
    wrongFeedback:
      "Part (a): pairs of 30 adding to 11 are 5 and 6, so the sides are (x + 5) and (x + 6). Part (b): substitute x = 4 into the original: 16 + 44 + 30 = 90 square units.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) By expanding, determine whether (x + 3)(x - 7) and x^2 - 4x - 21 are equivalent. (b) A classmate claims the factored form of x^2 - 4x - 21 is (x - 3)(x + 7). Refute or accept the claim, with evidence.",
    answer: "(a) Equivalent (b) Refuted - correct form (x + 3)(x - 7)",
    accept: ["(a) Equivalent (b) Refuted - correct form (x + 3)(x - 7)", "(a) Yes (b) No - it is (x + 3)(x - 7)"],
    hints: [
      "Both parts are settled the same way: expand the claim and compare, term by term, with the target.",
      "Part (a) cells: x^2, -7x, 3x, -21. Part (b) cells: x^2, 7x, -3x, -21. The two expansions differ only in the x-group's sign - that is the whole story.",
      "(a) x-group: -7 + 3 = -4 - match. (b) x-group: 7 - 3 = +4 - mismatch. Write both verdicts with their expansions as evidence.",
    ],
    wrongFeedback:
      "Multiplying to c is only half the contract - the pair must also ADD to b. Expand the claim: the expansion is the only judge, and it checks both halves at once.",
  },
];

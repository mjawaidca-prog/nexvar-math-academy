// Lesson C10U04 L7 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L7_GOAL =
  "I can move fluently among everything in this unit — prime factorizations, GCF and LCM problems, perfect powers, ordering — and I can rewrite a radical in simplest form (mixed radical) or as an entire radical, checking each rewrite by squaring or cubing it back.";

export const C10U04L7_VOCAB = [
  { term: "Mixed radical", def: "a radical with a coefficient outside: 6√2. The radicand is left as small as possible." },
  { term: "Entire radical", def: "a radical with no coefficient outside: √72. The whole value lives under one radical sign." },
  { term: "Simplest form", def: "a mixed radical whose radicand has no perfect-square factor (for index 2) or perfect-cube factor (for index 3) left inside: √72 rewritten as 6√2 is in simplest form." },
];

export const C10U04L7_TEACHING = {
  workedExample:
    "Express √72 in simplest form. Step 1: Find the largest perfect-square factor of 72: 72 = 36 × 2. Step 2: The root of the perfect square comes OUTSIDE: √72 = √36 × √2 = 6√2. Step 3: Check by squaring the answer: (6√2)² = 6² × (√2)² = 36 × 2 = 72 ✓ — the rewrite is exact, not an approximation. Step 4: Cube version: ∛54 = ∛(27 × 2) = 3∛2; check: (3∛2)³ = 27 × 2 = 54 ✓ Say it plainly: you extract the ROOT of the perfect-power factor (36 -> 6), never the factor itself.",
  selfExplanation: {
    prompt: "Why does √72 become 6√2 and not 36√2?",
    choices: [
      "What leaves the radical is the square root of the perfect-square factor: √36 = 6, not 36",
      "Because coefficients must be single digits",
      "Because the coefficient outside a radical is the perfect-square factor itself",
    ],
    answer: "What leaves the radical is the square root of the perfect-square factor: √36 = 6, not 36",
  },
  paired: "Express √147 in simplest form. -> 7√3 (147 = 49 × 3; √49 = 7 comes out; check: (7√3)² = 49 × 3 = 147 ✓).",
  faded:
    "\"√180 = √(36 × ___) = ___√5\" -> 5; 6",
};

export const C10U04L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Express √98 in simplest form.",
    answer: "7√2", accept: ["7sqrt(2)"],
    wrongFeedback: "Hunt the largest square factor: 98 = 49 × 2, and what comes out is √49 = 7 — giving 7√2. (49√2 squares to 4,802, not 98: the factor itself never comes out.)",
    hints: [
      "Hunt for the largest perfect-square factor of 98 — start from the top of the square list.",
      "98 is even, and half of it, 49, is itself a perfect square.",
      "Write the radicand as (perfect square) × (leftover); only the root of the perfect square comes outside.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Express 4√6 as an entire radical.",
    answer: "√96", accept: ["sqrt(96)"],
    wrongFeedback: "Going IN, the coefficient is squared: 4 enters as 16, so 4√6 = √(16 × 6) = √96. Writing √24 multiplied the 4 in unsquared — the square is the toll for crossing the radical sign.",
    hints: [
      "On the way IN, what happens to the coefficient — for a square root, it is…?",
      "Square the 4 first, then multiply by the radicand already inside.",
      "16 × 6 gives the new radicand; check by simplifying your answer back.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is √300 in simplest form?",
    choices: ["10√3", "3√10", "100√3", "5√12"], answer: "10√3",
    wrongFeedback: "Simplest form leaves no square factor inside: 300 = 100 × 3 gives 10√3. 5√12 is EQUAL in value, but its radicand 12 = 4 × 3 still hides a square — equal is not the same as simplest.",
    hints: [
      "Simplest form means the radicand has no perfect-square factor left. Test each option's radicand.",
      "D's radicand 12 = 4 × 3 still has one — equal is not the same as simplest.",
      "Factor 300 looking for the biggest square: 300 = 100 × 3, and 100 is the largest square on the list.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Express ∛80 in simplest form.",
    answer: "2∛10", accept: ["2cbrt(10)"],
    wrongFeedback: "For index 3, hunt a perfect-CUBE factor: 80 = 8 × 10, and ∛8 = 2 comes out, leaving 2∛10. Check: (2∛10)³ = 8 × 10 = 80. (54's cube factor was 27 — this radicand's is 8.)",
    hints: [
      "For index 3 you hunt perfect-CUBE factors, not squares.",
      "80 = 8 × 10 — and 8 is a perfect cube.",
      "The cube root of the perfect-cube factor goes outside; the leftover stays in.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square photograph has area 128 cm². (a) Write its exact side length as a mixed radical in simplest form. (b) Give the side length to the nearest tenth of a centimetre.",
    answer: "(a) 8√2 cm; (b) ≈ 11.3 cm", accept: ["(a) 8√2 cm (128 = 64 × 2; √64 = 8). (b) ≈ 11.3 cm (8√2 ≈ 8 × 1.4142 ≈ 11.31)", "8sqrt(2) cm; 11.3 cm"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "128 cm²",
        },
      ],
      caption:
        "The photograph: a square of area 128 cm², so its ? side is the number whose square is 128. Extract the largest perfect-square factor for the exact side, then approximate it.",
    },
    wrongFeedback: "The side is √128 = √(64 × 2) = 8√2 cm. For the decimal, 8 × 1.4142 ≈ 11.31, so ≈ 11.3 cm. An answer of √128 alone is exact but not in simplest form — part (a) asks for the rewrite.",
    hints: [
      "The side is √128 — which simplest-form move from the worked example applies?",
      "128 = 64 × 2, and 64 is the largest square factor. Take its root outside.",
      "For (b), use √2 ≈ 1.4142 and multiply by your coefficient, then round to one decimal.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Find GCF(105, 140) and LCM(105, 140).",
    answer: "GCF = 35; LCM = 420", accept: ["GCF 35; LCM 420", "35; 420"],
    wrongFeedback: "105 = 3 × 5 × 7 and 140 = 2² × 5 × 7. Shared at smaller exponents: 5 × 7 = 35 (the GCF). All primes at larger exponents: 2² × 3 × 5 × 7 = 420 (the LCM). Audit: 35 × 420 = 14,700 = 105 × 140.",
    hints: [
      "Factor both numbers first (both end in 0 or 5 — an easy prime to start with).",
      "GCF: shared primes at smaller exponents. LCM: all primes at larger exponents.",
      "Audit with the product check from L2: GCF × LCM must equal 105 × 140.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Use prime factorization to decide: is 9,261 a perfect square, a perfect cube, both, or neither? Give any exact root.",
    answer: "Perfect cube only; ∛9,261 = 21", accept: ["Perfect cube only; ∛9,261 = 21 (9,261 = 3³ × 7³ — digit sum 18, so divide by 3 repeatedly: 9,261 -> 3,087 -> 1,029 -> 343 = 7³. Exponents 3 and 3 are multiples of 3 (cube ✓) but odd (not square ✗). Root: 3 × 7 = 21; check 21³ = 9,261 ✓)"],
    wrongFeedback: "Divide by 3 three times (digit sum 18): 9,261 -> 3,087 -> 1,029 -> 343 = 7³, so 9,261 = 3³ × 7³. Exponents 3 and 3 are multiples of 3 (cube ✓) but odd (square ✗): perfect cube only, and ∛9,261 = 3 × 7 = 21.",
    hints: [
      "The digit sum is 18 — which prime should you divide by first, and how many times?",
      "After three divisions you reach 343. Recognize it: 7³ = 343.",
      "Collect the factorization as two prime powers, then run both exponent tests from L3.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam simplifies √50 and writes: \"50 = 25 × 2, and 25 is the biggest perfect-square factor, so √50 = 25√2.\" Find Sam's mistake and give the correct simplest form.",
    answer: "√50 = 5√2", accept: ["Sam brought the perfect-square factor itself outside instead of its square root. What leaves the radical is √25 = 5, so √50 = 5√2. Sam's version fails its own check: (25√2)² = 625 × 2 = 1,250 ≠ 50, while (5√2)² = 25 × 2 = 50 ✓."],
    wrongFeedback: "What leaves the radical is the SQUARE ROOT of the perfect-square factor: √25 = 5, so √50 = 5√2. Sam's version fails its own check: (25√2)² = 1,250, not 50.",
    hints: [
      "Audit Sam's answer the clinic way: square 25√2. Do you get 50?",
      "The factor 25 was right — the mistake is what form of 25 comes outside. What is √25?",
      "Rebuild: radicand = 25 × 2; the root of the square factor goes outside, the 2 stays in; then square your answer to audit it.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: √30, 11/2, 5.6, 4√2.",
    answer: "√30 < 11/2 < 5.6 < 4√2", accept: ["√30, 11/2, 5.6, 4√2"],
    wrongFeedback: "Turn 4√2 into an entire radical: √(16 × 2) = √32 ≈ 5.66 — the largest entry, not the smallest-looking. Decimals: √30 ≈ 5.48, 11/2 = 5.50, 5.6, 5.66.",
    hints: [
      "One entry is a mixed radical — turn it into an entire radical so all four can be compared as roots and decimals.",
      "4√2 = √(16 × 2) = √32, and √30 < √32 settled the radical pair; √32 ≈ 5.66 (5.6² = 31.36 < 32 < 5.7² = 32.49).",
      "Decimals: 5.48, 5.50, 5.60, 5.66 — read off the order, writing the numbers in their original forms.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The side of a square is 5√3 cm. (a) Write the side length as an entire radical. (b) Find the exact area of the square.",
    answer: "(a) √75 cm; (b) 75 cm²", accept: ["(a) √75 cm (5 enters as 5² = 25; √(25 × 3) = √75). (b) 75 cm² (area = (5√3)² = 25 × 3 = 75 — which is exactly why part (a)'s radicand had to be 75: the check closes the loop)", "sqrt(75) cm; 75 cm²"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["5√3 cm", "5√3 cm", "5√3 cm", "5√3 cm"],
          areaLabel: "?",
        },
      ],
      caption:
        "The square as given: every side is 5√3 cm, and the ? is its area. For (a) the coefficient moves inside; for (b) square the side in two parts — coefficient squared, times (√3)².",
    },
    wrongFeedback: "(a) The 5 enters as 5² = 25: √(25 x 3) = √75 cm. (b) Area = (5√3)² = 25 x 3 = 75 cm² - part (b) is part (a)'s built-in check.",
    hints: [
      "For (a): the coefficient goes in squared — what is 5², and what does it multiply?",
      "For (b): area = side². Square the mixed radical in two parts: coefficient squared, times (√3)².",
      "(√3)² = 3 by definition, so the area is 25 × 3 — a whole number, as the area of this square must be. Compare with your part (a) radicand: they must match.",
    ],
  },
];

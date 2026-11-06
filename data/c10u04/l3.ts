// Lesson C10U04 L3 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L3_GOAL =
  "I can decide — concretely, from a prime factorization — whether a whole number is a perfect square, a perfect cube, both, or neither, and I can find the exact square root of a perfect square and the exact cube root of a perfect cube.";

export const C10U04L3_VOCAB = [
  { term: "Perfect square", def: "a whole number that is the square of a whole number: 36 = 6². Pictured as a square array of dots." },
  { term: "Perfect cube", def: "a whole number that is the cube of a whole number: 27 = 3³. Pictured as a cube built from unit cubes." },
  { term: "Square root", def: "√n asks: \"what non-negative number, squared, gives n?\" √36 = 6. The symbol √ always means this principal (non-negative) root." },
  { term: "Cube root", def: "∛n asks: \"what number, cubed, gives n?\" ∛27 = 3, and ∛(−27) = −3: cube roots of negatives exist, because a negative cubed is negative." },
];

export const C10U04L3_TEACHING = {
  workedExample:
    "Is 216 a perfect square? A perfect cube? Step 1: Factor: 216 = 2³ × 3³. Step 2: Square test — in a perfect square, EVERY exponent is even (the number is built from pairs). 216's exponents are 3 and 3, both odd -> NOT a perfect square. Step 3: Cube test — in a perfect cube, EVERY exponent is a multiple of 3 (the number is built from triples). 3 and 3 qualify -> 216 IS a perfect cube. Step 4: Its cube root takes one from each triple: ∛216 = 2 × 3 = 6. Check: 6³ = 216 ✓ And 144 = 2⁴ × 3²: exponents 4 and 2 are both even -> perfect square, √144 = 2² × 3 = 12 (halve the exponents). But 2 is not a multiple of 3 -> not a perfect cube. Say it plainly: pairs for squares, triples for cubes — read the exponents.",
  selfExplanation: {
    prompt: "Why does halving the exponents give the square root of a perfect square?",
    choices: [
      "Squaring doubles each exponent in the factorization, so the root has exactly half of each exponent",
      "Because roots always make exponents smaller by 2",
      "Because taking a root subtracts 2 from every exponent",
    ],
    answer: "Squaring doubles each exponent in the factorization, so the root has exactly half of each exponent",
  },
  paired: "Decide for 729 = 3⁶: perfect square? perfect cube? Give every exact root. -> Both. Exponent 6 is even -> perfect square, √729 = 3³ = 27 (check: 27² = 729 ✓). Exponent 6 is a multiple of 3 -> perfect cube, ∛729 = 3² = 9 (check: 9³ = 729 ✓).",
  faded:
    "\"512 = 2⁹. The exponent 9 is a multiple of ___, so 512 is a perfect ___; ∛512 = 2^__ = ___. It is not a perfect square because 9 is not ___.\" -> 3; cube; 3; 8; even",
};

export const C10U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 256 a perfect square? If it is, give its square root.",
    answer: "Yes — √256 = 16", accept: ["Yes — √256 = 16 (256 = 2⁸; exponent 8 is even; halve it: 2⁴ = 16; check 16² = 256)", "sqrt(256) = 16"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "256",
        },
      ],
      caption:
        "A square of area 256: its side — the same on all four edges — is the whole number whose square is 256, if one exists. That side is both the repeated factor and the root.",
    },
    wrongFeedback: "256 = 2⁸. The exponent 8 is even, so 256 IS a perfect square, and halving the exponent gives the root: 2⁴ = 16. Check: 16² = 256.",
    hints: [
      "What do you factor first?",
      "256 is a power of a single prime: halve it repeatedly and count — 256 -> 128 -> 64 -> 32 -> 16 -> 8 -> 4 -> 2, so 256 = 2⁸.",
      "The exponent is even, so it is a perfect square; the root has half the exponent: 2⁴.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Evaluate ∛2,744.",
    answer: "14", accept: ["14 (2,744 = 2³ × 7³; ∛2,744 = 2 × 7 = 14; check 14³ = 2,744)", "cuberoot(2744) = 14", "2744^(1/3) = 14"],
    wrongFeedback: "Factor before guessing: 2,744 = 2³ × 7³, so the root takes one prime from each triple: 2 × 7 = 14. Check: 14³ = 2,744. (8 was the faded step's ∛512 — this cube is a different number.)",
    hints: [
      "\"Cube root\" asks: what number, cubed, gives 2,744?",
      "Halve 2,744 three times: 2,744 -> 1,372 -> 686 -> 343, and 343 is a famous cube.",
      "So 2,744 = 2³ × 7³. The root takes one prime from each triple: 2 × 7.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is BOTH a perfect square and a perfect cube?",
    choices: ["64", "100", "216", "144"], answer: "64",
    wrongFeedback: "Both tests at once: the exponents must be even AND multiples of 3 — multiples of 6. 64 = 2⁶ passes both; 100 and 144 are squares only, and 216 is a cube only.",
    hints: [
      "A number that is both must have all exponents even AND multiples of 3 — so all exponents are multiples of 6.",
      "Factor the options: 100 = 2² × 5² (square only), 216 = 2³ × 3³ (cube only), 144 = 2⁴ × 3² (square only).",
      "One option is a single prime power whose exponent is a multiple of 6.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A square garden plot has area 289 m². What is its side length?",
    answer: "17 m", accept: ["17 m (side = √289; 289 = 17²)", "17"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "289 m²",
        },
      ],
      caption:
        "The garden plot: a square of area 289 m², so each side is the number whose square is 289. Bracket it between whole metres first, then test the candidates whose squares can end in 9.",
    },
    wrongFeedback: "The side is √289. Bracket: 15² = 225 and 20² = 400; squares ending in 9 come from roots ending in 3 or 7 — and 17² = 289 exactly, so the side is 17 m.",
    hints: [
      "Side × side = area, so the side is which root of 289?",
      "Bracket it: 15² = 225 and 20² = 400, so the side is between 15 and 20. Numbers ending in 9 come from roots ending in 3 or 7.",
      "Test the candidates ending in 7 near the top of your bracket: 17² = 289 exactly.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A cube-shaped storage box has volume 1,331 cm³. What is the length of one edge?",
    answer: "11 cm", accept: ["11 cm (edge = ∛1,331 = 11; check 11³ = 1,331)", "11"],
    wrongFeedback: "The edge is ∛1,331. Bracket: 10³ = 1,000 and 12³ = 1,728, so the edge is between 10 and 12 — and cubes ending in 1 come only from roots ending in 1: 11. Check: 11³ = 1,331.",
    hints: [
      "Edge × edge × edge = volume, so which root do you need?",
      "Bracket it: 10³ = 1,000 and 12³ = 1,728, so the edge is between 10 and 12. Cubes ending in 1 come from roots ending in 1 — there is only one candidate in the bracket.",
      "Cubes end in the same digit as their root's cube: only a root ending in 1 gives a cube ending in 1. Test 11³.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve x² = 196, giving all solutions.",
    answer: "x = 14 and x = −14 (x = ±14)", accept: ["x = 14 and x = −14 (x = ±14) — the equation asks for every number whose square is 196; the negative root is written −√196", "x = +/-14", "x = 14, x = -14"],
    visual: {
      kind: "numberLine",
      min: -16,
      max: 16,
      step: 2,
      points: [
        { value: -14, label: "?", tone: "attention" },
        { value: 14, label: "?", tone: "attention" },
      ],
      caption:
        "Solutions come in a mirrored pair — equally far from 0 on both sides. Read the distance off the axis: both ? points stand at that distance.",
    },
    wrongFeedback: "The equation asks for EVERY number whose square is 196 — there are two: 14 and −14. Giving only 14 answers the radical question (√196 = 14), not the equation.",
    hints: [
      "How many numbers square to give a positive number like 196?",
      "The principal root √196 is one of them — what is it? (Check: 14² = 196.)",
      "Every positive square has a matching negative: if 14 works, so does the number with the same size and the opposite sign.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Use prime factorization to decide: is 340 a perfect square?",
    answer: "No", accept: ["No (340 = 2² × 5 × 17; the exponents of 5 and 17 are 1 — odd — so 340 cannot be a perfect square)"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "340",
        },
      ],
      caption:
        "A square of area 340: a whole-number side exists only if every exponent in 340's prime factorization is even. Factor 340 and run the exponent test — the ? side is there to be decided, not assumed.",
    },
    wrongFeedback: "Factor fully: 340 = 2² × 5 × 17. The 5 and 17 carry exponent 1 — odd — so 340 fails the every-exponent-even test: not a perfect square, however square its 2² looks.",
    hints: [
      "What must be true of every exponent in a perfect square?",
      "Factor 340: pull out the 2s first (340 -> 170 -> 85), then factor what remains.",
      "The factorization is 2² × 5 × 17. Check each exponent against the square test.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tomas says: \"√196 = ±14, because both 14 and −14 square to give 196.\" Find Tomas's mistake and state what √196 actually equals.",
    answer: "√196 = 14", accept: ["Tomas has merged two different questions. It is true that the equation x² = 196 has two solutions, x = 14 and x = −14. But the radical symbol √ asks for the principal root — a single, non-negative number. √196 = 14. The −14 solution is written −√196; the ± belongs to the equation, not to √."],
    wrongFeedback: "Two different questions are being merged. The EQUATION x² = 196 has two solutions, ±14. The RADICAL √196 asks for the principal root only: 14. The ± belongs to the equation, never to √.",
    hints: [
      "Separate the claims: \"numbers whose square is 196\" versus \"the value of √196\". Are they the same question?",
      "Side lengths are computed with √ and can never be negative — which root must the symbol mean for that to work?",
      "Keep the ± with the equation x² = 196; the symbol itself returns only the non-negative root.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Evaluate ∛(−27), and explain in one sentence why this cube root exists when √(−27) does not (as a real number).",
    answer: "−3", accept: ["−3, because (−3)³ = −27. A negative number cubed is negative, so negative numbers have (real) cube roots; a negative number is never a square of a real number, so √ of a negative is not real."],
    wrongFeedback: "Sign first: a cube keeps its root's sign, so the root of −27 is negative: (−3)³ = −27. Squares are never negative, which is why √(−27) has no real value but ∛(−27) = −3 does. The item wants both the value and that reason.",
    hints: [
      "What number cubed gives −27? Think sign first: positive × positive × positive is positive, so the root must be…",
      "Test −3: (−3) × (−3) × (−3) = 9 × (−3).",
      "For the explanation, compare signs: an even power (square) of any real number is never negative; an odd power (cube) keeps the sign.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Using prime factorization, decide whether 1,728 is a perfect square, a perfect cube, both, or neither — and give every exact root that exists.",
    answer: "Perfect cube only; ∛1,728 = 12", accept: ["Perfect cube only; ∛1,728 = 12. (1,728 = 2⁶ × 3³. Cube test: exponents 6 and 3 are both multiples of 3 ✓, and the root takes a third of each: 2² × 3 = 12; check 12³ = 1,728 ✓. Square test: exponent 3 is odd ✗, so it is not a perfect square.)", "Cube only, root 12", "cuberoot(1728) = 12; cube only"],
    wrongFeedback: "Factor: 1,728 = 2⁶ x 3³. Cube test: both exponents are multiples of 3 ✓ - root takes a third of each: 2² x 3 = 12. Square test: the exponent 3 is odd ✗. Perfect cube only.",
    hints: [
      "Start with the factorization — 1,728 is even, so pull 2s: 1,728 -> 864 -> 432 -> 216, and you met 216 in this lesson's worked example.",
      "216 = 2³ × 3³ finishes the job: collect everything into 2⁶ × 3³.",
      "Run both tests on the exponents (6, 3): even? multiples of 3? Then build the root that passes by taking the matching fraction of each exponent.",
    ],
  },
];

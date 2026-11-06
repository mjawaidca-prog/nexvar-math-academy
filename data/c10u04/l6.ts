// Lesson C10U04 L6 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const C10U04L6_GOAL =
  "I can estimate the square root or cube root of a number that is not a perfect power — to the nearest whole number and to the nearest tenth — by bracketing it between perfect squares or cubes and refining with test values.";

export const C10U04L6_VOCAB = [
  { term: "Benchmark", def: "a known perfect square or cube used as a reference point: for √150 the benchmarks are 144 and 169." },
  { term: "Approximation", def: "a value close to the exact value, written with ≈ (\"is approximately\"): √150 ≈ 12.2. An approximation is not the number itself." },
  { term: "Consecutive integers", def: "whole numbers that follow one another with nothing between: 12 and 13 are consecutive; every non-perfect square root lives between two of them." },
];

export const C10U04L6_TEACHING = {
  workedExample:
    "Estimate √150 to the nearest tenth. Step 1: Bracket with consecutive squares: 12² = 144 < 150 < 169 = 13², so 12 < √150 < 13. Step 2: Position sense: 150 is 6 above 144 and 19 below 169 — the root hugs the bottom of its bracket, so expect ≈ 12.2, not 12.5. Step 3: Refine with tenths: 12.2² = 148.84 (distance from 150: 1.16); 12.3² = 151.29 (distance: 1.29). The smaller distance wins: √150 ≈ 12.2. Say it plainly: the estimate is a claim, and squaring is the audit. Every \"≈\" in this lesson is backed by two squared bounds.",
  selfExplanation: {
    prompt: "150 is not halfway between 144 and 169, and the answer is not 12.5. What actually decides between 12.2 and 12.3?",
    choices: [
      "The distances from 150 to the squares 12.2² and 12.3² — whichever squared guess lands closer to 150 names the nearer tenth",
      "The digit in the hundredths place",
      "Because the nearest tenth is decided by the digit after the decimal point",
    ],
    answer: "The distances from 150 to the squares 12.2² and 12.3² — whichever squared guess lands closer to 150 names the nearer tenth",
  },
  paired: "Estimate √62 to the nearest tenth. -> ≈ 7.9 (7² = 49 < 62 < 64 = 8². Tenths: 7.8² = 60.84, distance 1.16; 7.9² = 62.41, distance 0.41 -> 7.9.)",
  faded:
    "\"√5: 2² = 4 < 5 < 9 = 3², so √5 is between ___ and ___. 2.2² = 4.84 (distance ___) and 2.3² = 5.29 (distance ___), so √5 ≈ ___.\" -> 2; 3; 0.16; 0.29; 2.2",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 12,
      max: 13,
      step: 0.1,
      points: [
        { value: 12, label: "12 (12² = 144)" },
        { value: 12.25, label: "√150 ≈ 12.2", tone: "result" },
        { value: 13, label: "13 (13² = 169)" },
      ],
      caption:
        "The bracket: 144 < 150 < 169 traps √150 between 12 and 13 — and since 150 sits 6 above 144 but 19 below 169, √150 hugs the low end. Squaring the tenths: 12.2² = 148.84 (distance 1.16) beats 12.3² = 151.29 (distance 1.29), so √150 ≈ 12.2.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 7,
      max: 8,
      step: 0.1,
      points: [
        { value: 7, label: "7 (49)" },
        { value: 7.87, label: "√62 ≈ 7.9", tone: "result" },
        { value: 8, label: "8 (64)" },
      ],
      caption:
        "49 < 62 < 64 traps √62 between 7 and 8. Squaring the top tenths: 7.8² = 60.84 (distance 1.16) against 7.9² = 62.41 (distance 0.41) — the smaller distance wins: √62 ≈ 7.9.",
    } satisfies VisualSpec,
  },
};

export const C10U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate √45 to the nearest whole number.",
    answer: "7", accept: ["≈ 7"],
    wrongFeedback: "Bracket: 6² = 36 and 7² = 49. 45 is 9 above 36 but only 4 below 49 — the root keeps the same loyalty, so √45 ≈ 7, not 6.",
    hints: [
      "Which consecutive squares bracket 45?",
      "6² = 36 and 7² = 49. Is 45 nearer the bottom or the top of that bracket?",
      "Distances: 45 − 36 = 9 versus 49 − 45 = 4. The root keeps the same loyalty — pick the end whose square is closer.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Estimate √200 to the nearest tenth.",
    answer: "≈ 14.1", accept: ["14.1"],
    visual: {
      kind: "numberLine",
      min: 14,
      max: 15,
      step: 0.1,
      points: [
        { value: 14, label: "14 (196)" },
        { value: 14.14, label: "√200" },
        { value: 15, label: "15 (225)" },
      ],
      caption:
        "√200 trapped in the 14-to-15 segment, magnified into tenths: 200 sits just 4 above 196. Square the two tenths that straddle it — 14.1² and 14.2² — and let the smaller distance to 200 decide.",
    },
    wrongFeedback: "196 < 200 < 225 puts the root just above 14. Test the low tenths: 14.1² = 198.81 (distance 1.19) beats 14.2² = 201.64 (distance 1.64), so √200 ≈ 14.1.",
    hints: [
      "Bracket 200 between consecutive squares — one of them is very close below.",
      "200 − 196 = 4, so the root is just above 14: test 14.1 and 14.2.",
      "Square both, subtract each from 200 (or 200 from it), and let the smaller distance decide.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "∛200 lies between which two consecutive integers?",
    choices: ["3 and 4", "4 and 5", "5 and 6", "6 and 7"], answer: "5 and 6",
    wrongFeedback: "Run the cubes: 5³ = 125 and 6³ = 216. 200 is trapped between them, so ∛200 lies between 5 and 6 — square benchmarks answer the wrong root's question.",
    hints: [
      "Run the cubes: 3³, 4³, 5³, 6³, 7³.",
      "Find the two cubes that trap 200 — it must be bigger than the lower and smaller than the upper.",
      "200 passes 125 but cannot reach 216 — the trap is between those two cubes' roots.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Estimate √12 to the nearest tenth.",
    answer: "≈ 3.5", accept: ["3.5"],
    visual: {
      kind: "numberLine",
      min: 3,
      max: 4,
      step: 0.1,
      points: [
        { value: 3, label: "3 (9)" },
        { value: 3.46, label: "√12" },
        { value: 4, label: "4 (16)" },
      ],
      caption:
        "√12 trapped in the 3-to-4 segment, magnified into tenths. Square the two tenths that straddle it — 3.4² and 3.5² — and compare each square's distance to 12.",
    },
    wrongFeedback: "Square the candidates: 3.4² = 11.56 (distance 0.44) and 3.5² = 12.25 (distance 0.25). 12.25 lands closer to 12, so √12 ≈ 3.5 — even mid-bracket, the squares cast the deciding vote.",
    hints: [
      "Bracket: 3² = 9 < 12 < 16 = 4². Which half of the bracket does 12 sit in?",
      "12 is 3 above 9 and 4 below 16 — mid-bracket, so test 3.4 and 3.5.",
      "Square both tenths and compare their distances from 12.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A square rug has area 90 m². Estimate the length of one side to the nearest tenth of a metre.",
    answer: "≈ 9.5 m", accept: ["9.5 m", "≈ 9.5"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "90 m²",
        },
      ],
      caption:
        "The rug: a square of area 90 m², so its ? side is the number whose square is 90, trapped in the 9-to-10 row. Square the tenths there — the side whose square nearly hits 90 wins.",
    },
    wrongFeedback: "The side is √90: 9² = 81 and 10² = 100 bracket it. 9.4² = 88.36 (distance 1.64) against 9.5² = 90.25 (distance 0.25) — the top tenth wins: ≈ 9.5 m.",
    hints: [
      "Side × side = 90 — the side is which root?",
      "Bracket: 9² = 81 and 10² = 100. 90 is near the top of the bracket — test the top two tenths, 9.4 and 9.5.",
      "Square both and compare distances from 90.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Estimate ∛30 to the nearest tenth.",
    answer: "≈ 3.1", accept: ["3.1"],
    visual: {
      kind: "numberLine",
      min: 3,
      max: 4,
      step: 0.1,
      points: [
        { value: 3, label: "3 (3³ = 27)" },
        { value: 3.11, label: "∛30" },
        { value: 4, label: "4 (4³ = 64)" },
      ],
      caption:
        "∛30 trapped in the 3-to-4 segment, magnified into tenths: 30 hugs the bottom cube, 27. Cube the two tenths that straddle it — 3.1³ and 3.2³ — and compare each cube's distance to 30.",
    },
    wrongFeedback: "Cube the candidates: 3.1³ = 29.791 (distance 0.209) and 3.2³ = 32.768 (distance 2.768). 30 hugs the lower cube, so ∛30 ≈ 3.1.",
    hints: [
      "Bracket with cubes: 27 < 30 < 64 — 30 hugs the bottom cube.",
      "So the root is just above 3: test 3.1 first.",
      "Cube 3.1 and its neighbour 3.2, and compare distances to 30.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Which is larger: √99 or 9.9? Justify with a square.",
    answer: "√99 is larger", accept: ["√99 is larger (9.9² = 98.01 < 99, so 9.9 < √99; indeed √99 ≈ 9.95, from L4)"],
    wrongFeedback: "Square both sides: (√99)² = 99, but 9.9² = 98.01 < 99. The decimal's square falls short of the radicand, so 9.9 itself falls short: √99 is larger.",
    hints: [
      "Comparing a root with a decimal — what operation turns the root into a number you can compare directly?",
      "Square both sides: (√99)² = 99 by definition. What is 9.9²?",
      "98.01 < 99: the decimal's square falls short of the radicand, so the decimal falls short of the root.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rae estimates √170 like this: \"170 is halfway between 100 and 225, and √100 = 10 and √225 = 15, so √170 ≈ 12.5.\" Find the two mistakes in Rae's method and give the correct estimate to the nearest tenth.",
    answer: "√170 ≈ 13.0", accept: ["Mistake 1: the benchmarks are wrong — estimation must bracket the radicand between consecutive perfect squares (169 and 196), not round numbers like 100 and 225. Mistake 2: \"halfway in value\" does not mean \"halfway in root\" — 170 sits only 1 above 169, so the root hugs the bottom of its bracket. Correct estimate: √170 ≈ 13.0 (13.0² = 169, distance 1.00; 13.1² = 171.61, distance 1.61)."],
    wrongFeedback: "Two slips: estimation brackets between CONSECUTIVE perfect squares (169 and 196), not round numbers; and 'halfway in value' is not 'halfway in root' - 170 sits only 1 above 169, so the root hugs the bottom: √170 ≈ 13.0.",
    hints: [
      "What benchmarks does this lesson demand — round numbers, or the perfect squares immediately around 170?",
      "Find them: 13² = 169 and 14² = 196. Where does 170 sit inside that bracket — middle, or near an end?",
      "Test the two tenths nearest that end by squaring them (13.0² and 13.1²), and let the distances vote.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: √11, 10/3, ∛40, 3.5.",
    answer: "√11 < 10/3 < ∛40 < 3.5", accept: ["√11, 10/3, ∛40, 3.5"],
    wrongFeedback: "Approximate each entry: √11 ≈ 3.32, 10/3 ≈ 3.33, ∛40 ≈ 3.42. The razor-thin gap is the first pair, and the full order is √11 < 10/3 < ∛40 < 3.5.",
    hints: [
      "Approximate each non-decimal entry to two decimals.",
      "√11: 3.3² = 10.89, 3.4² = 11.56 — closer to 10.89. ∛40: 3.4³ = 39.304, 3.5³ = 42.875 — closer to 39.304.",
      "Decimals: 3.32, 3.33, 3.42, 3.50 — read the order off. Watch the razor-thin gap between the first two.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A cube has volume 500 cm³. Estimate the length of one edge to the nearest tenth of a centimetre.",
    answer: "≈ 7.9 cm", accept: ["≈ 7.9"],
    visual: {
      kind: "numberLine",
      min: 7,
      max: 8,
      step: 0.1,
      points: [
        { value: 7, label: "7 (343)" },
        { value: 7.94, label: "∛500" },
        { value: 8, label: "8 (512)" },
      ],
      caption:
        "The edge is the number whose cube is 500, trapped in the 7-to-8 segment, magnified into tenths: 500 sits very near the top cube, 512. Cube 7.9 and compare its distance to 500 with the top cube's distance.",
    },
    wrongFeedback: "Bracket with cubes: 7³ = 343 and 8³ = 512, then tenths: 7.9³ ≈ 493 and 8.0³ = 512 - 500 is nearer the 7.9 end of the test the unit teaches, giving an edge of about 7.9 cm.",
    hints: [
      "Edge × edge × edge = 500 — you need benchmarks from the cube table, not the square table.",
      "7³ = 343 and 8³ = 512 trap 500, very near the top: so test 7.9 against the top of the bracket itself.",
      "Cube 7.9 and compare its distance from 500 with 8³'s distance.",
    ],
  },
];

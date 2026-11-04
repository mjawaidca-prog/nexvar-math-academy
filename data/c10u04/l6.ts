// Lesson C10U04 L6 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "The distances from 150 to the squares 12.2² and 12.3² — whichever squared guess lands closer to 150 names the nearer tenth",
  },
  paired: "Estimate √62 to the nearest tenth. -> ≈ 7.9 (7² = 49 < 62 < 64 = 8². Tenths: 7.8² = 60.84, distance 1.16; 7.9² = 62.41, distance 0.41 -> 7.9.)",
  faded:
    "\"√5: 2² = 4 < 5 < 9 = 3², so √5 is between ___ and ___. 2.2² = 4.84 (distance ___) and 2.3² = 5.29 (distance ___), so √5 ≈ ___.\" -> 2; 3; 0.16; 0.29; 2.2",
};

export const C10U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Estimate √45 to the nearest whole number.",
    answer: "7", accept: ["≈ 7"],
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
    hints: [
      "Comparing a root with a decimal — what operation turns the root into a number you can compare directly?",
      "Square both sides: (√99)² = 99 by definition. What is 9.9²?",
      "98.01 < 99: the decimal's square falls short of the radicand, so the decimal falls short of the root.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rae estimates √150 like this: \"150 is halfway between 100 and 200, and √100 = 10 and √200 ≈ 14.1, so √150 ≈ 12.5.\" Find the two mistakes in Rae's method and give the correct estimate to the nearest tenth.",
    answer: "√150 ≈ 12.2", accept: ["Mistake 1: the benchmarks are wrong — estimation must bracket the radicand between consecutive perfect squares (144 and 169), not round numbers like 100 and 200. Mistake 2: \"halfway in value\" does not mean \"halfway in root\" — roots are not evenly spaced; 150 sits only 6 above 144, so the root hugs the bottom of its bracket. Correct estimate: √150 ≈ 12.2 (12.2² = 148.84, distance 1.16; 12.3² = 151.29, distance 1.29).", "12.2"],
    hints: [
      "What benchmarks does this lesson demand — round numbers, or the perfect squares immediately around 150?",
      "Find them: 12² and 13². Where does 150 sit inside that bracket — middle, or near an end?",
      "Test the two tenths nearest that end by squaring them, and let the distances vote.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: √11, 10/3, ∛40, 3.5.",
    answer: "√11 < 10/3 < ∛40 < 3.5", accept: ["√11, 10/3, ∛40, 3.5"],
    hints: [
      "Approximate each non-decimal entry to two decimals.",
      "√11: 3.3² = 10.89, 3.4² = 11.56 — closer to 10.89. ∛40: 3.4³ = 39.304, 3.5³ = 42.875 — closer to 39.304.",
      "Decimals: 3.32, 3.33, 3.42, 3.50 — read the order off. Watch the razor-thin gap between the first two.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A cube has volume 500 cm³. Estimate the length of one edge to the nearest tenth of a centimetre, showing the benchmark cubes you used.",
    answer: "≈ 7.9 cm", accept: ["7.9 cm", "≈ 7.9"],
    hints: [
      "Edge × edge × edge = 500 — you need benchmarks from the cube table, not the square table.",
      "7³ = 343 and 8³ = 512 trap 500, very near the top: so test 7.9 against the top of the bracket itself.",
      "Cube 7.9 and compare its distance from 500 with 8³'s distance.",
    ],
  },
];

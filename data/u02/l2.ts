// Lesson L2 — transcribed from curriculum/content/U02-L2-prime-and-composite-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U02L2_GOAL =
  "I can tell whether a number is prime or composite by counting its factors, and I know why 1 is neither prime nor composite.";

export const U02L2_VOCAB = [
  { term: "Prime number", def: "a whole number with exactly two factors: 1 and itself. 7 is prime." },
  { term: "Composite number", def: "a whole number with more than two factors. 8 has 1, 2, 4, 8: composite." },
  { term: "Square number", def: "a number made by multiplying a whole number by itself, like 16 = 4 × 4. Its array is a perfect square." },
];

export const U02L2_TEACHING = {
  workedExample:
    "Sort 7 and 8. 7: factor pairs (1, 7) only — arrays: a 1-by-7 strip, or turned, 7-by-1, the same pair. Exactly two factors → 7 is prime. 8: factor pairs (1, 8), (2, 4) — four factors: 1, 2, 4, 8 → 8 is composite. Why it works: a prime number makes only one rectangle shape (the strip); a composite number makes at least one more shape.",
  selfExplanation: {
    prompt: "Why is 1 not prime?",
    choices: [
      "1 is too small",
      "A prime needs exactly two factors, and 1 has only one factor — itself",
      "1 is odd",
    ],
    answer: "A prime needs exactly two factors, and 1 has only one factor — itself",
  },
  paired: "Is 11 prime or composite? → Prime — pairs (1, 11) only, exactly two factors",
  faded: "“15: pairs are (1, 15) and (3, 5), so 15 has ___ factors and is ___.” → 4 factors; composite",
  visuals: {
    workedExample: {
      kind: "array", layout: "grid", rows: 1, cols: 7,
      caption: "7 builds only one rectangle shape: the 1-by-7 strip. Exactly two factors, 1 and 7 — 7 is prime. (8 builds a second shape, 2 rows of 4, so 8 is composite.)",
    } satisfies VisualSpec,
    paired: {
      kind: "array", layout: "grid", rows: 1, cols: 11,
      caption: "11 builds only the 1-by-11 strip: pairs (1, 11) only, exactly two factors — 11 is prime.",
    } satisfies VisualSpec,
  },
};

export const U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 13 prime or composite? List its factors to prove it.",
    answer: "Prime — factors 1 and 13 only",
    accept: ["prime — 1 and 13 only", "Prime — 1 and 13"],
    hints: [
      "Try to build a second rectangle shape for 13.",
      "Arrays: only the 1-by-13 strip works; 2, 3 and 4 rows all leave tiles over.",
      "Pairs: (1, 13) only → exactly two factors → prime.",
    ],
    wrongFeedback:
      "13 makes only one rectangle — the 1-by-13 strip. 2, 3 and 4 rows all leave tiles over, so 13 has exactly two factors, 1 and 13: prime.",
    visual: {
      kind: "array", layout: "grid", rows: 1, cols: 13,
      caption: "13 builds only the 1-by-13 strip — 2, 3 and 4 rows all leave tiles over. Count its factors from the strip.",
    },
  },
  {
    n: 2, type: "short",
    question: "List all the factors of 21, then say whether 21 is prime or composite.",
    answer: "1, 3, 7, 21 — composite",
    accept: ["1, 3, 7, 21 — composite"],
    hints: [
      "Start the rainbow at 1. What else pairs with small numbers?",
      "Arrays: 3 rows of 7 land exactly on 21, so 3 and 7 join the list.",
      "Pairs (1, 21), (3, 7) → four factors → more than two → composite.",
    ],
    wrongFeedback:
      "21 has a second rectangle hiding in it: 3 rows of 7. The factors are 1, 3, 7, 21 — four factors, more than two, so 21 is composite.",
    visual: {
      kind: "array", layout: "grid", rows: 3, cols: 7,
      caption: "21 builds a second rectangle shape: 3 rows of 7 land exactly on 21, so 3 and 7 join 1 and 21 in its factor list.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which number is prime?",
    choices: ["15", "21", "23", "27"], answer: "23",
    hints: [
      "Cross out any choice with a factor pair besides 1 and itself.",
      "15 = 3 × 5, 21 = 3 × 7, 27 = 3 × 9 — all three make a second array shape.",
      "23 has pairs (1, 23) only → prime.",
    ],
    wrongFeedback:
      "Give every choice the factor test: 15 = 3 × 5, 21 = 3 × 7 and 27 = 3 × 9 all have a second pair. Only 23 has the pair (1, 23) alone — prime.",
  },
  {
    n: 4, type: "mc",
    question: "Which number is NOT composite?",
    choices: ["1", "9", "22", "33"], answer: "1",
    hints: [
      "Composite means more than two factors. Check each number's factor count.",
      "9 has 3 factors, 22 has 4, 33 has 4 — all composite. 1 is a single tile: one factor only.",
      "1 is neither prime nor composite, so it is the one that is NOT composite.",
    ],
    wrongFeedback:
      "9, 22 and 33 each have more than two factors, so all three are composite. 1 has exactly one factor — itself — so 1 is neither prime nor composite, and it is the one that is NOT composite.",
  },
  {
    n: 5, type: "short",
    question: "Write all the prime numbers between 10 and 20.",
    answer: "11, 13, 17, 19",
    hints: [
      "First cross out the even numbers and multiples of 3 and 5 in that range.",
      "Arrays: 15 = 3 × 5 falls too. What survives: 11, 13, 17, 19 — each makes only the strip array.",
      "Between 10 and 20 the primes are 11, 13, 17, 19.",
    ],
    wrongFeedback:
      "Test each number, don't guess: the evens fall, 15 = 3 × 5 falls, and what survives is 11, 13, 17, 19 — each with exactly two factors.",
  },
  {
    n: 6, type: "short",
    question: "A teacher has 17 students. Can she split them into equal groups of more than 1 student, with nobody left over? Explain.",
    answer: "No — 17 is prime, so its only factor pairs are (1, 17): groups of 1 or one group of 17",
    accept: ["No — 17 is prime"],
    hints: [
      "Equal groups with none left over means the group size must be a factor of 17.",
      "Try arrays of 2, 3 or 4 rows for 17 tiles — every one leaves tiles over.",
      "17 has exactly two factors, so no grouping between 1 and 17 works.",
    ],
    wrongFeedback:
      "Equal groups need a factor of 17 between 1 and 17, and there isn't one: 17 is prime, with factor pairs (1, 17) only. No — she cannot split them into equal groups of more than 1.",
    visual: {
      kind: "array", layout: "grid", rows: 1, cols: 17,
      caption: "17 students build only the strip: 1 row of 17, or 17 rows of 1 — the same pair. No equal grouping between 1 and 17 exists.",
    },
  },
  {
    n: 7, type: "short",
    question: "A square tile pattern uses 25 tiles arranged in a perfect square. How many tiles are on each side? Is 25 prime or composite?",
    answer: "5 tiles on each side (5 × 5); 25 is composite",
    accept: ["5; composite", "5 tiles on each side, composite", "5 × 5 = 25; composite"],
    hints: [
      "A perfect square array has the same number of rows and tiles per row. Which number times itself makes 25?",
      "Draw it: 5 rows of 5. The pair (5, 5) plus (1, 25) gives 25 three factors.",
      "5 × 5 = 25, and factors 1, 5, 25 are more than two → composite.",
    ],
    wrongFeedback:
      "The square's side is the number that times itself to make 25: 5 × 5. And 25 has three factors — 1, 5, 25 — more than two, so 25 is composite.",
    visual: {
      kind: "array", layout: "grid", rows: 5, cols: 5, cell: "tile",
      caption: "The perfect square for 25 tiles: 5 rows of 5. The pair (5, 5), together with (1, 25), gives 25 three factors in all.",
    },
  },
  {
    n: 8, type: "short",
    question: "True or false: 51 is a prime number. Use a factor pair to settle it.",
    answer: "False — 51 = 3 × 17, so 51 is composite",
    accept: ["False", "False — 51 = 3 x 17, composite"],
    hints: [
      "51 looks odd and doesn't end in 5. Does that settle it? Test divisibility by 3.",
      "Array check: 3 rows of 17 land exactly on 51 — a second rectangle shape exists.",
      "51 = 3 × 17 gives 51 four factors (1, 3, 17, 51) → composite.",
    ],
    wrongFeedback:
      "Odd only rules out 2 as a factor. Build the array: 51 makes 3 rows of 17, so it's composite. Test 3, 5 and 7 before you decide.",
    visual: {
      kind: "array", layout: "grid", rows: 3, cols: 17,
      caption: "51 is odd — and it still builds a second shape: 3 rows of 17 land exactly on 51. Odd does not settle prime or composite; the array does.",
    },
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Ari says: “1 is a prime number, because 1 has a factor of 1.” Correct Ari's thinking.",
    answer: "A prime number has exactly two factors — 1 and itself, and they must be two different numbers. 1 has only one factor (itself), so 1 is neither prime nor composite.",
    accept: ["1 is neither prime nor composite", "Neither — 1 has only one factor", "1 has only one factor"],
    hints: [
      "How many factors must a prime have — and how many does 1 have?",
      "One tile makes one array and has one factor. Compare with 7, which has two factors: 1 and 7.",
      "Prime = exactly two factors. 1 has one factor, so 1 is neither.",
    ],
    wrongFeedback:
      "A prime has exactly two factors. Count 1's factors: just 1 itself — that's one factor, so 1 is neither prime nor composite.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — prime or composite past 90",
    question: "Is 91 prime or composite? Show a factor pair that settles it one way or the other.",
    answer: "Composite — 91 = 7 × 13",
    accept: ["Composite", "91 = 7 x 13, composite"],
    hints: [
      "91 fools many people. Test the small primes in order: 2, 3, 5, then 7.",
      "Array check: 7 rows of 13 land exactly on 91 tiles — a second shape exists, so it cannot be prime.",
      "91 = 7 × 13 → factors 1, 7, 13, 91 → composite.",
    ],
    wrongFeedback:
      "91 looks prime because its factor pair hides. Test the small primes in order - 2, 3, 5, then 7: 7 x 13 = 91. A second factor pair exists, so 91 is composite.",
    visual: {
      kind: "array", layout: "grid", rows: 7, cols: 13,
      caption: "91 builds a second shape: 7 rows of 13 land exactly on 91 tiles. A second shape means more than two factors.",
    },
  },
];

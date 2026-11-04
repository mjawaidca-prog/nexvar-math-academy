// Lesson L2 — transcribed from curriculum/content/U02-L2-prime-and-composite-numbers.md
import type { PracticeItem } from "../u04";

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
};

export const U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 13 prime or composite? List its factors to prove it.",
    answer: "Prime — factors 1 and 13 only",
    accept: ["Prime", "prime — 1 and 13 only"],
    hints: [
      "Try to build a second rectangle shape for 13.",
      "Arrays: only the 1-by-13 strip works; 2, 3 and 4 rows all leave tiles over.",
      "Pairs: (1, 13) only → exactly two factors → prime.",
    ],
  },
  {
    n: 2, type: "short",
    question: "List all the factors of 21, then say whether 21 is prime or composite.",
    answer: "1, 3, 7, 21 — composite",
    accept: ["Composite", "1, 3, 7, 21"],
    hints: [
      "Start the rainbow at 1. What else pairs with small numbers?",
      "Arrays: 3 rows of 7 land exactly on 21, so 3 and 7 join the list.",
      "Pairs (1, 21), (3, 7) → four factors → more than two → composite.",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "A teacher has 17 students. Can she split them into equal groups of more than 1 student, with nobody left over? Explain.",
    answer: "No — 17 is prime, so its only factor pairs are (1, 17): groups of 1 or one group of 17",
    accept: ["No", "No — 17 is prime"],
    hints: [
      "Equal groups with none left over means the group size must be a factor of 17.",
      "Try arrays of 2, 3 or 4 rows for 17 tiles — every one leaves tiles over.",
      "17 has exactly two factors, so no grouping between 1 and 17 works.",
    ],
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
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Ari says: “1 is a prime number, because 1 has a factor of 1.” Correct Ari's thinking.",
    answer: "A prime number has exactly two factors — 1 and itself, and they must be two different numbers. 1 has only one factor (itself), so 1 is neither prime nor composite.",
    accept: ["1 is neither prime nor composite", "Neither — 1 has only one factor"],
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
  },
];

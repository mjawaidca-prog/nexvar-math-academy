// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/C10U04-factors-roots.md (outcome AB-MAT10C-AN1 + AN2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the prime factorization of 252, using exponents.",
    answer: "252 = 2² × 3² × 7", accept: ["2² × 3² × 7", "252 = 2^2 x 3^2 x 7", "2^2 x 3^2 x 7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find LCM(21, 28).",
    answer: "84",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect square?",
    choices: ["180", "289", "340", "512"], answer: "289",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Evaluate √361 exactly.",
    answer: "19",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Express √250 as a mixed radical in simplest form.",
    answer: "5√10", accept: ["5sqrt(10)", "5 sqrt(10)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Approximate ∛85 to the nearest tenth. Show the two cubed bounds you used.",
    answer: "≈ 4.4", accept: ["4.4", "≈ 4.4 (4.4³ = 85.184; 4.3³ = 79.507)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: ∛200, 5.9, √35, 6.",
    answer: "∛200 < 5.9 < √35 < 6", accept: ["∛200, 5.9, √35, 6", "cbrt(200) < 5.9 < sqrt(35) < 6", "cbrt(200), 5.9, sqrt(35), 6"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tara writes the prime factorization of 225 as 9 × 25. Find Tara's mistake and give the correct prime factorization of 225.",
    answer: "225 = 3² × 5²", accept: ["Both 9 and 25 are composite — a prime factorization may contain primes only. Splitting 9 = 3 × 3 and 25 = 5 × 5 gives 225 = 3² × 5².", "9 and 25 are composite; 225 = 3² × 5²", "9 and 25 are composite; 225 = 3^2 x 5^2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A caterer has 120 juice boxes and 168 granola bars. She packs identical snack packs with nothing left over. What is the greatest number of packs she can make, and what does each pack contain?",
    answer: "24 packs, each with 5 juice boxes and 7 granola bars", accept: ["24 packs; 5 juice boxes and 7 granola bars per pack"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - explain and decide",
    question: "(a) Explain why the number 0 has no prime factors. (b) A number has prime factorization 2⁶ × 3². Is it a perfect square? If so, give its square root.",
    answer: "(a) 0 has no prime factorization (b) Yes - perfect square; square root 24", accept: ["(a) Every whole number divides 0 (5 × 0 = 0, 7 × 0 = 0, …), so 0 has infinitely many divisors — and any product of primes is a positive number, never 0 — so no prime factorization of 0 exists. (b) Yes: the exponents 6 and 2 are both even, so it is a perfect square; its root takes half of each exponent: 2³ × 3 = 24 (the number is 576, and 24² = 576).", "(a) No prime factorization of 0 exists (b) Yes; 24"],
    hints: ["", "", ""],
  },
];

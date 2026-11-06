// Quiz A - first attempt form
// Transcribed from curriculum/content/C10U04-factors-roots.md (outcome AB-MAT10C-AN1 + AN2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const C10U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the prime factorization of 168, using exponents.",
    answer: "168 = 2³ × 3 × 7", accept: ["2³ × 3 × 7", "168 = 2^3 x 3 x 7", "2^3 x 3 x 7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find GCF(60, 84).",
    answer: "12",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which number is a perfect cube?",
    choices: ["144", "2197", "250", "400"], answer: "2197",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Evaluate ∛343 exactly.",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Express √192 as a mixed radical in simplest form.",
    answer: "8√3", accept: ["8sqrt(3)", "8 sqrt(3)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Approximate √85 to the nearest tenth. Show the two squared bounds you used.",
    answer: "≈ 9.2", accept: ["≈ 9.2 (9.2² = 84.64; 9.3² = 86.49)"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: ∛70, 4.4, √20, 4.55.",
    answer: "∛70 < 4.4 < √20 < 4.55", accept: ["∛70, 4.4, √20, 4.55", "cbrt(70) < 4.4 < sqrt(20) < 4.55", "cbrt(70), 4.4, sqrt(20), 4.55"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo writes the prime factorization of 132 as 2 × 6 × 11. Find Leo's mistake and give the correct prime factorization of 132.",
    answer: "132 = 2² × 3 × 11", accept: ["Leo's 6 is composite — a prime factorization may contain primes only. Splitting 6 = 2 × 3 gives 132 = 2² × 3 × 11"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A warning light blinks every 20 seconds and a second light blinks every 28 seconds. They blink together at noon. After how many seconds do they next blink together, and what is that in minutes and seconds?",
    answer: "140 seconds = 2 min 20 s", accept: ["140 seconds (2 min 20 s)", "140 s = 2 min 20 s"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - explain and decide",
    question: "(a) Explain why the number 0 has no prime factors. (b) A number has prime factorization 2⁴ × 3². Is it a perfect square? If so, give its square root.",
    answer: "(a) 0 has no prime factorization (b) Yes - perfect square; square root 12", accept: ["(a) Every whole number divides 0 (5 × 0 = 0, 7 × 0 = 0, …), so 0 has infinitely many divisors — and any product of primes is a positive number, never 0 — so no prime factorization of 0 exists. (b) Yes: the exponents 4 and 2 are both even, so it is a perfect square; its root takes half of each exponent: 2² × 3 = 12 (the number is 144, and 12² = 144).", "(a) No prime factorization of 0 exists (b) Yes; 12"],
    hints: ["", "", ""],
  },
];

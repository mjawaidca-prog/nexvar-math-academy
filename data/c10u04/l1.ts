// Lesson C10U04 L1 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L1_GOAL =
  "I can write any whole number as a product of prime factors — its prime factorization — using a factor tree or a division ladder, and I can explain why 0 and 1 have no prime factors.";

export const C10U04L1_VOCAB = [
  { term: "Prime number", def: "a whole number greater than 1 with exactly two distinct divisors: 1 and itself. 7 is prime; its only divisors are 1 and 7." },
  { term: "Composite number", def: "a whole number greater than 1 that is not prime: it has a divisor other than 1 and itself. 12 is composite (divisors 1, 2, 3, 4, 6, 12)." },
  { term: "Prime factor", def: "a factor of a number that is itself prime. The prime factors of 12 are 2 and 3." },
  { term: "Prime factorization", def: "a number written as a product of prime factors only, usually with exponents: 12 = 2² × 3. Every composite number has exactly one prime factorization." },
];

export const C10U04L1_TEACHING = {
  workedExample:
    "Find the prime factorization of 72. Step 1: Split 72 into any factor pair: 72 = 8 × 9. Step 2: Split anything composite: 8 = 2 × 4, and 4 = 2 × 2. 9 = 3 × 3. Step 3: Every branch now ends in a prime: 2, 2, 2, 3, 3. Stop. Step 4: Collect with exponents: 72 = 2³ × 3². Check by multiplying back: 2³ × 3² = 8 × 9 = 72 ✓ Say it plainly: it does not matter which factor pair you start with — every tree for 72 ends with the same primes. That is why the prime factorization is the factorization.",
  selfExplanation: {
    prompt: "In the tree for 72, why did we split 4 but not 3?",
    choices: [
      "4 is composite — it has divisors besides 1 and itself — while 3 is prime and cannot be split further",
      "Because 4 is even and 3 is odd",
      "Because even numbers always split and odd numbers never do",
    ],
    answer: "4 is composite — it has divisors besides 1 and itself — while 3 is prime and cannot be split further",
  },
  paired: "Find the prime factorization of 96. -> 96 = 2⁵ × 3 (96 = 8 × 12 = (2 × 2 × 2) × (2 × 2 × 3); five 2s and one 3. Check: 32 × 3 = 96 ✓)",
  faded:
    "\"84 = 4 × 21 = (2 × ___) × (3 × ___), so 84 = 2^__ × 3 × 7\" -> 2; 7; 2 (84 = 2² × 3 × 7)",
};

export const C10U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the prime factorization of 48, using exponents.",
    answer: "48 = 2⁴ × 3", accept: ["2⁴ × 3", "48 = 2^4 x 3", "2^4 x 3"],
    wrongFeedback: "Count the 2s again: 48 = 6 × 8 gives four 2s and one 3 — 48 = 2⁴ × 3. If your exponent on 2 is 3 or 5, a split was missed or doubled; multiply back (16 × 3 = 48) to audit.",
    hints: [
      "What factor pair could you start the tree with?",
      "Try 48 = 6 × 8 and keep splitting: 6 = 2 × 3, and 8 splits into 2s only.",
      "The tree ends with four 2s and one 3 — count the 2s to get the exponent, and multiply back to check your count.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the prime factorization of 360, using exponents.",
    answer: "360 = 2³ × 3² × 5", accept: ["2³ × 3² × 5", "360 = 2^3 x 3^2 x 5", "2^3 x 3^2 x 5"],
    wrongFeedback: "Run the ladder all the way to 1: 360 ÷ 2 ÷ 2 ÷ 2 leaves 45, then ÷ 3 ÷ 3 leaves 5. Three 2s, two 3s, one 5: 360 = 2³ × 3² × 5. Stopping at 45 or 15 leaves a composite in the product.",
    hints: [
      "360 ends in 0 — which two primes can you pull out immediately?",
      "Run the ladder: 360 ÷ 2 = 180, ÷ 2 = 90, ÷ 2 = 45 — now only odd primes remain.",
      "Finish: 45 ÷ 3 = 15, ÷ 3 = 5, ÷ 5 = 1. Collect the divisors: three 2s, two 3s, one 5.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is the prime factorization of 90?",
    choices: ["9 × 10", "2 × 3² × 5", "2 × 45", "2 × 3 × 15"], answer: "2 × 3² × 5",
    wrongFeedback: "A prime factorization contains primes only. 9 × 10, 2 × 45 and 2 × 3 × 15 each hide a composite factor (9, 45, 15); splitting them gives 90 = 2 × 3² × 5.",
    hints: [
      "What makes a factorization a prime factorization?",
      "Check each option: does every factor in it pass the prime test?",
      "In A, C and D at least one factor (9, 45, 15) is composite — only one option is built from primes alone, and it multiplies back to 90.",
    ],
  },
  {
    n: 4, type: "short",
    question: "How many distinct prime factors does 180 have? Name them.",
    answer: "3 distinct prime factors: 2, 3 and 5", accept: ["3 distinct prime factors: 2, 3 and 5 (180 = 2² × 3² × 5; repeated primes count once when the question asks for distinct)", "3: 2, 3, 5", "2, 3 and 5"],
    wrongFeedback: "Distinct means list each different prime once, however often it repeats: 180 = 2² × 3² × 5 has three distinct primes — 2, 3 and 5. Counting repeats (five factors) answers a different question.",
    hints: [
      "What does \"distinct\" ask you to do with repeats?",
      "Factor 180 first: start with 180 = 18 × 10.",
      "The full factorization is 2² × 3² × 5 — list each different prime once.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A puzzle lock opens for a code made of primes: the code number is 999, and its prime factors (with multiplicity) are the combination. Find the prime factorization of 999.",
    answer: "999 = 3³ × 37", accept: ["3³ × 37", "999 = 3^3 x 37", "3^3 x 37", "999 = 3³ × 37 (999 ÷ 3 = 333, ÷ 3 = 111, ÷ 3 = 37, and 37 is prime)"],
    wrongFeedback: "The digit sum 27 flags divisibility by 3 — and it works three times: 999 -> 333 -> 111 -> 37. 37 is prime (no prime up to 6 divides it), so 999 = 3³ × 37. Stopping at 111, or at 27 × 37, leaves a composite behind.",
    hints: [
      "Which small prime divides 999? Use the digit sum: 9 + 9 + 9 = 27.",
      "Keep dividing by 3: 999 -> 333 -> 111 -> 37.",
      "37 ÷ 3 and ÷ 5 do not work, and 7 × 5 = 35 < 37 < 49 = 7², so once you have tested primes up to 6 you know 37 is prime. Write the factorization with an exponent on the 3.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Write 128 as a power of a single prime.",
    answer: "128 = 2⁷", accept: ["2⁷", "128 = 2^7", "2^7"],
    wrongFeedback: "Halve and count: 128 -> 64 -> 32 -> 16 -> 8 -> 4 -> 2 -> 1 is seven halvings, so 128 = 2⁷. Six halvings only reach 64 — the count must land exactly on 1.",
    hints: [
      "Is 128 divisible by anything besides 2?",
      "Halve it repeatedly and count: 128 -> 64 -> 32 -> 16 -> 8 -> 4 -> 2 -> 1.",
      "You halved seven times to reach 1 — that count is the exponent.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A number has prime factorization 2² × 3 × 7². What is the number?",
    answer: "588", accept: ["588 (2² × 3 × 7² = 4 × 3 × 49 = 12 × 49 = 588)"],
    wrongFeedback: "Evaluate the powers before multiplying: 2² × 3 × 7² = 4 × 3 × 49. 4 × 49 = 196, and 196 × 3 = 588. Reading 7² as 14 is the classic slip here.",
    hints: [
      "Work out each power first — what is 7²?",
      "Multiply in a friendly order: 4 × 49 first, then × 3.",
      "4 × 49 = 196; now triple it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae writes: \"60 = 6 × 10, so the prime factorization of 60 is 6 × 10.\" Find Jae's mistake and give the correct prime factorization of 60.",
    answer: "60 = 2² × 3 × 5", accept: ["Jae stopped too early: 6 and 10 are composite, so 6 × 10 is a factorization but not a prime factorization. Splitting them, 6 = 2 × 3 and 10 = 2 × 5, so 60 = 2² × 3 × 5."],
    wrongFeedback: "6 x 10 is A factorization, not THE prime factorization - 6 and 10 are still composite. Keep splitting until every factor is prime: 60 = 2² x 3 x 5.",
    hints: [
      "Test each of Jae's factors: is 6 prime? Is 10?",
      "A prime factorization may contain primes only — split any factor that fails the test.",
      "Split 6 into 2 × 3 and 10 into 2 × 5, then collect all four primes with an exponent where one repeats.",
    ],
  },
  {
    n: 9, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["1 is prime, because nothing divides it except 1 and itself", "51 is prime", "1 has no prime factors, because a prime needs exactly two distinct divisors and 1 has only one", "Every odd number is prime"], answer: "1 has no prime factors, because a prime needs exactly two distinct divisors and 1 has only one",
    wrongFeedback: "Test each claim: 51 = 3 × 17, so the claims that 51 is prime and that every odd number is prime fall together. 1 has only ONE divisor (itself), so it fails the exactly-two-divisors test — the true statement is the one about 1 having no prime factors.",
    hints: [
      "Test B and D with one odd composite you know: what is 51 ÷ 3?",
      "A prime must have exactly two distinct divisors. Count the divisors of 1.",
      "51 = 3 × 17 kills B and D; 1 has a single divisor (itself), so it fails the \"two distinct divisors\" test in A and satisfies the statement in C.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Explain why the number 1 has no prime factors. (b) Use the prime factorization of 847 to decide: is 847 divisible by 7? By 11? By 13?",
    answer: "(a) 1 is not prime (b) 847 = 7 × 11²; divisible by 7 and 11, not by 13", accept: ["(a) A prime factor must be a prime number, and 1 is not prime — a prime has exactly two distinct divisors, while 1 has only one (itself). So there is no prime available to be a factor of 1, and 1 has no prime factors (it is neither prime nor composite). (b) 847 = 7 × 11², so 847 IS divisible by 7 and by 11, and is NOT divisible by 13 (13 does not appear in the factorization; 13 × 65 = 845 ≠ 847).", "847 = 7 x 11^2; divisible by 7 and 11, not by 13; 1 is not prime", "1 is not prime; by 7 and 11 yes, by 13 no"],
    wrongFeedback: "(a) 1 is not prime - it has only one divisor, itself - so nothing prime is available to be its factor. (b) Factor first: 847 = 7 x 11². A divisor must appear in the factorization: 7 yes, 11 yes, 13 no (13 x 65 = 845).",
    hints: [
      "For (a): state the definition of prime and count 1's divisors. For (b): which primes should you test first on 847?",
      "847 ÷ 7 = 121, and 121 is a famous perfect square.",
      "121 = 11 × 11 finishes the factorization. A number is divisible by exactly the primes in its factorization (and their products) — check 13 against that list.",
    ],
  },
];

// Lesson L6 — transcribed from curriculum/content/U02-L6-divisibility-through-prime-factors.md
import type { PracticeItem } from "../u04";

export const U02L6_GOAL =
  "I can decide whether one number is a factor of another — without dividing — by comparing their prime factorizations.";

export const U02L6_VOCAB = [
  { term: "Divisible by", def: "a number is divisible by a divisor when the division leaves no remainder. 48 is divisible by 6 because 48 ÷ 6 = 8 exactly." },
  { term: "Prime factor", def: "a prime number inside a factorization, like the 3 in 48 = 2⁴ × 3." },
  { term: "Factor (of a number)", def: "a whole number that divides it exactly. Asking “is 12 a factor of 48?” is the same question as “is 48 divisible by 12?”" },
];

export const U02L6_TEACHING = {
  workedExample:
    "Put 48 = 2 × 2 × 2 × 2 × 3 (2⁴ × 3) on trial. Divisible by 6? 6 = 2 × 3 — both primes are inside 48 → yes (48 ÷ 6 = 8). Divisible by 5? 48 has no prime factor 5 → no, without dividing anything. Divisible by 8? 8 = 2 × 2 × 2 needs three 2s; 48 has four → yes (48 ÷ 8 = 6). Say the rule plainly: the divisor's prime factors — every one of them, repeats included — must all fit inside the number's prime factorization.",
  selfExplanation: {
    prompt: "48 is NOT divisible by 9 because…",
    choices: [
      "48 is even",
      "9 = 3 × 3 needs two 3s, and 48's factorization has only one 3",
      "9 is a square number",
    ],
    answer: "9 = 3 × 3 needs two 3s, and 48's factorization has only one 3",
  },
  paired: "Is 48 divisible by 12? → Yes — 12 = 2 × 2 × 3 fits inside 2⁴ × 3 (48 ÷ 12 = 4)",
  faded: "“Is 48 divisible by 18? 18 = 2 × 3 × 3. 48 has the 2, but only one ___, so 48 is ___ divisible by 18.” → 3; not",
};

export const U02L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 36 divisible by 3? Decide from the prime factorization of 36, and say how you know.",
    answer: "Yes — 36 = 2² × 3² contains the prime factor 3 (36 ÷ 3 = 12)",
    accept: ["Yes", "Yes — 36 = 2^2 x 3^2 has the prime factor 3"],
    hints: [
      "Write 36's prime factorization first. Is 3 in it?",
      "Tree: 36 → 6 × 6 → (2 × 3) × (2 × 3). Circle every 3.",
      "36 = 2 × 2 × 3 × 3 has 3 as a prime factor, so 36 is divisible by 3.",
    ],
    wrongFeedback:
      "Yes is earned by the factorization, not the guess: 36 = 2² × 3² contains the prime factor 3, so 3 divides 36 (36 ÷ 3 = 12).",
  },
  {
    n: 2, type: "short",
    question: "Is 50 divisible by 4? Decide from the prime factorization of 50.",
    answer: "No — 50 = 2 × 5² has only one 2, but 4 = 2 × 2 needs two",
    accept: ["No", "No — only one 2"],
    hints: [
      "What does 4 break into, in primes?",
      "Factorize 50: 50 = 2 × 5 × 5. Try to circle two 2s inside it — how many are actually there?",
      "Only one 2 is available, so 4 does not fit inside 50: not divisible. (50 ÷ 4 = 12.5 confirms it.)",
    ],
    wrongFeedback:
      "Count the 2s on both sides: 4 = 2 × 2 needs two 2s, but 50 = 2 × 5² holds only one. No — 50 is not divisible by 4.",
  },
  {
    n: 3, type: "mc",
    question: "60 = 2² × 3 × 5. Which number is 60 NOT divisible by?",
    choices: ["6", "10", "15", "9"], answer: "9",
    hints: [
      "Factorize each choice and test it against 2² × 3 × 5.",
      "6 = 2 × 3 ✓ fits; 10 = 2 × 5 ✓ fits; 15 = 3 × 5 ✓ fits. 9 = 3 × 3 — count the 3s in 60: only one.",
      "9 needs two 3s; 60 has one → 60 is not divisible by 9.",
    ],
    wrongFeedback:
      "Test each choice's primes against 2² × 3 × 5: 6, 10 and 15 all fit. 9 = 3 × 3 needs two 3s and 60 has only one — so 9 is the one 60 is NOT divisible by.",
  },
  {
    n: 4, type: "mc",
    question: "A number has prime factorization 2³ × 5². It IS divisible by:",
    choices: ["3", "20", "6", "12"], answer: "20",
    hints: [
      "The number contains only 2s and 5s. Which choices can be built from 2s and 5s alone?",
      "3, 6 and 12 all contain a prime factor 3 — impossible here. 20 = 2 × 2 × 5: check the counts against 2³ × 5².",
      "20 needs two 2s (have three) and one 5 (have two) → fits.",
    ],
    wrongFeedback:
      "The number is built from 2s and 5s alone, so any divisor containing a 3 is impossible — that kills 3, 6 and 12. 20 = 2 × 2 × 5 fits the counts: it is divisible by 20.",
  },
  {
    n: 5, type: "short",
    question: "Is 84 divisible by 6? Is it divisible by 7? Decide both from the prime factorization of 84.",
    answer: "Yes and yes — 84 = 2² × 3 × 7 contains 6 = 2 × 3 (84 ÷ 6 = 14) and the prime factor 7 (84 ÷ 7 = 12)",
    accept: ["Yes and yes", "Yes to both", "Yes — divisible by 6 and by 7"],
    hints: [
      "Factorize 84 first — tree or ladder.",
      "84 = 2 × 2 × 3 × 7. For 6, hunt for a 2 and a 3 inside. For 7, hunt for a 7.",
      "Both hunts succeed: 84 is divisible by 6 and by 7.",
    ],
    wrongFeedback:
      "Hold both divisors against 84 = 2² × 3 × 7: 6 = 2 × 3 fits, and 7 itself sits in the factorization. Yes and yes — 84 ÷ 6 = 14 and 84 ÷ 7 = 12.",
  },
  {
    n: 6, type: "short",
    question: "A machine packs candies into bags of 6. A batch holds 126 candies. Can the whole batch be packed with none left over? Use prime factors to decide.",
    answer: "Yes — 126 = 2 × 3² × 7, and 6 = 2 × 3 fits inside it (126 ÷ 6 = 21 bags)",
    accept: ["Yes", "Yes — 21 bags", "Yes — 6 = 2 x 3 fits inside 126"],
    hints: [
      "“None left over” means 126 must be divisible by 6. Factorize 126.",
      "Ladder for 126: ÷ 2 = 63; ÷ 3 = 21; ÷ 3 = 7; ÷ 7 = 1. Now look for a 2 and a 3 among the rungs.",
      "Both are present → 6 fits inside 126 → the batch packs exactly, 21 bags.",
    ],
    wrongFeedback:
      "Factorize before you answer: 126 = 2 × 3² × 7, and 6 = 2 × 3 fits inside it. Yes — the batch packs exactly, into 21 bags.",
  },
  {
    n: 7, type: "short",
    question: "105 = 3 × 5 × 7. Is 105 divisible by 15? Is it divisible by 10? Decide both without dividing.",
    answer: "Divisible by 15 (15 = 3 × 5, both inside 105; 105 ÷ 15 = 7). Not divisible by 10 (10 = 2 × 5 needs a 2, and 105 has no prime factor 2).",
    accept: ["Yes to 15, no to 10", "15 yes; 10 no", "Divisible by 15, not by 10"],
    hints: [
      "Factorize 15 and 10 into primes. What does each one need from 105?",
      "Hold the needs against 3 × 5 × 7: 15 needs 3 and 5 — both present. 10 needs 2 and 5 — spot the missing one.",
      "15 fits; 10 fails on the missing 2.",
    ],
    wrongFeedback:
      "Split the verdicts: 15 = 3 × 5 fits inside 3 × 5 × 7, so 105 is divisible by 15. But 10 = 2 × 5 needs a 2 that 105 does not have — not divisible by 10.",
  },
  {
    n: 8, type: "short",
    question: "180 = 2² × 3² × 5. Build three different divisors of 180 that are each bigger than 5, using only its prime factors. (There are many correct answers.)",
    answer: "6, 45, 12",
    accept: ["6, 10, 12", "10, 15, 18", "6, 10, 15", "15, 30, 60", "12, 18, 20", "6, 45, 12", "9, 10, 15", "6, 10, 18", "9, 18, 30", "20, 30, 45"],
    hints: [
      "A divisor is any product you can build from some of 180's prime factors — none left over, none invented.",
      "Try pairs first: pick two primes from 2, 2, 3, 3, 5 and multiply. Then try a triple.",
      "E.g. 2 × 3 = 6, 3 × 3 × 5 = 45, 2 × 2 × 3 = 12 — all divide 180 exactly.",
    ],
    wrongFeedback:
      "Every divisor must be built only from 180's own primes — 2, 2, 3, 3, 5 — with none invented and each bigger than 5. One set that works: 6, 45, 12.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Ben says: “36 is divisible by 8, because 36 = 2² × 3² and 8 is made of 2s, and 36 has 2s in it.” Find Ben's mistake.",
    answer: "8 = 2³ needs three 2s, but 36 has only two 2s — so 8 does not fit inside 36, and 36 is not divisible by 8 (36 ÷ 8 = 4.5). Having some 2s is not enough; the divisor's repeats must all be present.",
    accept: ["Not divisible — 8 needs three 2s, 36 has only two", "No — 36 is not divisible by 8"],
    hints: [
      "How many 2s does 8 actually need? Write 8 as a product of primes.",
      "Count the 2s in 36's factorization and the 2s 8 requires, side by side.",
      "8 = 2 × 2 × 2 (three 2s); 36 = 2² × 3² (two 2s). One 2 short → not divisible.",
    ],
    wrongFeedback:
      "8 is not “a 2” — it is 2 × 2 × 2. Count the copies: the divisor needs three 2s and 36 only has two. Repeats count.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — divisibility in context",
    question: "A hall has 144 chairs, and 144 = 2⁴ × 3². Using prime factors only, decide: can the chairs be set out in equal rows of 12? Of 18? Of 20?",
    answer: "Rows of 12: yes (12 = 2² × 3 fits; 144 ÷ 12 = 12 rows). Rows of 18: yes (18 = 2 × 3² fits; 144 ÷ 18 = 8 rows). Rows of 20: no (20 = 2² × 5 needs a prime factor 5, which 144 does not have).",
    accept: ["12 yes, 18 yes, 20 no", "Yes, yes, no", "Yes to 12 and 18; no to 20"],
    hints: [
      "Factorize each row size into primes first: 12, 18, 20.",
      "Hold each one's primes against 2⁴ × 3² — every needed prime, repeats included, must be available. Watch for a prime that 144 simply doesn't contain.",
      "12 = 2² × 3 ✓ (four 2s and two 3s available). 18 = 2 × 3² ✓. 20 = 2² × 5 ✗ — no 5 anywhere in 144.",
    ],
    wrongFeedback:
      "Factorize each row size and hold its primes against 2⁴ x 3². 12 = 2² x 3 fits; 18 = 2 x 3² fits; 20 = 2² x 5 needs a 5 that 144 does not have. Yes, yes, no.",
  },
];

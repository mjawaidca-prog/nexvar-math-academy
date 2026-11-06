// Lesson L3 — transcribed from curriculum/content/U02-L3-prime-factorization.md
import type { PracticeItem } from "../u04";

export const U02L3_GOAL =
  "I can write the prime factorization of a composite number using a factor tree or the ladder method, and I know every correct tree ends at the same set of primes.";

export const U02L3_VOCAB = [
  { term: "Prime factorization", def: "a multiplication made only of prime numbers that builds the number, like 12 = 2 × 2 × 3." },
  { term: "Factor tree", def: "a diagram that keeps splitting composite numbers into factors until every branch ends in a prime." },
  { term: "Ladder method", def: "repeated division by primes, written in a stack, until the quotient is 1." },
  { term: "Branch", def: "one splitting step in a factor tree (36 splits into the branches 6 and 6)." },
];

export const U02L3_TEACHING = {
  workedExample:
    "Prime factorization of 36. Tree: 36 → 6 × 6. Each 6 → 2 × 3. Every leaf is now prime: 2, 3, 2, 3. Collect and tidy: 36 = 2 × 2 × 3 × 3. Multiply back to check: 4 × 9 = 36. ✓ Say why it works: a branch only stops when it reaches a prime, because a composite can always be split once more.",
  selfExplanation: {
    prompt: "A tree branch stops splitting when it reaches…",
    choices: [
      "An even number",
      "A prime number — it has no factor pair left to split into",
      "The number 10",
    ],
    answer: "A prime number — it has no factor pair left to split into",
  },
  paired: "Build a factor tree for 30 and write its prime factorization. → 30 = 2 × 3 × 5 (30 → 5 × 6 → 5 × (2 × 3))",
  faded: "“28 → 4 × 7; 4 splits into 2 × ___, so 28 = 2 × 2 × ___.” → 2; 7, so 28 = 2 × 2 × 7",
};

export const U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the prime factorization of 18.",
    answer: "2 × 3 × 3",
    accept: ["2 x 3 x 3", "2x3x3", "2 × 3²", "2 x 3^2", "2x3^2"],
    hints: [
      "What's the first split on a tree for 18?",
      "Tree: 18 → 2 × 9, and 9 → 3 × 3. All leaves prime?",
      "18 = 2 × 3 × 3. Check: 2 × 9 = 18. ✓",
    ],
    wrongFeedback:
      "Split until every leaf is prime: 18 → 2 × 9, and 9 is not prime — it splits once more into 3 × 3. So 18 = 2 × 3 × 3.",
  },
  {
    n: 2, type: "short",
    question: "Write the prime factorization of 44.",
    answer: "2 × 2 × 11",
    accept: ["2 x 2 x 11", "2x2x11", "2² × 11", "2^2 x 11", "2^2x11"],
    hints: [
      "44 is even — which prime comes out first?",
      "Ladder: 44 ÷ 2 = 22; 22 ÷ 2 = 11; 11 is prime, divide by 11 to reach 1.",
      "44 = 2 × 2 × 11. Check: 4 × 11 = 44. ✓",
    ],
    wrongFeedback:
      "44 is even, so 2 comes out first — twice: 44 ÷ 2 = 22, 22 ÷ 2 = 11, and 11 is prime. So 44 = 2 × 2 × 11. Check: 4 × 11 = 44.",
  },
  {
    n: 3, type: "mc",
    question: "The prime factorization of 45 is:",
    choices: ["3 × 15", "5 × 9", "3 × 3 × 5", "3 × 5 × 5"], answer: "3 × 3 × 5",
    hints: [
      "Cross out any choice containing a composite number.",
      "15 and 9 are composite, so the first two choices can't be prime factorizations. Between the last two, multiply them out: which lands on 45?",
      "3 × 3 × 5 = 45; 3 × 5 × 5 = 75.",
    ],
    wrongFeedback:
      "A prime factorization contains primes only: 15 and 9 are composite, so the first two choices are unfinished trees. Multiply the survivors out: 3 × 3 × 5 = 45, while 3 × 5 × 5 = 75.",
  },
  {
    n: 4, type: "mc",
    question: "Which number has prime factorization 2 × 2 × 3 × 5?",
    choices: ["30", "60", "90", "120"], answer: "60",
    hints: [
      "Multiply the primes in stages: 2 × 2 = 4, then × 3, then × 5.",
      "Tree backwards: 4 × 3 = 12, 12 × 5 = the mystery number.",
      "2 × 2 × 3 × 5 = 60.",
    ],
    wrongFeedback:
      "Multiply the primes back in stages: 2 × 2 = 4, 4 × 3 = 12, 12 × 5 = 60. The number is 60.",
  },
  {
    n: 5, type: "short",
    question: "A grocer packs 48 oranges. Following the ladder for 48 — divide out 2s, then 3 — write the prime factorization of 48.",
    answer: "2 × 2 × 2 × 2 × 3",
    accept: ["2 x 2 x 2 x 2 x 3", "2x2x2x2x3", "2⁴ × 3", "2^4 x 3", "2^4x3"],
    hints: [
      "48 is even. Keep dividing by 2 until the quotient turns odd.",
      "Ladder: 48 ÷ 2 = 24; ÷ 2 = 12; ÷ 2 = 6; ÷ 2 = 3; ÷ 3 = 1. Count the 2s down the side.",
      "Four 2s and one 3: 48 = 2 × 2 × 2 × 2 × 3. Check: 16 × 3 = 48. ✓",
    ],
    wrongFeedback:
      "Keep dividing by 2 while the quotient stays even: 48 → 24 → 12 → 6 → 3, then one 3. Four 2s and a 3: 48 = 2 × 2 × 2 × 2 × 3.",
  },
  {
    n: 6, type: "short",
    question: "Write the prime factorization of 100.",
    answer: "2 × 2 × 5 × 5",
    accept: ["2 x 2 x 5 x 5", "2x2x5x5", "2² × 5²", "2^2 x 5^2", "2^2x5^2"],
    hints: [
      "100 = 10 × 10. What are the prime factors hiding inside each 10?",
      "Tree: each 10 → 2 × 5, so the leaves are 2, 5, 2, 5.",
      "Tidy them: 100 = 2 × 2 × 5 × 5. Check: 4 × 25 = 100. ✓",
    ],
    wrongFeedback:
      "Split each 10 hiding inside 100: 10 → 2 × 5, twice over. The leaves are 2, 5, 2, 5, tidied as 100 = 2 × 2 × 5 × 5.",
  },
  {
    n: 7, type: "short",
    question: "There are 56 students in the gym. Write 56 as a product of primes.",
    answer: "2 × 2 × 2 × 7",
    accept: ["2 x 2 x 2 x 7", "2x2x2x7", "2³ × 7", "2^3 x 7", "2^3x7"],
    hints: [
      "56 is even — start the ladder with 2 and keep going.",
      "Ladder: 56 ÷ 2 = 28; ÷ 2 = 14; ÷ 2 = 7; ÷ 7 = 1.",
      "56 = 2 × 2 × 2 × 7. Check: 8 × 7 = 56. ✓",
    ],
    wrongFeedback:
      "Climb the ladder with 2s: 56 ÷ 2 = 28, ÷ 2 = 14, ÷ 2 = 7, and 7 is prime. Three 2s and a 7: 56 = 2 × 2 × 2 × 7.",
  },
  {
    n: 8, type: "short",
    question: "Write the prime factorization of 84.",
    answer: "2 × 2 × 3 × 7",
    accept: ["2 x 2 x 3 x 7", "2x2x3x7", "2² × 3 × 7", "2^2 x 3 x 7"],
    hints: [
      "Split 84 with a rainbow pair first — try 84 = 7 × 12.",
      "Tree: 7 is prime; 12 → 3 × 4 → 3 × (2 × 2). Gather the leaves.",
      "84 = 2 × 2 × 3 × 7. Check: 4 × 21 = 84. ✓",
    ],
    wrongFeedback:
      "Every branch must end in a prime: 84 = 7 × 12, and 12 splits to 3 × 4, and 4 splits to 2 × 2. Gather all the leaves: 84 = 2 × 2 × 3 × 7.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Ben writes: “54 = 6 × 9, so the prime factorization of 54 is 6 × 9.” Find Ben's mistake and finish the job.",
    answer: "6 and 9 are composite, so the tree isn't finished. Splitting both: 6 = 2 × 3 and 9 = 3 × 3, so 54 = 2 × 3 × 3 × 3.",
    accept: ["54 = 2 × 3 × 3 × 3", "2 x 3 x 3 x 3", "2 × 3³", "2 x 3^3"],
    hints: [
      "A prime factorization may contain only primes. Are 6 and 9 prime?",
      "Keep Ben's tree growing: split the 6 branch and the 9 branch until every leaf is prime.",
      "Leaves: 2, 3, 3, 3 → 54 = 2 × 3 × 3 × 3.",
    ],
    wrongFeedback:
      "6 and 9 are composite — the tree isn't finished. A prime factorization has primes only. Split both branches: 54 = 2 × 3 × 3 × 3.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — same primes from different trees",
    question: "Sofia builds a tree for 72 starting 72 = 9 × 8. Jay starts 72 = 6 × 12. Do they end with the same prime factorization? Show the finished factorization.",
    answer: "Yes — both end at 72 = 2 × 2 × 2 × 3 × 3.",
    accept: ["2 × 2 × 2 × 3 × 3", "2 x 2 x 2 x 3 x 3", "2x2x2x3x3", "2³ × 3²", "2^3 x 3^2"],
    hints: [
      "Finish Sofia's tree first: split 9, then split 8, then split what 8 gives you.",
      "Finish Jay's: 6 → 2 × 3; 12 → 3 × 4 → 3 × (2 × 2). Compare the leaf collections, not the shapes.",
      "Sofia: 3, 3, 2, 2, 2. Jay: 2, 3, 3, 2, 2. Same leaves → 72 = 2 × 2 × 2 × 3 × 3. Check: 8 × 9 = 72. ✓",
    ],
    wrongFeedback:
      "Different tree, same leaves. 72 built from 9 × 8 or from 6 × 12 still ends at 2 × 2 × 2 × 3 × 3 — the primes are the number's fingerprint.",
  },
];

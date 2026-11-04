// Lesson L4 — transcribed from curriculum/content/U02-L4-common-factors-from-prime-factorization.md
import type { PracticeItem } from "../u04";

export const U02L4_GOAL =
  "I can find all the common factors of two numbers — and the greatest one — by comparing their prime factorizations.";

export const U02L4_VOCAB = [
  { term: "Common factor", def: "a factor that two (or more) numbers share. 3 is a common factor of 12 and 18." },
  { term: "Greatest common factor (GCF)", def: "the largest of the common factors. The GCF of 12 and 18 is 6." },
  { term: "Shared prime", def: "a prime factor that appears in both numbers' prime factorizations, like the 2 and a 3 shared by 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3." },
];

export const U02L4_TEACHING = {
  workedExample:
    "Common factors of 12 and 18. Prime factorizations side by side: 12 = 2 × 2 × 3; 18 = 2 × 3 × 3. Circle the shared primes: one 2 and one 3 appear in both. Common factors are built from the shared primes: 2, 3, and 2 × 3 = 6 — plus 1, always. So the common factors are 1, 2, 3, 6, and the greatest is 6. Confirm with factor rainbows: 12 → 1, 2, 3, 4, 6, 12; 18 → 1, 2, 3, 6, 9, 18 — the overlap is exactly 1, 2, 3, 6. Say why it works: a common factor's primes must live inside both numbers, so they can only come from the shared primes.",
  selfExplanation: {
    prompt: "Why is 4 a factor of 12 but NOT a common factor of 12 and 18?",
    choices: [
      "4 is even and 18 is even too, so it should be",
      "4 = 2 × 2 needs two 2s, and 18's factorization has only one 2",
    ],
    answer: "4 = 2 × 2 needs two 2s, and 18's factorization has only one 2",
  },
  paired: "Find the GCF of 10 and 15 using prime factorizations. → 10 = 2 × 5, 15 = 3 × 5; shared prime is 5, so GCF = 5",
  faded: "“20 = 2 × 2 × 5 and 30 = 2 × 3 × 5. Shared primes: 2 and 5. GCF = 2 × 5 = ___.” → 10",
};

export const U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the common factors of 8 and 12.",
    answer: "1, 2, 4",
    hints: [
      "Write both prime factorizations and circle what they share.",
      "8 = 2 × 2 × 2; 12 = 2 × 2 × 3. Shared: two 2s. Build factors from them: 2, and 2 × 2 = 4, plus 1.",
      "Common factors: 1, 2, 4.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the GCF of 15 and 25.",
    answer: "5",
    accept: ["GCF = 5"],
    hints: [
      "Factorize both: where do 15 = 3 × 5 and 25 = 5 × 5 overlap?",
      "Rainbow overlap check: factors of 15 are 1, 3, 5, 15; of 25 are 1, 5, 25. The overlap's biggest member?",
      "Shared prime is 5 alone → GCF = 5.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The GCF of 18 and 24 is:",
    choices: ["3", "4", "6", "8"], answer: "6",
    hints: [
      "Factorize: 18 = 2 × 3 × 3 and 24 = 2 × 2 × 2 × 3. Which primes are shared, and how many times?",
      "Shared: one 2 and one 3. Multiply them — and rule out 4 and 8, which need primes 18 doesn't have (4 needs two 2s; 8 needs three).",
      "GCF = 2 × 3 = 6.",
    ],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of numbers has GCF 4?",
    choices: ["12 and 20", "10 and 14", "9 and 12", "15 and 25"], answer: "12 and 20",
    hints: [
      "A GCF of 4 = 2 × 2, so both numbers need at least two 2s in their factorizations. Check each pair.",
      "10 = 2 × 5 and 14 = 2 × 7 share one 2 only; 9 has no 2s at all; 15 and 25 share 5. Only the first pair survives.",
      "12 = 2 × 2 × 3, 20 = 2 × 2 × 5 → shared 2 × 2 = 4. ✓",
    ],
  },
  {
    n: 5, type: "short",
    question: "28 = 2 × 2 × 7 and 42 = 2 × 3 × 7. Find the GCF of 28 and 42.",
    answer: "14",
    accept: ["GCF = 14"],
    hints: [
      "Line the factorizations up. Which primes appear in both?",
      "Shared: one 2 (42 has only one) and one 7. The 3 in 42 and the second 2 in 28 are not shared.",
      "GCF = 2 × 7 = 14. Check: 28 ÷ 14 = 2, 42 ÷ 14 = 3. ✓",
    ],
  },
  {
    n: 6, type: "short",
    question: "Sam has 18 red pens and 24 blue pens. He makes identical packs using ALL the pens, with the same number of red pens in every pack and the same number of blue pens in every pack. What is the greatest number of packs he can make?",
    answer: "6 packs",
    accept: ["6", "6 packs (3 red and 4 blue in each)"],
    hints: [
      "The number of packs must divide both 18 and 24 exactly. Which concept is that?",
      "Factorize: 18 = 2 × 3 × 3; 24 = 2 × 2 × 2 × 3. Circle the shared primes.",
      "GCF = 2 × 3 = 6 packs. Check: 18 ÷ 6 = 3 red per pack, 24 ÷ 6 = 4 blue per pack. ✓",
    ],
  },
  {
    n: 7, type: "short",
    question: "Two ribbons are 20 cm and 30 cm long. They are cut into pieces that are all the same length, with nothing left over. What is the longest possible piece?",
    answer: "10 cm",
    accept: ["10", "GCF = 10 cm"],
    hints: [
      "The piece length must be a common factor of 20 and 30 — and we want the greatest.",
      "20 = 2 × 2 × 5; 30 = 2 × 3 × 5. Shared primes: 2 and 5.",
      "GCF = 2 × 5 = 10 cm. Check: 20 ÷ 10 = 2 pieces, 30 ÷ 10 = 3 pieces.",
    ],
  },
  {
    n: 8, type: "short",
    question: "Using prime factorizations, list ALL the common factors of 16 and 24.",
    answer: "1, 2, 4, 8",
    hints: [
      "Factorize: 16 is all 2s. How many 2s does 24 have?",
      "16 = 2 × 2 × 2 × 2; 24 = 2 × 2 × 2 × 3. Shared: three 2s. Build every product from up to three 2s, plus 1.",
      "1, 2, 2 × 2 = 4, 2 × 2 × 2 = 8. (The 3 in 24 is not shared, so nothing with a 3 qualifies.)",
    ],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question: "Leo says: “The GCF of 12 and 20 is 2, because 2 is the only prime they share.” Find Leo's mistake.",
    answer: "The shared prime 2 appears twice in both factorizations (12 = 2 × 2 × 3, 20 = 2 × 2 × 5), so both copies count: GCF = 2 × 2 = 4, not 2.",
    accept: ["4", "GCF = 4", "GCF is 4, not 2"],
    hints: [
      "Agree or disagree: is 2 the only shared prime? Now count how many times it is shared.",
      "Circle the 2s on both factorizations: two on the left, two on the right. Shared primes keep their repeats.",
      "GCF = 2 × 2 = 4. Leo counted the type of prime but not its repeats.",
    ],
    wrongFeedback:
      "2 is shared — but it's shared twice. Both numbers carry two 2s, so the GCF takes both copies: 2 × 2 = 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate — greatest number of equal groups",
    question: "A gym class has 36 boys and 48 girls. They form teams so that every team has the same number of boys as every other team, and the same number of girls as every other team, with everyone playing. What is the greatest number of teams they can form?",
    answer: "12 teams",
    accept: ["12", "12 teams (3 boys and 4 girls on each)"],
    hints: [
      "The team count must divide both 36 and 48 exactly — and be the greatest such number.",
      "Factorize: 36 = 2 × 2 × 3 × 3; 48 = 2 × 2 × 2 × 2 × 3. Circle what's shared: two 2s and one 3.",
      "GCF = 2 × 2 × 3 = 12 teams. Check: 36 ÷ 12 = 3 boys per team, 48 ÷ 12 = 4 girls per team. ✓",
    ],
  },
];

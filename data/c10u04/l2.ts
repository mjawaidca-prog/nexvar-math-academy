// Lesson C10U04 L2 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L2_GOAL =
  "I can find the greatest common factor (GCF) and the least common multiple (LCM) of a set of whole numbers using prime factorizations, and I can explain the process — and use them to solve packing and scheduling problems.";

export const C10U04L2_VOCAB = [
  { term: "Multiple", def: "the result of multiplying a number by a whole number: the multiples of 8 are 8, 16, 24, 32, …" },
  { term: "Common multiple", def: "a multiple shared by two or more numbers: 24 is a common multiple of 8 and 12." },
  { term: "Greatest common factor (GCF)", def: "the largest number that divides every number in a set. GCF(12, 18) = 6." },
  { term: "Least common multiple (LCM)", def: "the smallest positive number that is a multiple of every number in a set. LCM(8, 12) = 24." },
];

export const C10U04L2_TEACHING = {
  workedExample:
    "Find GCF(48, 180). Step 1: Factor both: 48 = 2⁴ × 3 and 180 = 2² × 3² × 5. Step 2: A common factor can only use primes that appear in BOTH factorizations: 2 and 3 (the 5 in 180 has no partner in 48). Step 3: For each shared prime, take the SMALLER exponent — the factor must divide both numbers, so it cannot contain more 2s than the stingier number has: 2² (from 180) and 3¹ (from 48). Step 4: GCF = 2² × 3 = 12. Check: 48 ÷ 12 = 4 and 180 ÷ 12 = 15, both whole ✓ Say it plainly: GCF = shared primes, smallest exponents.",
  selfExplanation: {
    prompt: "Why does the GCF of 48 and 180 use 2² and not 2⁴?",
    choices: [
      "Because a common factor must divide 180 as well, and 180 only contains 2² — any factor with 2⁴ would not divide 180",
      "Because we always halve the bigger exponent",
      "Because the GCF takes the larger exponent of each prime",
    ],
    answer: "Because a common factor must divide 180 as well, and 180 only contains 2² — any factor with 2⁴ would not divide 180",
  },
  paired: "Find GCF(84, 126). -> 42 (84 = 2² × 3 × 7; 126 = 2 × 3² × 7; shared at smaller exponents: 2 × 3 × 7 = 42. Check: 84 ÷ 42 = 2, 126 ÷ 42 = 3 ✓)",
  faded:
    "\"72 = 2³ × 3² and 120 = 2³ × 3 × 5 share 2³ and 3, so GCF(72, 120) = 2³ × ___ = ___\" -> 3; 24",
};

export const C10U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find GCF(36, 48).",
    answer: "12", accept: ["12 (36 = 2² × 3²; 48 = 2⁴ × 3; shared at smaller exponents: 2² × 3 = 12)"],
    wrongFeedback: "Factor first: 36 = 2² × 3² and 48 = 2⁴ × 3. A common factor takes the SMALLER exponent of each shared prime: 2² × 3 = 12. Taking 2⁴ builds a number that does not divide 36.",
    hints: [
      "What do you need from L1 before you can start?",
      "Write both prime factorizations and line up the primes they share.",
      "The shared primes are 2 and 3; take each at the exponent from the factorization that has fewer of them, then multiply.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find LCM(9, 12).",
    answer: "36", accept: ["36 (9 = 3²; 12 = 2² × 3; LCM = 2² × 3² = 36)"],
    wrongFeedback: "An LCM must be a multiple of BOTH numbers — 18 is not a multiple of 12. From 9 = 3² and 12 = 2² × 3, take each prime at its LARGEST exponent: 2² × 3² = 36.",
    hints: [
      "Should the answer be bigger or smaller than 12? An LCM is a multiple of both numbers.",
      "Factor both numbers, then list every prime that appears in either one.",
      "Take 2 at its largest exponent (from 12) and 3 at its largest exponent (from 9) and multiply.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "What is LCM(14, 21)?",
    choices: ["42", "294", "21", "84"], answer: "42",
    wrongFeedback: "294 = 14 × 21 is A common multiple, not the least — 14 and 21 share the prime 7, so multiplying counts it twice. The LCM needs 7 only once: 2 × 3 × 7 = 42. (21 alone is not even a multiple of 14.)",
    hints: [
      "Eliminate any option that is not a multiple of both 14 and 21.",
      "294 = 14 × 21 is a common multiple — but is it the least? 21 is not a multiple of 14, and 84 is a multiple of both but not the smallest.",
      "14 = 2 × 7 and 21 = 3 × 7 share the prime 7, so the LCM needs 7 only once: build it from 2 × 3 × 7.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Find GCF(72, 120, 180).",
    answer: "12", accept: ["12 (72 = 2³ × 3²; 120 = 2³ × 3 × 5; 180 = 2² × 3² × 5; shared by ALL three at smaller exponents: 2² × 3 = 12; the 5 appears in only two of the three numbers)"],
    wrongFeedback: "With three numbers, a prime must appear in ALL three factorizations: 72 = 2³ × 3², 120 = 2³ × 3 × 5, 180 = 2² × 3² × 5. Shared at the smallest exponents: 2² × 3 = 12. (24 was the answer for 72 and 120 alone — the 180 caps the 2s at 2².)",
    hints: [
      "With three numbers, a prime must appear in how many factorizations to be shared?",
      "Factor all three numbers (72 and 120 are old friends; 180 = 9 × 20).",
      "Only 2 and 3 appear in all three lists; take the smallest exponent of each across the three and multiply.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A teacher has 96 red pens and 144 blue pens. She wants to build identical supply kits with no pens left over. What is the greatest number of kits she can build, and how many pens of each colour go in each kit?",
    answer: "48 kits, each with 2 red and 3 blue pens", accept: ["48 kits, each with 2 red and 3 blue pens (GCF(96, 144) = 48; 96 ÷ 48 = 2, 144 ÷ 48 = 3)", "48 kits; 2 red, 3 blue"],
    wrongFeedback: "Identical kits with nothing left over is a GCF job: GCF(96, 144) = 48 kits. Then divide each colour by 48: 96 ÷ 48 = 2 red, 144 ÷ 48 = 3 blue. The kit count and the per-kit counts are two different answers — the gate wants both.",
    hints: [
      "\"Identical kits, nothing left over, greatest number\" — is this a GCF or an LCM situation?",
      "The number of kits must divide both 96 and 144 exactly.",
      "Factor both counts, take the shared primes at smaller exponents for the kit count, then divide each pen count by it.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Two buses leave the terminal together at 8:00 a.m. One runs every 12 minutes, the other every 18 minutes. At what time do they next leave together?",
    answer: "8:36 a.m.", accept: ["8:36 a.m. (LCM(12, 18) = 36 minutes)", "8:36"],
    wrongFeedback: "Next together means a common multiple of 12 and 18 — the least one: LCM(12, 18) = 36 minutes after 8:00, so 8:36 a.m. Multiplying to 216 minutes counts the shared factor 6 twice.",
    hints: [
      "\"Next time together\" — you need a time that is a multiple of both intervals. GCF or LCM?",
      "List multiples of 18 until one is also a multiple of 12.",
      "Multiples of 18: 18, 36 — 36 ÷ 12 = 3 exactly. Add that many minutes to 8:00.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Find GCF(16, 24) and LCM(16, 24), then verify your pair using the product check.",
    answer: "GCF = 8, LCM = 48", accept: ["GCF = 8, LCM = 48; check: 8 × 48 = 384 = 16 × 24 ✓ (16 = 2⁴; 24 = 2³ × 3)", "8 and 48"],
    wrongFeedback: "16 = 2⁴ and 24 = 2³ × 3. The GCF takes the smaller power of 2: 8. The LCM takes the larger power and the 3: 48. Audit with the product check: 8 × 48 = 384 = 16 × 24.",
    hints: [
      "Both numbers are built from 2s — what extra prime does 24 have?",
      "GCF uses the smaller power of 2; LCM uses the larger power of 2 and must also cover the 3.",
      "Multiply your GCF and LCM together; the product must equal 16 × 24. If it doesn't, one of the exponents is wrong.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mina finds LCM(6, 10) by multiplying: \"6 × 10 = 60, so LCM(6, 10) = 60.\" Find Mina's mistake and give the correct LCM.",
    answer: "LCM(6, 10) = 30", accept: ["60 is a common multiple of 6 and 10, but not the least one. Multiplying the numbers only gives the LCM when the numbers share no common factor; 6 and 10 share the prime 2, so it gets counted twice. From the factorizations 6 = 2 × 3 and 10 = 2 × 5, the LCM needs each prime once at its largest exponent: 2 × 3 × 5 = 30."],
    wrongFeedback: "60 is A common multiple, not the LEAST one. 6 and 10 share the prime 2, so multiplying counts it twice. From 6 = 2 x 3 and 10 = 2 x 5, take each prime once at its largest exponent: 2 x 3 x 5 = 30.",
    hints: [
      "Is 60 a multiple of both 6 and 10? Then the claim is half right — what word in \"least common multiple\" does it violate?",
      "Compare the prime factorizations of 6 and 10: which prime appears in both?",
      "Build the LCM from the factorizations, using the shared prime only once, and check that your answer divides 60.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Hot dogs come in packs of 8 and buns in packs of 14. What is the smallest number of hot dogs and buns you can buy so that the counts match exactly, and how many packs of each is that?",
    answer: "56 of each: 7 packs of hot dogs and 4 packs of buns", accept: ["56 of each: 7 packs of hot dogs and 4 packs of buns (LCM(8, 14) = 56; 56 ÷ 8 = 7, 56 ÷ 14 = 4)", "56; 7 packs and 4 packs"],
    wrongFeedback: "The matching count is LCM(8, 14) = 56 — not 112 (8 × 14 double-counts the shared 2). Then divide: 56 ÷ 8 = 7 packs of hot dogs, 56 ÷ 14 = 4 packs of buns.",
    hints: [
      "The matching count must be a multiple of 8 and of 14, and you want the smallest one.",
      "8 = 2³ and 14 = 2 × 7 — build the LCM from largest exponents.",
      "Once you have the matching count, divide it by each pack size to get the pack counts.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two ribbons are 72 cm and 108 cm long. They are cut into pieces that are all the same length, with nothing left over. What is the longest possible piece length, and how many pieces do you get in total?",
    answer: "36 cm pieces; 5 pieces in total", accept: ["36 cm pieces; 5 pieces in total (GCF(72, 108) = 36; 72 ÷ 36 = 2 pieces and 108 ÷ 36 = 3 pieces, 2 + 3 = 5)", "36 cm; 5 pieces"],
    wrongFeedback: "Longest equal pieces means GCF: GCF(72, 108) = 36 cm. The pieces: 72 ÷ 36 = 2 and 108 ÷ 36 = 3, so 5 pieces in total - the gate wants both numbers.",
    hints: [
      "The piece length must divide both 72 and 108 exactly, and you want the longest such length. Which of GCF/LCM is that?",
      "Factor both lengths: 72 = 2³ × 3² is this lesson's faded step — factor 108 the same way.",
      "The shared primes at smaller exponents give the length (2² × 3²); then divide each ribbon by it and add the two piece counts.",
    ],
  },
];

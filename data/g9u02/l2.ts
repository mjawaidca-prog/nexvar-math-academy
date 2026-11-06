// Lesson G9U02 L2 - transcribed from curriculum/content/G9U02-exponent-laws.md
import type { PracticeItem } from "../u04";

export const G9U02L2_GOAL =
  "I can evaluate a⁰ and a^(-n), justify both laws from patterns and from the quotient law, and use the power-of-a-product and power-of-a-quotient laws.";

export const G9U02L2_VOCAB = [
  { term: "Zero exponent law", def: "a⁰ = 1 for any nonzero base a. (0⁰ is not defined in this course.)" },
  { term: "Negative exponent law", def: "a^(-n) = 1/a^n for a ≠ 0: a negative exponent means the reciprocal of the positive power." },
  { term: "Reciprocal", def: "the flipped fraction: the reciprocal of 4 is 1/4; of 2³ is 1/2³." },
  { term: "Power of a product law", def: "(ab)^n = a^n · b^n: a power of a product splits onto each factor." },
  { term: "Power of a quotient law", def: "(a/b)^n = a^n/b^n: a power of a quotient splits onto the numerator and the denominator." },
];

export const G9U02L2_TEACHING = {
  workedExample:
    "Build the pattern for base 2: 2³ = 8, 2² = 4, 2¹ = 2. Each step down divides by 2. Step 1: Continue: 2⁰ = 2 ÷ 2 = 1. Step 2: Continue: 2⁻¹ = 1 ÷ 2 = 1/2; 2⁻² = 1/4; 2⁻³ = 1/8. Step 3: Justify with the quotient law: 2³ ÷ 2³ = 2^(3-3) = 2⁰, and 2³ ÷ 2³ = 8/8 = 1, so 2⁰ = 1. Similarly 2⁰ ÷ 2³ = 2^(0-3) = 2⁻³, and 1/8 is its value - hence a^(-n) = 1/a^n. Say it plainly: a negative exponent never makes a negative answer (for a positive base); it makes a RECIPROCAL - a fraction between 0 and 1.",
  selfExplanation: {
    prompt: "Why is 5⁰ = 1 and not 0?",
    choices: [
      "Because 5³ ÷ 5³ = 5⁰ and also = 125/125 = 1 - the quotient law forces it",
      "Because any number times 0 is 0",
      "Because a zero exponent means multiply the base by zero once",
    ],
    answer: "Because 5³ ÷ 5³ = 5⁰ and also = 125/125 = 1 - the quotient law forces it",
  },
  paired: "Evaluate 3⁻² -> 1/3² = 1/9.",
  faded:
    "\"10⁰ = ___; 10⁻¹ = ___; 10⁻² = ___\" -> 1; 1/10 = 0.1; 1/100 = 0.01",
};

export const G9U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 7⁰ and (-5)⁰.",
    answer: "1 and 1", accept: ["1; 1", "Both are 1"],
    hints: [
      "What does the descending pattern give when the exponent reaches 0?",
      "a³ ÷ a³ = a⁰, and any nonzero number divided by itself is...",
      "Both bases, positive or negative, land on the same value: 1.",
    ],
    wrongFeedback:
      "Any NONZERO base to the power 0 is 1 - the pattern divides down to 1, and the quotient law (a^n ÷ a^n) confirms it. The base's sign doesn't matter.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 2⁻³.",
    answer: "1/8", accept: ["1/2³", "1/2^3", "0.125"],
    hints: [
      "Continue the pattern from 2³ = 8 downward, dividing by 2 each step.",
      "8, 4, 2, 1, then the fractions begin: 1/2, 1/4...",
      "Three steps below 2⁰ lands on 1/8.",
    ],
    wrongFeedback:
      "Negative exponent = reciprocal, not negative answer: 2⁻³ = 1/2³ = 1/8. Follow the pattern 8, 4, 2, 1, 1/2, 1/4, 1/8 down from 2³.",
  },
  {
    n: 3, type: "mc",
    question: "10⁻² equals:",
    choices: ["-100", "-20", "0.01", "0.1"], answer: "0.01",
    hints: [
      "Rewrite 10⁻² as a fraction first: 1 over what?",
      "1/10² = 1/100.",
      "1/100 as a decimal is two places: 0.01.",
    ],
    wrongFeedback:
      "10⁻² = 1/10² = 1/100 = 0.01. Negative exponents shrink a positive base into a fraction - they never make it negative (A, B), and two steps down means hundredths, not tenths (D).",
  },
  {
    n: 4, type: "short",
    question: "Rewrite 4⁻³ with a positive exponent, then evaluate.",
    answer: "1/4³ = 1/64", accept: ["1/4^3 = 1/64"],
    hints: [
      "Which law moves a power from numerator to denominator?",
      "4⁻³ = 1/4³.",
      "4³ = 64, so the value is 1/64.",
    ],
    wrongFeedback:
      "Move the power to the denominator: 4⁻³ = 1/4³. Then evaluate the positive power: 4³ = 64, so the value is 1/64.",
  },
  {
    n: 5, type: "short",
    question: "A medicine in the body is halved every hour. What fraction of the original dose remains after 4 hours? Write it as a power with a negative exponent, then as a fraction.",
    answer: "2⁻⁴ = 1/16", accept: ["2^-4 = 1/16", "1/16 of the dose"],
    hints: [
      "One hour leaves 1/2 = 2⁻¹. Four hours applies that how many times?",
      "(2⁻¹)⁴ - power of a power: multiply exponents.",
      "2⁻⁴ = 1/2⁴ = 1/16.",
    ],
    wrongFeedback:
      "Each hour multiplies by 1/2 = 2⁻¹. Four hours: (2⁻¹)⁴ = 2⁻⁴ = 1/16. If you got 1/8, you counted three halvings, not four.",
  },
  {
    n: 6, type: "short",
    question: "Use the power-of-a-product law to expand (3 × 4)², then evaluate.",
    answer: "3² × 4² = 9 × 16 = 144", accept: ["3^2 × 4^2 = 9 × 16 = 144"],
    hints: [
      "The law splits the power onto each factor - what are the factors?",
      "3² × 4².",
      "9 × 16 = 144, matching 12².",
    ],
    wrongFeedback:
      "The exponent applies to BOTH factors: 3² × 4². Check against the direct route: (3 × 4)² = 12² = 144 - both ways must agree.",
  },
  {
    n: 7, type: "mc",
    question: "(x/3)² equals:",
    choices: ["x²/3", "x/9", "x²/9", "2x/3"], answer: "x²/9",
    hints: [
      "What is inside the brackets? Both parts get squared.",
      "Numerator x -> x²; denominator 3 -> 9.",
      "The result is x² over 9.",
    ],
    wrongFeedback:
      "Everything inside the brackets is squared - numerator AND denominator: x²/3² = x²/9. A forgot the denominator; B forgot the numerator.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ruth writes 4⁻² = -16, saying: \"A negative exponent makes the answer negative.\" Find Ruth's mistake and evaluate 4⁻² correctly.",
    answer: "1/16", accept: ["4^-2 = 1/16", "1/16", "Mistake: a negative exponent means RECIPROCAL, not a negative value. 4⁻² = 1/4² = 1/16 (positive)"],
    hints: [
      "Is any value in the base-4 pattern ever negative? List 4², 4¹, 4⁰, 4⁻¹...",
      "16, 4, 1, 1/4 - the values shrink but stay positive.",
      "One more step: 1/16. The sign claim fails the pattern test.",
    ],
    wrongFeedback:
      "Track the pattern for base 4: 16, 4, 1, 1/4, 1/16... - every value stays positive while shrinking. 'Negative' describes the exponent's instruction (flip it), not the answer's sign.",
  },
  {
    n: 9, type: "short",
    question: "Simplify x⁵ ÷ x⁸, writing the answer with a positive exponent.",
    answer: "x⁻³ = 1/x³", accept: ["1/x³", "1/x^3"],
    hints: [
      "Subtract the exponents: 5 - 8 = ?",
      "A negative result means the surviving factors live in the denominator.",
      "x⁻³ flips to 1/x³.",
    ],
    wrongFeedback:
      "5 - 8 = -3: more factors cancel than remain on top, so the power lands in the denominator: x⁻³ = 1/x³.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Evaluate completely: (2³ · 2⁻¹) ÷ 2².",
    answer: "1", accept: ["2⁰ = 1", "2^0 = 1"],
    hints: [
      "Combine all three exponents into one: 3, -1, -2 with + and - as the operations dictate.",
      "3 - 1 - 2 = 0.",
      "A zero exponent on base 2 gives the value 1.",
    ],
    wrongFeedback:
      "Aggregate the exponents: 3 - 1 - 2 = 0, and anything nonzero to the 0 is 1. Cross-check with values: 8 × 1/2 = 4, and 4 ÷ 4 = 1.",
  },
];

// Lesson G9U02 L5 - transcribed from curriculum/content/G9U02-exponent-laws.md
import type { PracticeItem } from "../u04";

export const G9U02L5_GOAL =
  "I can choose the correct exponent law for any expression, evaluate powers with negative bases correctly, and move between standard form, powers of 10 and scientific notation without the unit's standard errors.";

export const G9U02L5_VOCAB = [
  { term: "The five moves", def: "product: add exponents; quotient: subtract; power of a power: multiply; power of a product/quotient: distribute onto every factor." },
  { term: "Zero and negative exponents", def: "a⁰ = 1 (a ≠ 0); a^(-n) = 1/a^n - reciprocal, never a negative value for a positive base." },
  { term: "Base", def: "decided by parentheses: (-2)⁴ ≠ -2⁴." },
  { term: "Scientific notation", def: "a × 10^n with 1 ≤ a < 10; conversion only in this course." },
];

export const G9U02L5_TEACHING = {
  workedExample:
    "Simplify (3²)² ÷ 3³. Step 1: Name the operations: a power of a power, then a division. Step 2: Apply in order: (3²)² = 3⁴ (multiply 2 × 2); 3⁴ ÷ 3³ = 3¹ (subtract 4 - 3). Step 3: Answer: 3. Cross-check by values: (9)² = 81; 81 ÷ 27 = 3. Say it plainly: the law follows the OPERATION, not the look of the expression. When in doubt, expand - the expansion is the judge.",
  selfExplanation: {
    prompt: "In (x⁴)³ · x², which law fires first?",
    choices: [
      "Power of a power on (x⁴)³, because brackets are handled before the outer multiplication",
      "The product law, because multiplication is written first",
      "The quotient law, because division is written before multiplication in the expression",
    ],
    answer: "Power of a power on (x⁴)³, because brackets are handled before the outer multiplication",
  },
  paired: "Simplify (a⁴)³ ÷ a⁵ -> a^(12-5) = a⁷.",
  faded:
    "\"2⁶ ÷ 2² = 2^___ = ___\" -> 4; 16",
};

export const G9U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate (-5)² and -5².",
    answer: "25 and -25", accept: ["(-5)² = 25; -5² = -25", "25; -25"],
    hints: [
      "In each expression, what is inside the power's base?",
      "(-5)² = (-5)(-5); -5² = -(5 × 5).",
      "Two negatives multiply to +25; the held-outside minus gives -25.",
    ],
    wrongFeedback:
      "Parentheses decide the base. (-5)² multiplies -5 by itself: positive 25. -5² squares 5 and applies the minus afterwards: -25.",
  },
  {
    n: 2, type: "short",
    question: "Simplify (b³)² ÷ b⁴.",
    answer: "b²", accept: ["b^2"],
    hints: [
      "Which part is bracketed? That law goes first.",
      "(b³)² = b⁶; now divide by b⁴.",
      "6 - 4 = 2: b².",
    ],
    wrongFeedback:
      "Brackets first: power of a power (3 × 2 = 6), then the quotient (6 - 4 = 2).",
  },
  {
    n: 3, type: "mc",
    question: "6⁻² equals:",
    choices: ["-36", "1/36", "-1/36", "36"], answer: "1/36",
    hints: [
      "Negative exponent - what operation does it command?",
      "Flip: 1/6².",
      "6² = 36, so the value is 1/36 (positive).",
    ],
    wrongFeedback:
      "Negative exponent = reciprocal of the positive power: 1/6² = 1/36 - positive and small. A and C invent a sign; D drops the flip.",
  },
  {
    n: 4, type: "short",
    question: "Write 520,000 in scientific notation.",
    answer: "5.2 × 10⁵", accept: ["5.2 x 10^5", "5.2 × 10^5"],
    hints: [
      "Set the coefficient in [1, 10): 5.2.",
      "520,000 = 5.2 × 100,000 - name 100,000 as a power of 10.",
      "Five zeros: 10⁵.",
    ],
    wrongFeedback:
      "Coefficient 5.2, and 520,000 = 5.2 × 100,000 = 5.2 × 10⁵ (five jumps).",
  },
  {
    n: 5, type: "short",
    question: "Light travels about 3 × 10⁸ m in one second. Write this speed in standard form.",
    answer: "300,000,000 m/s", accept: ["300,000,000", "300000000 m/s", "300000000"],
    hints: [
      "Positive exponent 8: the point moves right from 3 - how many places?",
      "3 -> 30 -> 300 -> ... eight jumps, zeros filling.",
      "300,000,000 (nine digits total).",
    ],
    wrongFeedback:
      "Move the point 8 places right from 3: 300,000,000 - a 3 followed by eight digits in total positions. (Conversion only - no calculation in scientific notation is asked.)",
  },
  {
    n: 6, type: "short",
    question: "Simplify x⁻⁴ · x⁹.",
    answer: "x⁵", accept: ["x^5"],
    hints: [
      "Same base, multiplied - add the exponents, signs included.",
      "-4 + 9.",
      "The sum is 5: x⁵.",
    ],
    wrongFeedback:
      "Product law with a negative exponent in play: -4 + 9 = 5. The result is positive because MORE factors were multiplied than flipped.",
  },
  {
    n: 7, type: "mc",
    question: "(2²)³ ÷ 2⁴ equals:",
    choices: ["4", "64", "1,024", "2"], answer: "4",
    hints: [
      "Do the bracket first: (2²)³ = 2 to what?",
      "2⁶ ÷ 2⁴ -> subtract: 2².",
      "2² as a value is 4.",
    ],
    wrongFeedback:
      "Exponents: 2 × 3 - 4 = 2, and 2² = 4. B is the value BEFORE dividing; C is 2¹⁰ (multiplying all the exponents); D is the unsimplified exponent.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marta simplifies (2³)² as 2⁵, saying: \"A power of a power adds the exponents.\" Find Marta's mistake and simplify correctly, checking by expansion.",
    answer: "(2³)² = 2⁶ = 64", accept: ["(2^3)^2 = 2^6 = 64", "(2³)² = 2⁶ = 64", "Mistake: a power of a power MULTIPLIES exponents: (2³)² = 2⁶ = 64. Expansion check: (2³)² = 8² = 64, while 2⁵ = 32 ≠ 64"],
    hints: [
      "Expand Marta's expression directly: (2³)² = 8 × 8 = ?",
      "64. Now which power of 2 is 64?",
      "2⁶ - six factors, from multiplying 3 × 2, not adding 3 + 2.",
    ],
    wrongFeedback:
      "Adding is the PRODUCT law (2³ × 2²). Here there are 2 groups of 3 factors - 3 × 2 = 6 factors. When a law feels uncertain, expand: 8² settles it.",
  },
  {
    n: 9, type: "short",
    question: "Write 0.000081 in scientific notation.",
    answer: "8.1 × 10⁻⁵", accept: ["8.1 x 10^-5", "8.1 × 10^-5"],
    hints: [
      "First nonzero digit: 8 - build the coefficient 8.1.",
      "Count the point's jumps from 0.000081 to 8.1: five.",
      "Below 1, so negative exponent: 8.1 × 10⁻⁵.",
    ],
    wrongFeedback:
      "Coefficient 8.1; the point jumps 5 places right to reach 8.1 from 0.000081, and the number is below 1: × 10⁻⁵. Verify: 8.1 × 0.00001 = 0.000081.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Evaluate completely: (2³)² ÷ 2⁵ × 2⁰.",
    answer: "2", accept: ["2¹ = 2", "2^1 = 2"],
    hints: [
      "List the three moves in order: bracket, division, × 2⁰.",
      "Exponents: (3 × 2) - 5 + 0.",
      "The exponent is 1: answer 2 (64 ÷ 32 × 1 agrees).",
    ],
    wrongFeedback:
      "Three moves in sequence: power of a power (3 × 2 = 6), quotient (6 - 5 = 1), and × 2⁰ multiplies by 1 - it does NOT zero anything out. Values confirm: 64 ÷ 32 = 2.",
  },
];

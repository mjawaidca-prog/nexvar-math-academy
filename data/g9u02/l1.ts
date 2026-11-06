// Lesson G9U02 L1 - transcribed from curriculum/content/G9U02-exponent-laws.md
import type { PracticeItem } from "../u04";

export const G9U02L1_GOAL =
  "I can simplify products, quotients and powers of powers using the exponent laws, justify each law by expanding into repeated multiplication, and read parentheses correctly when the base is negative.";

export const G9U02L1_VOCAB = [
  { term: "Base", def: "the number or variable being repeatedly multiplied: in (-3)⁴ the base is -3; in -3⁴ the base is 3 and the negative sign is applied afterwards." },
  { term: "Exponent (power)", def: "the small raised number counting the repeated factors: 2⁵ = 2×2×2×2×2." },
  { term: "Product of powers law", def: "a^m × a^n = a^(m+n): same base, multiply -> ADD the exponents." },
  { term: "Power of a power law", def: "(a^m)^n = a^(mn): a power raised to a power -> MULTIPLY the exponents." },
  { term: "Quotient of powers law", def: "a^m ÷ a^n = a^(m-n): same base, divide -> SUBTRACT the exponents, because dividing cancels that many factors." },
];

export const G9U02L1_TEACHING = {
  workedExample:
    "Simplify 2³ × 2² by expansion. Step 1: Expand each power: 2³ = 2×2×2 and 2² = 2×2. Step 2: Join them: (2×2×2) × (2×2) - that is five 2s multiplied: 2⁵. Step 3: Count: 3 factors + 2 factors = 5 factors. So 2³ × 2² = 2^(3+2) = 2⁵ = 32. Say it plainly: multiplying powers with the SAME base adds the exponents, because you are just joining two strings of the same factor. Then the parentheses investigation: the base of (-2)⁴ is -2 (the parentheses include the sign), so (-2)⁴ = (-2)(-2)(-2)(-2) = 16. In -2⁴ the base is 2 and the minus is applied last: -2⁴ = -(2×2×2×2) = -16. Same digits, different base, different answer. Then the division check: 2⁵ ÷ 2² by expansion is (2×2×2×2×2) ÷ (2×2) — two 2s cancel, three survive: 2³. Dividing powers with the SAME base subtracts the exponents, because you are cancelling factors from the string.",
  selfExplanation: {
    prompt: "Why does 2³ × 2² = 2⁵ and not 2⁶?",
    choices: [
      "Because the factors join: 3 twos and 2 twos make 5 twos - exponents ADD when the base is multiplied",
      "Because 3 × 2 = 6",
      "Because multiplying powers always multiplies everything, bases and exponents alike",
    ],
    answer: "Because the factors join: 3 twos and 2 twos make 5 twos - exponents ADD when the base is multiplied",
  },
  paired: "Simplify x⁴ · x³ and evaluate (-3)² and -3² -> x⁷; (-3)² = 9; -3² = -9.",
  faded:
    "\"3² × 3³ = 3^(2+___) = 3^___ = ______\" -> 3; 5; 243",
};

export const G9U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 3² × 3⁴ as a single power, then evaluate it.",
    answer: "3⁶ = 729", accept: ["3^6 = 729"],
    hints: [
      "How many 3s are in each power's expansion?",
      "(3×3) joined with (3×3×3×3) - count the string.",
      "Six 3s: 3⁶, and 3⁶ = 729.",
    ],
    wrongFeedback:
      "Expand if unsure: (3×3)(3×3×3×3) is six 3s, not eight. Multiplying powers ADDS exponents - multiplying them (2 × 4) is the power-of-a-power move.",
  },
  {
    n: 2, type: "short",
    question: "Simplify x⁵ · x².",
    answer: "x⁷", accept: ["x^7"],
    hints: [
      "Are the bases the same? Which law joins two strings of factors?",
      "x⁵ is five x's; x² is two more.",
      "Seven x's in the joined string: x⁷.",
    ],
    wrongFeedback:
      "Same base, multiplying: join the strings - 5 factors and 2 more factors make 7 factors of x.",
  },
  {
    n: 3, type: "mc",
    question: "(4²)³ equals:",
    choices: ["4⁵", "4⁶", "4⁸", "4⁹"], answer: "4⁶",
    hints: [
      "(4²)³ means 4² written how many times, multiplied?",
      "Three groups of two factors each.",
      "3 × 2 = 6 factors of 4.",
    ],
    wrongFeedback:
      "A adds the exponents (that's the product law). A power of a power means 3 groups of 2 factors: 3 × 2 = 6 factors.",
  },
  {
    n: 4, type: "short",
    question: "Simplify 7⁵ ÷ 7³ and evaluate.",
    answer: "7² = 49", accept: ["7^2 = 49"],
    hints: [
      "Expand 7⁵ and cancel 7³ worth of factors.",
      "Five 7s, cancel three, two survive.",
      "7² - and 7 × 7 = 49.",
    ],
    wrongFeedback:
      "Cancel the expansion: five 7s divided by three 7s leaves two 7s. Quotient law SUBTRACTS exponents (5 - 3); dividing them is not a law.",
  },
  {
    n: 5, type: "short",
    question: "A bacterium population grows by a factor of 2² in the morning and by a factor of 2⁴ in the afternoon. Write the total growth factor as a single power and evaluate it.",
    answer: "2² × 2⁴ = 2⁶ = 64", accept: ["2^6 = 64", "64 - the population is multiplied by 64 overall"],
    hints: [
      "Morning growth × afternoon growth - which operation joins growth factors?",
      "2² × 2⁴ with the same base.",
      "Add exponents: 2⁶ = 64 times the starting population.",
    ],
    wrongFeedback:
      "Successive growth factors MULTIPLY. Same base 2, so the product law applies: add the exponents, then evaluate 2⁶.",
  },
  {
    n: 6, type: "short",
    question: "Evaluate (-3)⁴ and -3⁴.",
    answer: "(-3)⁴ = 81; -3⁴ = -81", accept: ["(-3)^4 = 81; -3^4 = -81", "81; -81"],
    hints: [
      "In each expression, what is the base - read the parentheses.",
      "(-3)⁴ has four (-3) factors (two negatives pair to positive, twice); -3⁴ has four 3s with a minus held outside.",
      "9 × 9 = 81 for the pairs; the second answer is -81.",
    ],
    wrongFeedback:
      "In (-3)⁴ the base is -3: four negative factors multiply to a positive. In -3⁴ the base is 3 and the negative applies to the finished power: -(81).",
  },
  {
    n: 7, type: "mc",
    question: "a⁶ ÷ a² equals:",
    choices: ["a³", "a⁴", "a⁸", "a¹²"], answer: "a⁴",
    hints: [
      "Division of powers - what happens to factors?",
      "Six a's, cancel two.",
      "Four a's remain: a⁴.",
    ],
    wrongFeedback:
      "Division cancels factors: 6 - 2 = 4 remain. A divides the exponents (no such law); C and D use the wrong operation on the exponents.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam simplifies 2³ × 2⁴ as 2¹², saying: \"When you multiply powers, you multiply the exponents.\" Find Sam's mistake and simplify correctly.",
    answer: "2⁷ = 128", accept: ["2^7 = 128", "Mistake: multiplying exponents belongs to a power of a power. For a product with the same base, ADD: 2³ × 2⁴ = 2⁷ = 128"],
    hints: [
      "Check Sam's way with plain numbers: what are 2³ and 2⁴ worth?",
      "8 × 16 = 128 - is 128 equal to 2¹² = 4,096?",
      "The product law adds exponents; 2⁷ = 128 matches the expansion.",
    ],
    wrongFeedback:
      "Test the claim by expansion: 2³ = 8 and 2⁴ = 16, and 8 × 16 = 128 - but 2¹² = 4,096. The expansion is the judge: joined strings add their factor counts.",
  },
  {
    n: 9, type: "short",
    question: "Simplify (x³)² · x.",
    answer: "x⁷", accept: ["x^7"],
    hints: [
      "Handle the brackets first - which law?",
      "(x³)² = x⁶; then multiply by one more x.",
      "6 + 1 = 7 factors: x⁷.",
    ],
    wrongFeedback:
      "Two laws in order: power of a power first (3 × 2 = 6), then the product law with the final x (6 + 1 = 7).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Evaluate completely: (3² × 3³) ÷ 3⁴.",
    answer: "3", accept: ["3¹ = 3", "3^1 = 3"],
    hints: [
      "Work the numerator as one product first.",
      "3² × 3³ = 3⁵; then divide by 3⁴.",
      "5 - 4 = 1: the answer is 3¹ = 3 (expansion agrees: 243 ÷ 81).",
    ],
    wrongFeedback:
      "Do it both ways and make them agree: exponents give 2 + 3 - 4 = 1; values give 243 ÷ 81 = 3. If the two ways disagree, re-expand - the laws never lie.",
  },
];

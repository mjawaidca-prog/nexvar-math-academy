// Lesson G8U04 L1 - transcribed from curriculum/content/G8U04-powers-monomials.md
import type { PracticeItem } from "../u04";

export const G8U04L1_GOAL =
  "I can read an algebraic term as a coefficient times a power, unfold it into a multiplication, fold a multiplication back into a term, and evaluate a term by substituting a value - computing the power before the coefficient.";

export const G8U04L1_VOCAB = [
  { term: "Algebraic term (monomial)", def: "the product of a coefficient and a power, like 4x³. A term is a single chunk of an expression." },
  { term: "Coefficient", def: "the number factor in a term, including its sign: in -4y⁵ the coefficient is -4." },
  { term: "Power", def: "a repeated multiplication written with an exponent: x³ means x · x · x. The variable is the base; the exponent counts the factors." },
  { term: "Expanded form", def: "a term written out as an explicit multiplication: 4x³ expanded is 4 · x · x · x." },
];

export const G8U04L1_TEACHING = {
  workedExample:
    "Take the term 4x³. Step 1: Read it in two parts: a coefficient, 4, and a power, x³. Step 2: The power unfolds: x³ = x · x · x. So the whole term unfolds to 4 · x · x · x - four factors: one number and three copies of the variable. Step 3: Fold it back: count the x factors (three) - that count is the exponent. The number factor stays in front as the coefficient: 4x³. Step 4: Watch the sign travel: -3x² unfolds to (-3) · x · x. The coefficient is -3, not 3 - the sign is part of the coefficient. Say it plainly: an algebraic term is a multiplication that has been folded up. The exponent counts copies of the variable only - it never counts the coefficient.",
  selfExplanation: {
    prompt: "In 4x³, why does the exponent 3 not apply to the 4?",
    choices: [
      "The exponent sits on the variable and counts copies of the variable; the coefficient is a separate single factor",
      "Because 4 is too big to be raised to a power",
    ],
    answer: "The exponent sits on the variable and counts copies of the variable; the coefficient is a separate single factor",
  },
  paired: "Unfold 5n⁴ into a multiplication -> 5 · n · n · n · n (coefficient 5, then four n factors)",
  faded:
    "\"7 · a · a = 7a^___\" -> 2",
};

export const G8U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 6x³ in expanded form, as an explicit multiplication.",
    answer: "6 · x · x · x", accept: ["6 * x * x * x", "6x · x · x"],
    hints: [
      "The exponent counts copies of what?",
      "x³ is three x factors; the coefficient 6 is one single factor in front.",
      "6 · x · x · x.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write 7 · a · a as a single algebraic term.",
    answer: "7a²", accept: ["7a^2"],
    hints: [
      "How many a factors are being multiplied?",
      "Two a factors fold into the power a², and the 7 stays in front as coefficient.",
      "7a².",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which expression equals 5 · m · m · m · m?",
    choices: ["5m³", "20m", "5m⁴", "m²⁰"], answer: "5m⁴",
    hints: [
      "Count the m factors before looking at the options.",
      "There are four m's, so the power is m⁴ and the coefficient is 5.",
      "5m⁴ - the option with coefficient 5 and exponent 4.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Evaluate 2x³ when x = 3.",
    answer: "54",
    hints: [
      "What is computed first, the power or the multiplication by 2?",
      "Powers first: 3³ = 27. Then the coefficient multiplies: 2 × 27.",
      "54.",
    ],
  },
  {
    n: 5, type: "short",
    question: "The volume of a cube with edge length x metres is x³ cubic metres. Write out what x³ means as a multiplication, and find the volume when x = 2 m.",
    answer: "x³ = x · x · x; volume = 8 m³", accept: ["x * x * x; 8 m^3", "x · x · x; 8 m³", "8 m³"],
    hints: [
      "Substitute x = 2 into x³.",
      "2³ means 2 · 2 · 2.",
      "2 · 2 · 2 = 8 m³.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "In the term -4y⁵, what are the coefficient and the exponent?",
    choices: ["coefficient 4, exponent 5", "coefficient -4, exponent 5", "coefficient -4, exponent -5", "coefficient 5, exponent -4"], answer: "coefficient -4, exponent 5",
    hints: [
      "Does the coefficient include the sign in front of the term?",
      "The sign travels with the number: the coefficient is -4. The small raised number is the exponent: 5.",
      "Coefficient -4, exponent 5.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A student writes the term 1x⁴. Rewrite it using the conventional representation.",
    answer: "x⁴", accept: ["x^4"],
    hints: [
      "What does convention say about a coefficient of 1?",
      "A coefficient of 1 is not written.",
      "x⁴.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says 3x² means 3 · x · 3 · x, so when x = 2 she gets 3x² = 36. Find her mistake and evaluate 3x² at x = 2 correctly.",
    answer: "3x² = 3 · x · x = 12 at x = 2 - Priya inserted an extra factor of 3", accept: ["Priya unfolded the power as if the exponent applied to the whole term, inserting an extra factor of 3. The exponent applies to x only: 3x² = 3 · x · x. At x = 2: 3 · 2 · 2 = 12.", "12"],
    hints: [
      "Follow Priya's expansion and count the factors of 3. Where did the second 3 come from?",
      "In 3x² the coefficient 3 appears exactly once; the power x² contributes two x factors and nothing else.",
      "3x² = 3 · x · x = 3 · 2 · 2 = 12.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Evaluate -2x³ when x = 2.",
    answer: "-16", accept: ["-2 × 8 = -16"],
    hints: [
      "Compute the power first: what is 2³?",
      "2³ = 8. The coefficient is -2, so multiply -2 × 8.",
      "-16.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "a) Write 8 · k · k · k · k · k as a single term. b) Write 8k⁵ in expanded form.",
    answer: "a) 8k⁵ b) 8 · k · k · k · k · k", accept: ["a) 8k^5 b) 8 * k * k * k * k * k"],
    hints: [
      "Part (a): count the k factors - the count becomes the exponent.",
      "There are five k's, so the power is k⁵ with coefficient 8. Part (b) runs the same fact backwards: the exponent 5 unfolds into five k factors.",
      "a) 8k⁵; b) 8 · k · k · k · k · k.",
    ],
  },
];

// Lesson C10U05 L6 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L6_GOAL =
  "I can walk into any mixed exponents problem, choose the right law for each step, correct other people's simplifications, and state every restriction a problem carries - with the reason for each one.";

export const C10U05L6_VOCAB = [
  { term: "Simplest form", def: "recap of the unit's canonical dress: positive exponents only; rational exponents in power form unless a value or radical is requested; exact values as whole numbers or single fractions." },
  { term: "Restriction", def: "a condition on a variable that an expression silently carries (a != 0; a >= 0 under an even index). In this clinic a restriction is not stated until its reason can be stated with it." },
];

export const C10U05L6_TEACHING = {
  workedExample:
    "A student hands in: (i) (2^3)^2 = 2^5; (ii) 5^-1 = -5. The clinic's three questions, in order: What law did they reach for? What does expanded form (or a value) say? What is the correction? (i) They reached for the product law (adding 3 + 2). Expanded form says (2^3)^2 is the 3-factor string repeated twice - 6 factors. Correction: (2^3)^2 = 2^6 = 64. (Their 2^5 = 32 fails the by-values check too: (2^3)^2 = 8^2 = 64.) (ii) They read the exponent's sign as the value's sign. The pattern says a negative exponent is a reciprocal. Correction: 5^-1 = 1/5. (Their -5 fails the size check as well: 5^-1 sits between 5^0 = 1 and 5^-2 = 1/25, so it must be a small positive fraction.) The habit, stated: never argue with a claim in the abstract - re-derive it from expanded form or test it on values.",
  selfExplanation: {
    prompt: "What single habit catches both errors in the worked example?",
    choices: [
      "Expanded form can audit any claim — the laws are just bookkeeping for the expanded form",
      "Memorizing the five laws more firmly",
      "Because checking the coefficient alone is enough to audit a claim",
    ],
    answer: "Expanded form can audit any claim — the laws are just bookkeeping for the expanded form",
  },
  paired: "A student writes (a^2)^4 = a^6. Correct the claim, with the reason -> (a^2)^4 = a^8: the 2-factor string repeats 4 times, so the exponents multiply (2 * 4); a^6 came from adding, the side-by-side law",
  faded:
    "\"Claim: 10^-2 = -100. The sign of an exponent tells you to take the ___ of the power; 10^-2 = 1/10^___ = ___\" -> reciprocal; 2; 1/100 (= 0.01)",
};

export const C10U05L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify (x^3)^2 * x^-4. Give the answer as a single power with a positive exponent.",
    answer: "x^2",
    hints: [
      "Two shapes are stacked: a power of a power, then a product. Which law fires first?",
      "Brackets first: (x^3)^2 multiplies exponents to x^6; then the product law adds 6 and -4.",
      "The combined exponent is a small positive number - write the finished power.",
    ],
    wrongFeedback: "If you landed on x^-2 or x^5, one law borrowed the other's move. Brackets multiply; side-by-side adds - in that order.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 81^(3/4).",
    answer: "27",
    hints: [
      "Denominator first, as always in this unit: which root does 81 face, and what small number survives it?",
      "3^4 = 81, so the root step yields 3.",
      "Raise 3 to the numerator's power - 3^3 is the last chain.",
    ],
    wrongFeedback: "If you tried the power-first route and met 81^3, retreat and root first - the clinic's standing order.",
  },
  {
    n: 3, type: "short",
    question: "Evaluate (5/2)^-1.",
    answer: "2/5",
    hints: [
      "Exponent -1 is the purest form of the L3 move - what is it, in one word?",
      "Reciprocal: flip the whole fraction 5/2.",
      "The flipped fraction, to the power 1, is itself - write it.",
    ],
    wrongFeedback: "If you wrote -5/2 or 5/2, the flip never happened or a phantom sign appeared. (5/2)^-1 asks only: what is the reciprocal of 5/2?",
  },
  {
    n: 4, type: "short",
    question: "Express the sixth root of (11^5) as a single power.",
    answer: "11^(5/6)",
    hints: [
      "Two numbers, two jobs - name each job before writing anything.",
      "The index goes downstairs; the power already on 11 goes upstairs.",
      "Assemble the fraction exponent on base 11.",
    ],
    wrongFeedback: "If you wrote 11^(6/5), the jobs swapped. Say it: root below, power above.",
  },
  {
    n: 5, type: "short",
    question: "A square plot of land has area 6^4 m^2. Find its side length - as a single power, and as a number of metres.",
    answer: "6^2 = 36 m", accept: ["36 m", "36"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "6⁴ m²",
        },
      ],
      caption:
        "The plot as given: a square of area 6⁴ m², so each side is the root of that area. In this unit a root is a power — the side is the area raised to the 1/2, one power of a power to simplify.",
    },
    hints: [
      "Side from area is a root - and in this unit a root is which power?",
      "The side is (6^4)^(1/2): one power raised to another, so the exponents multiply: 4 * 1/2.",
      "The exponent simplifies to 2 - evaluate 6^2 for the number.",
    ],
    wrongFeedback: "If you halved the area to 648 or wrote 6^8, the operation was aimed at the wrong object: the root acts on the power as a whole, multiplying its exponent by 1/2.",
  },
  {
    n: 6, type: "short",
    question: "A laboratory sample has mass 2^6 g. It is divided into portions of 2^-1 g each. How many portions are there?",
    answer: "128 portions", accept: ["128"],
    hints: [
      "'How many portions' is a division - of which two powers?",
      "Quotient law: subtract the exponents, and the divisor's exponent is negative - subtracting a negative is the step to watch.",
      "The exponent becomes 6 + 1; 2 to that power is a doubling chain: 2^6 = 64 is known - one more double.",
    ],
    wrongFeedback: "If you got 32 (2^5), the negative exponent was subtracted as if positive. Dividing by 2^-1 is dividing by 1/2 - the count must grow, not shrink: 128 portions of a half-gram each.",
  },
  {
    n: 7, type: "mc",
    question: "For a != 0, which expression is NOT equal to 1?",
    choices: ["a^3 * a^-3", "(a^5)^0", "a^2 / a^2", "a^-1 * a^-1"], answer: "a^-1 * a^-1",
    hints: [
      "Do not hunt the odd one out by feel - simplify each option's exponent.",
      "Three of the four collapse to a^0 by three different laws of this unit.",
      "The survivor has exponent -2 - evaluate what it equals instead.",
    ],
    wrongFeedback: "A, B and C are the zero exponent wearing three costumes. D's counts add to -2, and 1/a^2 equals 1 only for special a - the question asks what is not equal to 1, full stop.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Renata simplifies (16x^4)^(1/2) and writes 4x^4, explaining: \"The 1/2 applies to the 16, giving 4, and the x^4 just comes along.\" Identify her error and write the correct simplification, noting any restriction on x.",
    answer: "The exponent 1/2 applies to every factor of the base - the power-of-a-product law - not only to the coefficient. (16x^4)^(1/2) = 16^(1/2) * (x^4)^(1/2) = 4 * x^2 = 4x^2. No restriction on x is needed: the base 16x^4 is never negative (x^4 >= 0 for every real x), and (x^4)^(1/2) = x^2 holds for all real x.",
    accept: ["4x^2, with no restriction on x needed", "Her error: the 1/2 must also apply to x^4; the correct simplification is 4x^2, valid for all real x"],
    hints: [
      "Test Renata's claim at a value: set x = 2. Her answer gives 4 * 16 = 64; the original gives the square root of 256 = 16. They disagree - where did the factor of 4 leak out?",
      "Apply the power-of-a-product law honestly: the 1/2 lands on 16 and on x^4 separately, and (x^4)^(1/2) is a power of a power.",
      "(x^4)^(1/2) = x^2 - assemble the correction, then check the restriction honestly: the base 16x^4 is never negative, so this even index imposes no restriction on x.",
    ],
    wrongFeedback: "An outside exponent has never applied to 'just the number.' Every factor inside the brackets is raised - and check restrictions against the BASE, not the variable: 16x^4 is never negative, so none arises here.",
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: 4^(1/2), 4^0, 4^-1, 4^(3/2). Give the value of each as part of your answer.",
    answer: "4^-1 = 1/4, then 4^0 = 1, then 4^(1/2) = 2, then 4^(3/2) = 8",
    accept: ["1/4, 1, 2, 8", "4^-1, 4^0, 4^(1/2), 4^(3/2)"],
    hints: [
      "What must happen to dressed powers before any ordering is trustworthy?",
      "Evaluate all four: one is a reciprocal, one is the zero exponent, one is a root, one is root-then-power.",
      "With 1/4, 1, 2, 8 on the table, the order writes itself - including which dressed form owns each value.",
    ],
    wrongFeedback: "If 4^(3/2) was placed before 4^(1/2) 'because its exponent is a fraction too,' evaluate: the numerator 3 cubes the root - 8 beats 2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (a^(1/2) * a^(3/2)) / a^-1 to a single power. Then state all restrictions on a, explaining where each one comes from.",
    answer: "a^3, with a > 0",
    accept: ["a^3 (a > 0)", "a^3 - restrictions: a >= 0 from the even index 2 in the exponents' denominators, and a != 0 because the expression divides by a^-1; together a > 0"],
    hints: [
      "Work the numerator first: which law, and what does it do to 1/2 and 3/2?",
      "The numerator is a^2; now the division - subtracting a negative exponent is the step to slow down for. The power should come out a small whole number.",
      "The power is done; the gate is not. Audit the original expression for its two silent assumptions: one from an even denominator in an exponent, one from a division. Name each restriction and the step that imposes it.",
    ],
    wrongFeedback: "Two traps guard this gate: 2 - (-1) is 3, not 1; and a restriction recited without its source earns nothing - the even index imposes a >= 0, the division imposes a != 0, and together they leave a > 0.",
  },
];

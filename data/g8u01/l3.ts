// Lesson G8U01 L3 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L3)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U01L3_GOAL =
  "I can multiply any two rational numbers - integers, decimals, fractions - predict the sign of the product before computing, and justify the sign rules with patterns and repeated addition instead of just memorizing them.";

export const G8U01L3_VOCAB = [
  { term: "Product", def: "the result of a multiplication." },
  { term: "Factor", def: "one of the numbers being multiplied: in -2.5 x 3/5, the factors are -2.5 and 3/5." },
  { term: "Magnitude", def: "a number's distance from zero, ignoring sign (review from Grade 7). Multiplication splits into two jobs: multiply the magnitudes, then settle the sign." },
];

export const G8U01L3_TEACHING = {
  workedExample:
    "Build the pattern before using it. 3 x (-4) is repeated addition: (-4) + (-4) + (-4) = -12. So a positive x a negative is negative: 3 x (-4) = -12. On the line: three jumps of -4 land at -12. Now run the multiplier down for (-3) x n and watch the products climb by 3: (-3) x 2 = -6, (-3) x 1 = -3, (-3) x 0 = 0, (-3) x (-1) = 3, (-3) x (-2) = 6. Each step the product grows by +3, so the pattern FORCES (-3) x (-4) = 12 - a negative x a negative is positive, because anything else would break the pattern. Summary (now earned, not memorized): same signs -> positive product; different signs -> negative product; and the magnitude is always just the product of the magnitudes.",
  selfExplanation: {
    prompt: "Why must (-3) x (-4) be positive?",
    choices: [
      "The pattern (-3) x 2 = -6, (-3) x 1 = -3, (-3) x 0 = 0 rises by 3 each step, forcing (-3) x (-4) = 12",
      "Two negatives always cancel in every operation",
      "Because the two minus signs merge into a plus sign when the numbers are multiplied",
    ],
    answer: "The pattern (-3) x 2 = -6, (-3) x 1 = -3, (-3) x 0 = 0 rises by 3 each step, forcing (-3) x (-4) = 12",
  },
  paired: "-6 x 7 -> different signs: -42",
  faded:
    "\"-9 x (-5): same signs, so the sign is ___; magnitudes 9 x 5 = 45, so the product is ___.\" -> positive; 45",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: -12,
      max: 12,
      step: 2,
      start: 0,
      jumps: [
        { from: 0, to: -12, label: "-4 each", hops: 3 },
      ],
      caption:
        "3 × (-4) as repeated addition: three jumps of -4 from 0 land at -12. Run the multiplier down and the products climb by 3 each step — the pattern forces (-3) × (-4) = 12.",
    } satisfies VisualSpec,
  },
};

export const G8U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "-8 x 5 = ___",
    answer: "-40",
    hints: [
      "Same signs or different signs - so what sign does the pattern force?",
      "On the line: repeated addition, five jumps of -8 (or eight of -5).",
      "Magnitudes: 8 x 5, with the sign for different-sign factors.",
    ],
    wrongFeedback:
      "Different signs give a negative product - the pattern and repeated addition agree. Magnitudes 8 x 5 = 40, sign negative: -40.",
  },
  {
    n: 2, type: "short",
    question: "-7 x (-9) = ___",
    answer: "63",
    hints: [
      "Run the pattern mentally: (-7) x 1 = -7, (-7) x 0 = 0 - as the second factor drops below zero, what happens to the product?",
      "Same signs: the product lands on the positive side of the line.",
      "Magnitudes 7 x 9, sign positive.",
    ],
    wrongFeedback:
      "Same signs give a positive product: the pattern (-7) x 1 = -7, (-7) x 0 = 0 climbs by 7 each step, forcing (-7) x (-9) = +63. Magnitudes 7 x 9 = 63.",
  },
  {
    n: 3, type: "mc",
    question: "Which product is negative?",
    choices: ["(-3) x (-2.5)", "4 x (-1/2)", "(-1) x 0", "(2/3) x (3/4)"], answer: "4 x (-1/2)",
    hints: [
      "Check each pair's signs - only one pair has different signs with neither factor zero.",
      "A: same signs -> positive. C: anything x 0 is 0, which is neither positive nor negative. D: both positive.",
      "The negative product is the different-signs pair whose factors are both non-zero.",
    ],
    wrongFeedback:
      "Only different signs (with neither factor zero) give a negative product. A is a same-signs positive, C is zero, D is positive - B, 4 x (-1/2), is the negative one.",
  },
  {
    n: 4, type: "short",
    question: "-0.6 x (-10) = ___",
    answer: "6",
    hints: [
      "Sign first: same or different?",
      "Move the decimal: 0.6 x 10 shifts 0.6 one place.",
      "Magnitudes 0.6 x 10 with a positive sign.",
    ],
    wrongFeedback:
      "Same signs, so the product is positive. For the size: 0.6 x 10 shifts the decimal one place to 6 - the product is 6, not 0.6 and not 60.",
  },
  {
    n: 5, type: "short",
    question: "A cold front drops the temperature by 2.5°C every hour, steadily, for 6 hours. What is the total temperature change?",
    answer: "-15°C", accept: ["-15", "-15 degrees"],
    visual: {
      kind: "numberLine",
      min: -16,
      max: 0,
      step: 2,
      start: 0,
      jumps: [
        { from: 0, to: -15, hops: 6 },
      ],
      points: [
        { value: -15, label: "?", tone: "attention" },
      ],
      caption:
        "Six equal hourly jumps of -2.5° from 0. Count the hops to the ? landing — every hour moves the same downward way.",
    },
    hints: [
      "A steady drop is a negative rate - write the multiplication with the rate signed.",
      "On the line: six equal jumps of -2.5.",
      "Magnitudes 2.5 x 6, sign negative because every hour moves the same (downward) way.",
    ],
    wrongFeedback:
      "A steady drop is a negative rate times time: -2.5 x 6. Magnitudes 2.5 x 6 = 15, and every hour moves downward, so the total change is -15°C - the sign is part of the answer.",
  },
  {
    n: 6, type: "short",
    question: "3/4 x (-8) = ___",
    answer: "-6",
    visual: {
      kind: "fraction",
      bars: [
        { label: "3/4", parts: 4, shaded: 3, tone: "a" },
      ],
      caption:
        "3/4 of 8: cut 8 into quarters — each quarter is 2 — and take 3 of them. The sign is settled separately: different signs.",
    },
    hints: [
      "Sign: different signs. Then: what is 3/4 of 8?",
      "Area/bar: cut 8 into quarters - each quarter is 2; take 3 of them.",
      "(3 x 8)/4 with the sign attached.",
    ],
    wrongFeedback:
      "Different signs, so negative. For the size: 3/4 of 8 is 6 (one quarter of 8 is 2, three quarters are 6). The product is -6.",
  },
  {
    n: 7, type: "short",
    question: "-1.2 x (-0.5) = ___",
    answer: "0.6",
    hints: [
      "Two negatives - sign? And -0.5 is \"half of\" - half of 1.2 is...?",
      "As fractions: 12/10 x 5/10.",
      "(12 x 5)/(10 x 10) = 60/100 - write it as a decimal.",
    ],
    wrongFeedback:
      "Same signs give a positive product. -0.5 means 'half of', and half of 1.2 is 0.6 - as fractions, (12 x 5)/(10 x 10) = 60/100 = 0.6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia says: \"-4 x (-2/3) = -8/3, because the answer keeps the negative sign from the first number.\" Find Nia's mistake and write the correct product.",
    answer: "8/3 = 2 2/3 (positive - same signs)", accept: ["The sign of a product comes from BOTH factors, not the first. Two negatives give a positive product (the pattern forces it: (-4) x 0 = 0, (-4) x (-1) = 4...). Correct: -4 x (-2/3) = 8/3 = 2 2/3."],
    visual: {
      kind: "numberLine",
      min: -6,
      max: 6,
      step: 2,
      points: [
        { value: -4, label: "(-4) × 1 = -4" },
        { value: 0, label: "(-4) × 0 = 0" },
        { value: 4, label: "?", tone: "attention" },
      ],
      caption:
        "The pattern Nia's rule must survive: as the second factor drops by 1, the product climbs by 4 — -4, 0, then ?. The sign of a product comes from BOTH factors.",
    },
    hints: [
      "Test Nia's rule on (-4) x (-1): her rule says -4, but the pattern (-4) x 1 = -4, (-4) x 0 = 0 rising by 4 forces (-4) x (-1) = +4 - where does her rule break?",
      "Multiply the magnitudes first: 4 x 2/3 = 8/3. Only the sign is in dispute.",
      "Same signs -> attach the positive sign to 8/3 and write it as a mixed number.",
    ],
    wrongFeedback:
      "That rule belongs to addition (-3 + (-4) = -7). For multiplication, run the pattern: (-3) x 1 = -3, (-3) x 0 = 0 - the products climb by 3, so (-3) x (-1) must be +3. The pattern forces two negatives to give a positive product.",
  },
  {
    n: 9, type: "short",
    question: "Five boards are each 3/4 m long. Laid end to end, what is their total length?",
    answer: "15/4 = 3 3/4 m", accept: ["3 3/4 m", "15/4 m"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "3/4 m", parts: 4, shaded: 3, tone: "a" },
        { label: "bar 2", parts: 4, shaded: 3, tone: "a" },
        { label: "bar 3", parts: 4, shaded: 3, tone: "a" },
        { label: "bar 4", parts: 4, shaded: 3, tone: "a" },
        { label: "bar 5", parts: 4, shaded: 3, tone: "a" },
      ],
      line: {
        max: 4,
        divisions: 4,
        points: [
          {
            at: { n: 15, d: 4 },
            label: "?",
            tone: "attention",
          },
        ],
      },
      caption:
        "Five boards of 3/4 m end to end: the jumps pass 1, 2 and 3 wholes and land at the ? mark, in quarters.",
    },
    hints: [
      "Repeated addition of the same length is which operation?",
      "On the number line extended to 4: five jumps of 3/4 pass 1, 2, 3 wholes, landing at 3 3/4.",
      "(5 x 3)/4 - then write it as a mixed number.",
    ],
    wrongFeedback:
      "Five boards end to end is repeated addition - multiplication: 5 x 3/4 = 15/4 = 3 3/4 m. Adding 5 + 3/4 answers a different question.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(-2/3) x (-9/4) = ___",
    answer: "3/2 = 1 1/2", accept: ["1 1/2", "3/2"],
    hints: [
      "Sign first: both factors negative - what does the pattern say?",
      "Area model for the magnitudes: a 2/3-by-9/4 rectangle - multiply numerators and denominators, then simplify by the common factor 6.",
      "(2 x 9)/(3 x 4) = 18/12 - simplify and attach the sign.",
    ],
    wrongFeedback:
      "Settle the sign before the size: two negative factors give a positive product. Then multiply and simplify: (2 x 9)/(3 x 4) = 18/12 = 3/2 = 1 1/2.",
  },
];

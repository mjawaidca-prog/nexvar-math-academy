// Lesson C10U06 L1 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L1_GOAL =
  "I can multiply a monomial by any polynomial - term by term - and check my product by substituting a number for the variable.";

export const C10U06L1_VOCAB = [
  { term: "Monomial", def: "a single term: a number, a variable, or a product of numbers and variables (e.g. 5, x, -3x^2, 2xy)." },
  { term: "Term", def: "one piece of a polynomial, separated by + or - signs (3x^2 - 2x + 7 has three terms)." },
  { term: "Distributive property", def: "a multiplier outside brackets multiplies EVERY term inside: a(b + c) = ab + ac." },
  { term: "Like terms", def: "terms with the same variables raised to the same powers; only like terms can be collected (2x^2 + 3x^2 = 5x^2, but x^2 and x never merge)." },
];

export const C10U06L1_TEACHING = {
  workedExample:
    "Expand 3x(2x + 5). Step 1: Picture the area model: a rectangle of height 3x, split into two regions of widths 2x and 5. Two regions, so the product must have two terms. Step 2: Distribute: 3x * 2x = 6x^2 (coefficients 3 * 2 = 6; x * x = x^2) and 3x * 5 = 15x. Step 3: Write in descending powers: 6x^2 + 15x. Step 4 (the habit starts now): verify by substituting x = 2. Original: 3(2)(2*2 + 5) = 6 * 9 = 54. Product: 6(4) + 15(2) = 24 + 30 = 54.",
  selfExplanation: {
    prompt: "Why does 3x(2x + 5) have TWO terms in its answer?",
    choices: [
      "Because the monomial must multiply every term inside the brackets - one region of the rectangle per term",
      "Because there is a + sign inside the brackets",
      "Because the monomial multiplies only the first term and the sign carries the rest",
    ],
    answer: "Because the monomial must multiply every term inside the brackets - one region of the rectangle per term",
  },
  paired: "Expand 4a(a - 3) -> 4a^2 - 12a (4a * a = 4a^2; 4a * (-3) = -12a)",
  faded:
    "\"-2x(4x + 1) = -8x^2 + ___\" -> -2x (-2x * 1 = -2x: the multiplier still applies to the plain 1, and it stays negative)",
};

export const C10U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Expand 5x(3x + 2).",
    answer: "15x^2 + 10x",
    hints: [
      "How many regions does the area model have, and what multiplies what?",
      "Distribute: 5x * 3x and 5x * 2.",
      "5x * 3x = 15x^2 (5 * 3 = 15, x * x = x^2) and 5x * 2 = 10x - write the two terms in descending powers.",
    ],
    wrongFeedback: "The multiplier outside the brackets is the height of the WHOLE rectangle. Every region gets it - count the terms inside, and your product must have that many terms before collecting.",
  },
  {
    n: 2, type: "short",
    question: "Expand -4m(2m - 7).",
    answer: "-8m^2 + 28m",
    hints: [
      "Watch the second term: a negative multiplier meets a subtracted 7. What sign results?",
      "-4m * 2m and -4m * (-7).",
      "-4m * 2m = -8m^2, and (-4m)(-7) = +28m - negative x negative. Put them together in descending powers.",
    ],
    wrongFeedback: "The -7 is a term with its own sign, and the multiplier -4m carries a sign too. Negative x negative = positive: (-4m)(-7) = +28m. Check signs term by term before you write anything down.",
  },
  {
    n: 3, type: "short",
    question: "A rectangle has width 6x and length (x + 4). Write its area as a polynomial in descending powers.",
    answer: "6x^2 + 24x",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["x + 4", "6x", "x + 4", "6x"],
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its length is x + 4 and its width is 6x. Its area is width times length — write the product as a polynomial in descending powers.",
    },
    hints: [
      "Area = width x length. Which factor is the monomial?",
      "6x * (x + 4): two regions, widths x and 4.",
      "6x * x = 6x^2 and 6x * 4 = 24x - write both terms.",
    ],
    wrongFeedback: "Area is one distribution: 6x * x = 6x^2 and 6x * 4 = 24x. If a term is missing, the monomial never reached it - the width multiplies EVERY part of the length.",
  },
  {
    n: 4, type: "mc",
    question: "2x(3x^2 - x + 4) equals:",
    choices: ["6x^3 - 2x^2 + 8x", "6x^3 - 2x^2 + 8", "5x^3 - 2x^2 + 8x", "6x^3 + 2x^2 + 8x"], answer: "6x^3 - 2x^2 + 8x",
    hints: [
      "Check the last region first: 2x * 4 must still contain an x. Which options fail that?",
      "B lost the x in the last term; C added the coefficients 2 + 3 instead of multiplying; D lost a negative.",
      "Distribute term by term: 2x * 3x^2 = 6x^3, 2x * (-x) = -2x^2, 2x * 4 = 8x - match the option with all three.",
    ],
    wrongFeedback: "Test each option term by term: 2x * 3x^2 = 6x^3, 2x * (-x) = -2x^2, 2x * 4 = 8x. B drops the x from the last term, C adds coefficients, D loses the middle term's sign.",
  },
  {
    n: 5, type: "short",
    question: "Expand 7y(y^2 + 3y - 1).",
    answer: "7y^3 + 21y^2 - 7y",
    hints: [
      "Three terms inside - how many terms in the product?",
      "Multiply each by 7y, watching exponents: y * y^2, y * 3y, y * (-1).",
      "7y * y^2 = 7y^3, 7y * 3y = 21y^2, 7y * (-1) = -7y - assemble in descending powers.",
    ],
    wrongFeedback: "Three terms inside means three products: 7y * y^2 = 7y^3, 7y * 3y = 21y^2, 7y * (-1) = -7y. Count the terms before and after - both counts are three.",
  },
  {
    n: 6, type: "short",
    question: "Expand 3xy(2x + 5y).",
    answer: "6x^2y + 15xy^2",
    hints: [
      "The multiplier has two variables. Each one multiplies into each term. Which term ends with y^2?",
      "3xy * 2x and 3xy * 5y - handle x-parts and y-parts separately.",
      "3xy * 2x = 6x^2y (x * x = x^2, y rides along) and 3xy * 5y = 15xy^2. Write both terms.",
    ],
    wrongFeedback: "x^2y and xy^2 are different variable parts - different regions, different terms. Like terms must match in EVERY variable's power.",
  },
  {
    n: 7, type: "short",
    question: "A rectangle has width 5x and length (3x - 2). Write its area as a polynomial in descending powers.",
    answer: "15x^2 - 10x",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["3x - 2", "5x", "3x - 2", "5x"],
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its length is 3x - 2 and its width is 5x. Its area is width times length — write the product as a polynomial in descending powers.",
    },
    hints: [
      "Area = 5x(3x - 2). What sign does the second region carry?",
      "Distribute: 5x * 3x and 5x * (-2).",
      "5x * 3x = 15x^2 and 5x * (-2) = -10x - write the pair.",
    ],
    wrongFeedback: "Area = 5x(3x - 2): 5x * 3x = 15x^2 and 5x * (-2) = -10x. The subtracted term keeps its sign through the distribution - the second region is negative.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam expanded -3x(x - 4) and wrote -3x^2 - 12x. Find Sam's error, state the correct expansion, and explain the rule Sam broke.",
    answer: "Correct expansion: -3x^2 + 12x. Sam's error is the sign of the second term: (-3x)(-4) = +12x, not -12x. Rule broken: a negative times a negative gives a positive - the multiplier's sign applies to EVERY term, including subtracted ones.",
    accept: ["-3x^2 + 12x"],
    hints: [
      "Test Sam's answer at x = 1: the original gives -3(1)(1 - 4) = +9. What does Sam's give?",
      "Sam's -3 - 12 = -15, not 9, so Sam is wrong - and only the second term can be at fault, since the first terms match. Recompute (-3x)(-4) on its own.",
      "(-3x)(-4): 3 * 4 = 12, x stays to the first power, and the two negatives make a positive - so the second term is +12x. Now write the full corrected product.",
    ],
    wrongFeedback: "The -4 is a term with its own sign, and the multiplier -3x carries a sign too. Negative x negative = positive: (-3x)(-4) = +12x. Check signs term by term before you write anything down.",
  },
  {
    n: 9, type: "short",
    question: "Expand -x(4x^2 - 3x + 6).",
    answer: "-4x^3 + 3x^2 - 6x",
    hints: [
      "The multiplier is -x - an invisible -1 coefficient. What happens to every sign inside?",
      "Multiply term by term: (-x)(4x^2), (-x)(-3x), (-x)(6).",
      "The products are -4x^3, +3x^2, -6x - every sign flips. Assemble in descending powers.",
    ],
    wrongFeedback: "The multiplier is -x, and it reaches all three terms: -x * 4x^2 = -4x^3, -x * (-3x) = +3x^2, -x * 6 = -6x. The middle term flips positive because two negatives meet.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Expand -5n(2n^2 - 3n), then verify your expansion by substituting n = 2 into BOTH the original expression and your answer.",
    answer: "-10n^3 + 15n^2. Verification at n = 2: original: -5(2)(2*4 - 3*2) = -10(8 - 6) = -10 * 2 = -20. Expansion: -10(8) + 15(4) = -80 + 60 = -20.",
    accept: ["-10n^3 + 15n^2"],
    hints: [
      "Before substituting, predict the sign of the answer at n = 2: inside the brackets, 2n^2 - 3n = 8 - 6 is positive, and the multiplier -5n is negative.",
      "Expand first: (-5n)(2n^2) and (-5n)(-3n) - the second product is positive. Then evaluate both forms at n = 2.",
      "Expansion terms: -10n^3 and +15n^2. At n = 2: original -10 x (8 - 6) = -20; expansion -80 + 60 - complete the sum and compare.",
    ],
    wrongFeedback: "Distribute to EVERY term, signs included: -5n x 2n^2 = -10n^3 and -5n x (-3n) = +15n^2, giving -10n^3 + 15n^2. Then check at n = 2: both forms give -20.",
  },
];

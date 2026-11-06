// Lesson C10U06 L3 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L3_GOAL =
  "I can multiply a binomial by a trinomial (or a trinomial by a binomial) by distributing every term, keep the six partial products organized, and verify the result by substitution.";

export const C10U06L3_VOCAB = [
  { term: "Trinomial", def: "a polynomial with exactly three terms (e.g. x^2 + 3x + 1)." },
  { term: "Partial product", def: "(review from L2) one term-by-term product; a binomial x a trinomial gives 2 x 3 = 6 partial products." },
  { term: "Degree", def: "the highest power of the variable in a polynomial; a degree-1 factor times a degree-2 factor gives degree 3." },
  { term: "Collect like terms", def: "(review) combine partials with identical variable parts before writing the final descending-powers answer." },
];

export const C10U06L3_TEACHING = {
  workedExample:
    "Expand (x + 2)(x^2 + 3x + 1). Step 1: The area model is now a 2x3 grid: rows x and 2; columns x^2, 3x, 1. Six regions. Step 2: Distribute x first: x*x^2 = x^3, x*3x = 3x^2, x*1 = x. Step 3: Distribute 2 second: 2*x^2 = 2x^2, 2*3x = 6x, 2*1 = 2. Step 4: Collect by power: x^3; 3x^2 + 2x^2 = 5x^2; x + 6x = 7x; 2. Answer: x^3 + 5x^2 + 7x + 2. The routine that survives: one distributor at a time, one full row of the grid at a time.",
  selfExplanation: {
    prompt: "Why does the product have degree 3 even though no factor does?",
    choices: [
      "The leading partial is x * x^2 = x^3 - powers add when variables multiply",
      "Degrees always increase by 1 in any multiplication",
      "Because the first term of each factor is the only one that can make x^3",
    ],
    answer: "The leading partial is x * x^2 = x^3 - powers add when variables multiply",
  },
  paired: "Expand (x + 1)(x^2 + 2x + 4) -> x^3 + 3x^2 + 6x + 4 (x-row: x^3, 2x^2, 4x; 1-row: x^2, 2x, 4; collect: 3x^2, 6x)",
  faded:
    "\"(x - 3)(x^2 + x + 2): partials x^3, x^2, 2x, -3x^2, -3x, -6; collected: x^3 ___ - x - 6\" -> - 2x^2 (x^2 - 3x^2 = -2x^2)",
};

export const C10U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Expand (x + 4)(x^2 + x + 3).",
    answer: "x^3 + 5x^2 + 7x + 12",
    hints: [
      "Grid size first: how many partial products, and which powers will have two partials each?",
      "x-row: x^3, x^2, 3x. 4-row: 4x^2, 4x, 12.",
      "Collect: x^2-terms 1 + 4 = 5x^2; x-terms 3 + 4 = 7x. Write all four terms in descending powers.",
    ],
    wrongFeedback: "Six partial products - lay them out: x^3 + x^2 + 3x + 4x^2 + 4x + 12. Collect the x^2 terms (1 + 4 = 5) and the x terms (3 + 4 = 7): x^3 + 5x^2 + 7x + 12.",
  },
  {
    n: 2, type: "short",
    question: "Expand (2x + 1)(x^2 - 3x + 2).",
    answer: "2x^3 - 5x^2 + x + 2",
    hints: [
      "The 2x-row will produce a -6x^2 partial. Predict the sign of every partial before computing.",
      "2x-row: 2x^3, -6x^2, 4x. 1-row: x^2, -3x, 2.",
      "Collect: -6x^2 + x^2 = -5x^2; 4x - 3x = +x. Assemble the four terms.",
    ],
    wrongFeedback: "(2x + 1)(x^2 - 3x + 2): partials 2x^3 - 6x^2 + 4x + x^2 - 3x + 2. Collect carefully: -6x^2 + x^2 = -5x^2 and 4x - 3x = +x: 2x^3 - 5x^2 + x + 2.",
  },
  {
    n: 3, type: "short",
    question: "Expand (x - 2)(x^2 + 5x - 3).",
    answer: "x^3 + 3x^2 - 13x + 6",
    hints: [
      "Rebuild the six partials from scratch, one distributor at a time.",
      "x-row: x^3, 5x^2, -3x. (-2)-row: -2x^2, -10x, +6 - note the last one: (-2)(-3).",
      "Collect: 5x^2 - 2x^2 = 3x^2; -3x - 10x = -13x. Write the product.",
    ],
    wrongFeedback: "(x - 2)(x^2 + 5x - 3): the -2 multiplies all three terms too: x^3 + 5x^2 - 3x - 2x^2 - 10x + 6. Collect: 3x^2 and -13x: x^3 + 3x^2 - 13x + 6.",
  },
  {
    n: 4, type: "mc",
    question: "(x + 3)(2x^2 + x + 1) equals:",
    choices: ["2x^3 + 7x^2 + 4x + 3", "2x^3 + 6x^2 + 3x + 3", "2x^3 + 7x^2 + 4x + 1", "2x^3 + 3x^2 + 2x + 3"], answer: "2x^3 + 7x^2 + 4x + 3",
    hints: [
      "Test the constant: it can only come from 3 * 1. Strike the option that fails it.",
      "C has constant 1 - out. Now the x^2 coefficient: partials are x*x = x^2 and 3*2x^2 = 6x^2, total 7. B has 6, D has 3 - out.",
      "Full record for the survivor: 2x^3, x^2, x, 6x^2, 3x, 3 -> 2x^3 + 7x^2 + 4x + 3. Confirm every term.",
    ],
    wrongFeedback: "The key's partials: 2x^3 + x^2 + x + 6x^2 + 3x + 3 = 2x^3 + 7x^2 + 4x + 3. Check the x^2 collection (1 + 6 = 7) and the constant (3 * 1 = 3) - the distractors each break exactly one of them.",
  },
  {
    n: 5, type: "short",
    question: "Expand (x^2 + 2x + 1)(x + 3).",
    answer: "x^3 + 5x^2 + 7x + 3",
    hints: [
      "Trinomial first this time: three distributors, two targets each. Count the partials.",
      "x^2*x = x^3, x^2*3 = 3x^2; 2x*x = 2x^2, 2x*3 = 6x; 1*x = x, 1*3 = 3.",
      "Collect: 3x^2 + 2x^2 = 5x^2; 6x + x = 7x. Write the four terms.",
    ],
    wrongFeedback: "(x^2 + 2x + 1)(x + 3): multiply in the other order if it helps - x^3 + 2x^2 + x + 3x^2 + 6x + 3. Collect: 5x^2 and 7x: x^3 + 5x^2 + 7x + 3.",
  },
  {
    n: 6, type: "short",
    question: "Expand (3x + 2)(x^2 - x + 4).",
    answer: "3x^3 - x^2 + 10x + 8",
    hints: [
      "Rebuild both rows independently, one distributor at a time.",
      "3x-row: 3x^3, -3x^2, 12x. 2-row: 2x^2, -2x, 8.",
      "Collect: -3x^2 + 2x^2 = -x^2; 12x - 2x = 10x. Assemble.",
    ],
    wrongFeedback: "(3x + 2)(x^2 - x + 4): partials 3x^3 - 3x^2 + 12x + 2x^2 - 2x + 8. Collect: -3x^2 + 2x^2 = -x^2 and 12x - 2x = 10x: 3x^3 - x^2 + 10x + 8.",
  },
  {
    n: 7, type: "short",
    question: "A rectangle has length (2x + 3) and width (x^2 - x + 1). Write its area as a polynomial in descending powers.",
    answer: "2x^3 + x^2 - x + 3",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 7,
          h: 4,
          sideLabels: ["2x + 3", "x² - x + 1", "2x + 3", "x² - x + 1"],
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its length is 2x + 3 and its width is x² - x + 1. Its area is length times width — write the product as a polynomial in descending powers. The drawing is not to scale; the labels carry the measures.",
    },
    hints: [
      "Area = (2x + 3)(x^2 - x + 1): a 2x3 grid. Which partials will be negative?",
      "2x-row: 2x^3, -2x^2, 2x. 3-row: 3x^2, -3x, 3.",
      "Collect: -2x^2 + 3x^2 = +x^2; 2x - 3x = -x. Write the area.",
    ],
    wrongFeedback: "Area = (2x + 3)(x^2 - x + 1): partials 2x^3 - 2x^2 + 2x + 3x^2 - 3x + 3. Collect: +x^2, -x, +3: 2x^3 + x^2 - x + 3. Six regions - count them before collecting.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jenna expanded (x + 2)(x^2 + 4x + 3) and wrote x^3 + 4x^2 + 11x + 6. Find the missing piece in her work, name the partial product she dropped, and give the correct expansion.",
    answer: "Correct expansion: x^3 + 6x^2 + 11x + 6. Jenna dropped the partial 2*x^2 = 2x^2: her 11x and 6 are right (she distributed the 2 into 4x and 3), but the 2 never multiplied the trinomial's first term, so her x^2 coefficient is short by 2.",
    accept: ["x^3 + 6x^2 + 11x + 6"],
    hints: [
      "Verify Jenna at x = 1: factors give (3)(8) = 24; her answer gives 1 + 4 + 11 + 6 = 22. A gap of exactly 2 at x = 1 - which partial has value 2 there?",
      "List all six partials and cross out the ones visible in her answer: x^3 ok, 4x^2 ok, 3x ok, 8x ok (inside 11x), 6 ok - one is missing.",
      "The missing partial is the 2-row's first entry: 2 * x^2 = 2x^2. Add it to her x^2 coefficient (4 + 2) and write the corrected product.",
    ],
    wrongFeedback: "Write the grid row by row and count: 6 cells. If your record has 5 partials, one cell is empty - find it before collecting anything.",
  },
  {
    n: 9, type: "short",
    question: "Expand (x + 6)(x^2 - 6x + 2).",
    answer: "x^3 - 34x + 12",
    hints: [
      "Warning flag: the x^2 partials are x*(-6x) and 6*x^2. What happens when they collect?",
      "Partials: x^3, -6x^2, 2x, 6x^2, -36x, 12.",
      "The x^2 terms cancel completely (-6x^2 + 6x^2 = 0) - a term can vanish. The x-terms: 2x - 36x = -34x. Write what survives.",
    ],
    wrongFeedback: "Partials can cancel - -6x^2 + 6x^2 = 0 is a legitimate outcome. A missing power in a product is not automatically an error; an extra or missing partial is.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Expand (2x - 3)(x^2 + 2x - 1), then verify by substituting x = 1 into both forms.",
    answer: "2x^3 + x^2 - 8x + 3. Verification at x = 1: factors: (2 - 3)(1 + 2 - 1) = (-1)(2) = -2. Expansion: 2 + 1 - 8 + 3 = -2.",
    accept: ["2x^3 + x^2 - 8x + 3"],
    hints: [
      "Sign audit first: the (-3)-row meets +2x and -1. Predict both signs.",
      "2x-row: 2x^3, 4x^2, -2x. (-3)-row: -3x^2, -6x, +3. Then evaluate both forms at x = 1.",
      "Collect: 4x^2 - 3x^2 = x^2; -2x - 6x = -8x. At x = 1 the factors give (-1)(2) = -2 and the expansion gives 2 + 1 - 8 + 3 - finish and compare.",
    ],
    wrongFeedback: "Six partial products - count the grid cells before collecting: 2x^3 + 4x^2 - 2x - 3x^2 - 6x + 3 = 2x^3 + x^2 - 8x + 3. Verify at x = 1: both forms give -2.",
  },
];

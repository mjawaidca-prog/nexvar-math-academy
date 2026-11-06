// Lesson G9U03 L4 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L4_GOAL =
  "I can expand a product of two polynomials - binomial x binomial, binomial x trinomial, and squared binomials - by multiplying every term of one by every term of the other, using an area grid to keep the bookkeeping complete.";

export const G9U03L4_VOCAB = [
  { term: "Binomial", def: "a polynomial with exactly two terms, e.g. x + 3 (review from L1)." },
  { term: "Trinomial", def: "a polynomial with exactly three terms, e.g. x^2 - 3x + 1 (review from L1)." },
  { term: "Area grid", def: "a rectangle split into rows and columns by the terms of the two factors; every cell is one product, so no product can be missed." },
  { term: "Identity", def: "an expansion pattern that is always true, e.g. (a + b)^2 = a^2 + 2ab + b^2. Identities are shortcuts, not new rules." },
];

export const G9U03L4_TEACHING = {
  workedExample:
    "Expand (x + 3)(x + 2). Picture the area grid in words: a rectangle with width split into sections x and 3, and length split into sections x and 2. Four cells: x · x = x^2 (the big square tile); x · 2 = 2x; 3 · x = 3x; 3 · 2 = 6 (the unit tiles). Add the cells: x^2 + 2x + 3x + 6. The two x-terms are like terms, so combine: x^2 + 5x + 6. Say it plainly: a 2-term x 2-term product always makes four products before combining. If your working shows two, you have lost two cells.",
  selfExplanation: {
    prompt: "Why does (x + 3)(x + 2) produce an x-term of 5x and not 6x or 2x?",
    choices: [
      "Two cells give x-terms, 2x and 3x, and like terms combine: 2x + 3x = 5x",
      "Because 3 + 2 = 5 is placed in front of an x by the FOIL rule",
      "Because the middle term is 3 × 2 = 6x, from multiplying the constants",
    ],
    answer: "Two cells give x-terms, 2x and 3x, and like terms combine: 2x + 3x = 5x",
  },
  paired: "Expand (x + 4)(x - 1). -> x^2 + 3x - 4 (cells: x^2, -x, 4x, -4; combine -x + 4x = 3x)",
  faded:
    "\"(x - 5)(x + 2) = x^2 - 3x - ___. What is the constant, and what is its sign?\" -> 10, negative (the constant cell is -5 · 2 = -10)",
};

export const G9U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Expand (x + 2)(x + 6).",
    answer: "x^2 + 8x + 12",
    hints: [
      "Four cells. List them before combining anything.",
      "Cells: x·x; x·6; 2·x; 2·6.",
      "Cells: x^2; 6x; 2x; 12. The two x-cells combine to 8x. Assemble in descending order.",
    ],
    wrongFeedback:
      "Four cells: x^2, 6x, 2x, 12. The x-cells combine to 8x: x^2 + 8x + 12.",
  },
  {
    n: 2, type: "short",
    question: "Expand (x - 3)(x + 4).",
    answer: "x^2 + x - 12",
    hints: [
      "Four cells - the -3 row makes two of them negative. Which two?",
      "Cells: x·x; x·4; -3·x; -3·4.",
      "Cells: x^2; 4x; -3x; -12. The x-cells combine to a single x (4x - 3x). Assemble.",
    ],
    wrongFeedback:
      "Cells: x^2, 4x, -3x, -12. The x-cells combine to +x (4x - 3x), not 7x: x^2 + x - 12. Track the -3's sign through both of its cells.",
  },
  {
    n: 3, type: "mc",
    question: "(x - 5)(x - 2) equals:",
    choices: ["x^2 - 7x + 10", "x^2 + 7x + 10", "x^2 - 7x - 10", "x^2 - 3x + 10"], answer: "x^2 - 7x + 10",
    hints: [
      "Settle the constant first: it comes from (-5)(-2) - what sign, what value? Then the x-term from -5x and -2x.",
      "Constant: +10 (negative x negative). That kills x^2 - 7x - 10. The x-cells are both negative, which kills the two options with a positive or -3 x-term.",
      "x-cells: -5x + (-2x) = -7x. Find the option with x^2, -7x, +10.",
    ],
    wrongFeedback:
      "Cells: x^2, -2x, -5x, +10. Both middle cells are negative and combine to -7x; the constant (-5)(-2) is positive: x^2 - 7x + 10.",
  },
  {
    n: 4, type: "short",
    question: "Expand (2x + 1)(x + 3).",
    answer: "2x^2 + 7x + 3",
    hints: [
      "Four cells - now the first row starts with 2x, so two cells carry a coefficient of 2.",
      "Cells: 2x·x; 2x·3; 1·x; 1·3.",
      "Cells: 2x^2; 6x; x; 3. The x-cells combine to 7x. Assemble in descending order.",
    ],
    wrongFeedback:
      "Cells: 2x^2, 6x, x, 3. The x-cells combine to 7x: 2x^2 + 7x + 3. The first bracket's 2x multiplies both terms of the second bracket.",
  },
  {
    n: 5, type: "short",
    question: "Expand (3x - 2)(x - 4).",
    answer: "3x^2 - 14x + 8",
    hints: [
      "Four cells, three of them with sign decisions. Go cell by cell, sign first, then size.",
      "Cells: 3x·x; 3x·(-4); -2·x; -2·(-4). The last cell is negative x negative.",
      "Cells: 3x^2; -12x; -2x; +8. The x-cells combine to -14x. Assemble.",
    ],
    wrongFeedback:
      "Cells: 3x^2, -12x, -2x, +8. Middle cells combine to -14x; constant (-2)(-4) = +8: 3x^2 - 14x + 8.",
  },
  {
    n: 6, type: "short",
    question: "Expand (x + 5)^2.",
    answer: "x^2 + 10x + 25",
    hints: [
      "A square is the factor times itself: write (x + 5)(x + 5) and find four cells.",
      "The middle cells are twins: 5x and 5x. Together they make the 2ab of the identity.",
      "Cells: x^2; 5x; 5x; 25. Combine the twins and assemble.",
    ],
    wrongFeedback:
      "A square is a product of two identical brackets: (x + 5)(x + 5) has four cells - x^2, 5x, 5x, 25 - and the middle cells combine to 10x: x^2 + 10x + 25. Never square term by term.",
  },
  {
    n: 7, type: "short",
    question: "Expand (x + 1)(x^2 - 2x + 3).",
    answer: "x^3 - x^2 + x + 3",
    hints: [
      "A 2 x 3 grid: six cells. Work the x-row first, then the 1-row.",
      "x-row: x·x^2, x·(-2x), x·3. 1-row: 1·x^2, 1·(-2x), 1·3.",
      "Cells: x^3; -2x^2; 3x; x^2; -2x; 3. Combine: x^2 group -2 + 1 = -1; x group 3 - 2 = 1. Assemble in descending order.",
    ],
    wrongFeedback:
      "Six cells: x^3, -2x^2, 3x from the x row and x^2, -2x, 3 from the 1 row. Combine by degree: x^3 - x^2 + x + 3.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sofia says (x + 3)^2 = x^2 + 9. Use expansion to find her mistake and give the correct expansion.",
    answer: "x^2 + 6x + 9",
    accept: ["x^2 + 6x + 9"],
    hints: [
      "Rewrite the square as a product of two identical brackets. How many cells does its grid have?",
      "The cells are x·x, x·3, 3·x, 3·3. Sofia kept only the two corner cells.",
      "The missing cells are 3x and 3x, combining to 6x. State the error (term-by-term squaring) and assemble all three pieces.",
    ],
    wrongFeedback:
      "A square applies to the whole bracket, not to each term. (x + 3)^2 = (x + 3)(x + 3), and its grid has a middle: 3x + 3x = 6x. The full expansion is x^2 + 6x + 9.",
  },
  {
    n: 9, type: "short",
    question: "A photo print is a square with side x cm. A frame mat extends the print's length by 3 cm and its width by 7 cm, making a rectangle. Write the framed area as a polynomial in x.",
    answer: "x^2 + 10x + 21", accept: ["x^2 + 10x + 21 (cm^2)", "x^2 + 10x + 21 cm^2"],
    hints: [
      "The framed dimensions are (x + 3) by (x + 7) - area is their product, a binomial x binomial expansion.",
      "Four cells: x·x; x·7; 3·x; 3·7.",
      "Cells: x^2; 7x; 3x; 21. The x-cells combine to 10x. Assemble, in cm^2.",
    ],
    wrongFeedback:
      "Framed dimensions are (x + 3) by (x + 7). Cells: x^2, 7x, 3x, 21 - the x-cells combine to 10x: x^2 + 10x + 21 cm^2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Expand (2x - 1)(x^2 + x - 2).",
    answer: "2x^3 + x^2 - 5x + 2",
    hints: [
      "Six cells: a 2x-row and a -1-row, each crossing x^2, x, -2. Write all six before combining.",
      "2x-row: 2x·x^2 = 2x^3; 2x·x = 2x^2; 2x·(-2) = -4x. -1-row: -x^2; -x; +2.",
      "Combine by degree: x^2 group 2x^2 - x^2 = x^2; x group -4x - x = -5x; constant +2. Assemble in descending order.",
    ],
    wrongFeedback:
      "Six cells, combined by degree: 2x^3; x^2 group 2x^2 - x^2 = x^2; x group -4x - x = -5x; constant +2. If a degree is missing or doubled, a cell was lost - rebuild the 2 x 3 grid.",
  },
];

// Lesson G9U03 L1 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L1_GOAL =
  "I can take any single-variable polynomial apart: name its terms and coefficients, state its degree, classify it by its terms and its degree, and rewrite it in descending order.";

export const G9U03L1_VOCAB = [
  { term: "Term (monomial)", def: "the product of a coefficient and a power of the variable, e.g. 4x^2, -3x, 7. A polynomial is a sum of terms." },
  { term: "Coefficient", def: "the number multiplying the variable part of a term. The sign in front belongs to the term: in -3x, the coefficient is -3." },
  { term: "Degree", def: "of a term: the exponent on its variable (a constant term has degree 0). Of a polynomial: the greatest degree of any one term - never a sum of exponents." },
  { term: "Like terms", def: "terms with the same variable raised to the same degree, e.g. 4x^2 and 2x^2. Only like terms can be combined (L2)." },
];

export const G9U03L1_TEACHING = {
  workedExample:
    "Take apart 4x^2 - 3x + 7. Step 1: Split it into terms. The + and - signs are the cuts, and each sign travels with the term after it: the terms are 4x^2, -3x, and 7. Step 2: Read each coefficient: 4x^2 has coefficient 4; -3x has coefficient -3 (not 3 - the sign is part of the term); the constant term 7 has coefficient 7 and degree 0. Step 3: Read each degree: 4x^2 has degree 2; -3x has degree 1 (x means x^1); 7 has degree 0. Step 4: The degree of the polynomial is the greatest single degree: 2. It is a quadratic. Say it plainly: degree is a \"biggest wins\" rule. You never add the exponents of different terms - they live on different terms.",
  selfExplanation: {
    prompt: "In 4x^2 - 3x + 7, why is the coefficient of the x-term -3 and not 3?",
    choices: [
      "The subtraction sign belongs to the term: the term is -3x, so its coefficient is -3",
      "Coefficients are always written as positive numbers",
      "Because the sign belongs to the operation before the term, not to the term itself",
    ],
    answer: "The subtraction sign belongs to the term: the term is -3x, so its coefficient is -3",
  },
  paired: "Take apart 2x^3 + 5x - 9: list the terms, coefficients, and the degree of the polynomial. -> Terms 2x^3, 5x, -9; coefficients 2, 5, -9; degree 3",
  faded:
    "\"In 6x^2 - x + 4, the coefficient of x is ___ and the degree of the polynomial is ___.\" -> -1; 2 (a bare x has coefficient 1, and here the term is -x, so -1)",
};

export const G9U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In 7x^2 - 4x + 1, state the coefficient of x^2, the coefficient of x, and the constant term.",
    answer: "7; -4; 1",
    hints: [
      "Cut the polynomial into its three terms first - where are the cuts, and which signs travel?",
      "The terms are 7x^2, -4x, 1. The coefficient is the number part of each term, sign included.",
      "x^2 term: number part 7. x term: the term is -4x, so its number part is -4. Constant term: 1.",
    ],
    wrongFeedback:
      "Cut at the signs and keep each sign with its term: 7x^2, -4x, 1. So the coefficients are 7 and -4 (not 4 - the minus belongs to the term), and the constant term is 1.",
  },
  {
    n: 2, type: "short",
    question: "What is the degree of 5x^4 - 2x^2 + 9?",
    answer: "4",
    hints: [
      "Degree is a \"biggest wins\" rule over the terms - list each term's degree.",
      "Degrees present: 4 (from 5x^4), 2, and 0.",
      "The greatest of 4, 2, 0 is the polynomial's degree.",
    ],
    wrongFeedback:
      "Degree is the greatest single term degree - never a sum. The terms have degrees 4, 2, 0, so the degree is 4.",
  },
  {
    n: 3, type: "mc",
    question: "Which polynomial is a binomial with degree 3?",
    choices: ["3x^2 + 2x", "x^3 - 6", "4x^3 + x^2 + 1", "5x + 3"], answer: "x^3 - 6",
    hints: [
      "Two conditions to check on each option: exactly two terms, AND greatest degree 3.",
      "3x^2 + 2x has two terms but degree 2; 4x^3 + x^2 + 1 has degree 3 but three terms; 5x + 3 has two terms but degree 1.",
      "Only one option passes both tests - the one whose terms are x^3 and -6.",
    ],
    wrongFeedback:
      "Check both conditions: two terms AND degree 3. 3x^2 + 2x fails on degree; 4x^3 + x^2 + 1 fails on term count; 5x + 3 fails on degree. Only x^3 - 6 passes both.",
  },
  {
    n: 4, type: "short",
    question: "Rewrite 6 - x^2 + 3x in descending order of degree.",
    answer: "-x^2 + 3x + 6",
    hints: [
      "Rank the three terms by degree: which is degree 2, which degree 1, which degree 0?",
      "The degree-2 term is -x^2 - keep its sign attached when you move it to the front.",
      "Order: the -x^2 term, then the 3x term, then the constant 6. Write them in that order.",
    ],
    wrongFeedback:
      "Descending order means highest degree first: the x^2 term leads. Write -x^2 + 3x + 6 - the terms themselves do not change, only their order.",
  },
  {
    n: 5, type: "short",
    question: "In x^3 + x - 11, what is the coefficient of x?",
    answer: "1",
    hints: [
      "The x-term is written with no number in front - what number is hiding there?",
      "x means 1 · x^1: an unwritten coefficient is 1, and an unwritten exponent is 1.",
      "The term is +x, so the hidden number is positive 1.",
    ],
    wrongFeedback:
      "A bare x means x^1 with an unwritten coefficient of 1. In x^3 + x - 11 the x-term's coefficient is 1, not 0 and not 11.",
  },
  {
    n: 6, type: "mc",
    question: "The degree of the polynomial 9 (a constant) is:",
    choices: ["1", "0", "9", "undefined"], answer: "0",
    hints: [
      "A constant can be written as 9x^0 - what exponent does that give it?",
      "Degree counts the exponent on the variable, not the size of the number.",
      "9 = 9 · x^0, and x^0 = 1, so the exponent in play is 0.",
    ],
    wrongFeedback:
      "A constant is a term of degree 0 - think of 9 as 9x^0. The degree of the polynomial 9 is 0, not 1.",
  },
  {
    n: 7, type: "short",
    question: "A tile pattern uses a number of tiles given by 2n^2 + 3n + 1, where n is the row number. How many terms does the polynomial have, and what is its degree?",
    answer: "3 terms (a trinomial); degree 2", accept: ["3 terms; degree 2", "3; 2"],
    hints: [
      "Count the terms by cutting at the + signs; then find the greatest exponent on n.",
      "Terms: 2n^2, 3n, 1. Exponents on n: 2, 1, 0.",
      "Three terms; the greatest exponent is 2.",
    ],
    wrongFeedback:
      "Count the terms joined by + and -: 2n^2, 3n, 1 - three terms, a trinomial. The greatest degree is 2 (from 2n^2).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says the degree of 3x^2 + 5x^3 + 2 is 5, \"because 2 + 3 = 5.\" Find Jae's mistake and give the correct degree.",
    answer: "Degree 3",
    accept: ["Degree 3 - exponents are never added across terms", "Degree is 3 - do not add exponents"],
    hints: [
      "List the degree of each term separately before deciding anything.",
      "The terms are 3x^2 (degree 2), 5x^3 (degree 3), 2 (degree 0). Adding 2 + 3 mixes two different terms.",
      "\"Biggest wins\": compare 2, 3, 0 and take the greatest - that number is the degree.",
    ],
    wrongFeedback:
      "Exponents are never added across different terms. The degree of a polynomial is the degree of its single highest term - here 3, from 5x^3.",
  },
  {
    n: 9, type: "short",
    question: "From the list 6x, -2x^2, x^2, 6x^3, 12, write every term that is a like term with 6x^2.",
    answer: "-2x^2 and x^2", accept: ["-2x^2, x^2", "x^2 and -2x^2"],
    hints: [
      "Like terms must match 6x^2 in variable AND degree - check each candidate on both.",
      "6x fails on degree (1, not 2); 6x^3 fails on degree (3); 12 has no variable.",
      "The two survivors both have variable part exactly x^2 - list them.",
    ],
    wrongFeedback:
      "Like terms share the variable AND the degree: the term must be an x^2 term. From the list, -2x^2 and x^2 qualify; 6x and 6x^3 have the wrong degree, and 12 has no variable part.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For -x^2 + 8x - 3: (a) state each term together with its coefficient; (b) state the degree of the polynomial and classify it by number of terms.",
    answer: "(a) -1, 8, -3 (b) Degree 2; trinomial",
    accept: ["(a) -1, 8, -3 (b) degree 2, trinomial"],
    hints: [
      "Cut into terms, keeping each sign with its term - then handle the first term's hidden number.",
      "The first term is -x^2: unwritten coefficient 1, with the negative sign, so -1. Terms: -x^2, 8x, -3.",
      "Degrees are 2, 1, 0; greatest is 2; three terms makes it a trinomial. Assemble (a) and (b) from those pieces.",
    ],
    wrongFeedback:
      "Cut into terms with their signs attached: -x^2 has coefficient -1 (the unwritten 1, with the sign), 8x has 8, -3 has -3. Degrees are 2, 1, 0 - biggest wins, so degree 2, and three terms make a trinomial.",
  },
];

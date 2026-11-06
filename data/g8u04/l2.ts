// Lesson G8U04 L2 - transcribed from curriculum/content/G8U04-powers-monomials.md
import type { PracticeItem } from "../u04";

export const G8U04L2_GOAL =
  "I can classify a polynomial by its number of terms and by its degree, name terms by degree, justify whether an expression is a polynomial, and rewrite a polynomial in conventional descending (or ascending) order of degree.";

export const G8U04L2_VOCAB = [
  { term: "Polynomial", def: "a sum of monomials whose coefficients are real numbers and whose variable exponents are all whole numbers (0, 1, 2, 3, ...). A constant term counts as degree zero (it is the variable raised to the power 0)." },
  { term: "Degree of a term", def: "the exponent value in the term: x² has degree 2, x has degree 1, a constant has degree 0." },
  { term: "Degree of a polynomial", def: "the greatest degree of any of its terms. Polynomials are named by degree: 1 linear, 2 quadratic, 3 cubic." },
  { term: "Like terms", def: "terms with the same variable and the same degree, like 2x³ and -7x³. (They become the working tool of L3.)" },
];

export const G8U04L2_TEACHING = {
  workedExample:
    "Take the polynomial 5x³ - 2x + 7. Step 1: Sort it into terms - the chunks separated by + and - signs: 5x³, -2x, +7. Three terms - so it is a trinomial. Step 2: Read each term's degree: 5x³ has degree 3; -2x has degree 1 (x is x¹); 7 is a constant, degree 0. Step 3: The degree of the polynomial is the GREATEST term degree: 3. A degree-3 polynomial is named cubic. Say it plainly: number of terms answers \"how many chunks?\"; degree answers \"what is the highest exponent anywhere?\" - two different questions, two different labels, and every polynomial carries both.",
  selfExplanation: {
    prompt: "Why is the constant 7 assigned degree 0?",
    choices: [
      "A constant is a term with x⁰ - the variable raised to the power zero - and the exponent value is the degree",
      "Because constants are not really terms",
      "Because degree counts the variables in a term, and a constant has none to count",
    ],
    answer: "A constant is a term with x⁰ - the variable raised to the power zero - and the exponent value is the degree",
  },
  paired: "Classify 2x² + 5 by number of terms, and give its degree -> Binomial (two terms: 2x² and 5); degree 2 (quadratic)",
  faded:
    "\"4x⁵ - x² + 9 has term degrees 5, 2 and 0, so the degree of the polynomial is ___\" -> 5",
};

export const G8U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many terms does 7x² - 3x + 5 have, and what is the polynomial called by its number of terms?",
    answer: "3 terms - a trinomial", accept: ["3 terms, trinomial", "Trinomial"],
    hints: [
      "Terms are the chunks separated by + and - signs. How many chunks are there?",
      "The chunks are 7x², -3x, and +5.",
      "Three terms: a trinomial.",
    ],
    wrongFeedback: "Terms are the chunks between + and - signs: 7x², -3x, +5 - three chunks. Three terms is a trinomial; counting letters or exponents instead of chunks gives the wrong census.",
  },
  {
    n: 2, type: "short",
    question: "What is the degree of the polynomial 6x⁴ - x³ + 2?",
    answer: "4",
    hints: [
      "Find the degree of each term first.",
      "The degrees are 4, 3, and 0 (the constant 2). The degree of the polynomial is the greatest of these.",
      "4.",
    ],
    wrongFeedback: "Scan every term's degree before answering: 6x⁴ has degree 4, -x³ has degree 3, and the constant 2 has degree 0. The polynomial's degree is the GREATEST of these - 4 - not the first degree you meet or the last term's degree.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a binomial?",
    choices: ["6x³", "2x² + 5x - 1", "x⁴ - 3", "8"], answer: "x⁴ - 3",
    hints: [
      "A binomial has exactly two terms. Count the terms in each option.",
      "The first has 1 term, the second has 3, the fourth has 1. The third has two: x⁴ and -3.",
      "x⁴ - 3.",
    ],
    wrongFeedback: "Count terms in each option: a binomial has exactly two. 6x³ and 8 have one each, 2x² + 5x - 1 has three - only x⁴ - 3 has the two chunks (x⁴ and -3) a binomial needs.",
  },
  {
    n: 4, type: "short",
    question: "Rewrite 3 + 2x³ - x in conventional (descending-degree) order.",
    answer: "2x³ - x + 3", accept: ["2x^3 - x + 3"],
    hints: [
      "Tag each term with its degree: 3 → 0, 2x³ → 3, -x → 1.",
      "Order the tags 3, 1, 0, and keep each term's sign attached as it moves.",
      "2x³ - x + 3.",
    ],
    wrongFeedback: "Tag, sort, carry the signs: degrees are 3 (2x³), 1 (-x), 0 (3), so descending order is 2x³ - x + 3. The slip is moving a term without its sign - the -x must stay negative as it travels.",
  },
  {
    n: 5, type: "short",
    question: "The height of a plant after t weeks is modelled by the polynomial 2t² + 3t + 5 (in cm). Is the model linear, quadratic, or cubic - and what is the polynomial's degree?",
    answer: "Quadratic; degree 2", accept: ["Quadratic, degree 2"],
    hints: [
      "The name comes from the greatest degree among the terms.",
      "The terms have degrees 2, 1, and 0; the greatest is 2.",
      "Degree 2 is named quadratic.",
    ],
    wrongFeedback: "The name follows the GREATEST degree: terms of degree 2, 1, 0 make the polynomial degree 2, which is named quadratic. Linear would need greatest degree 1 - the 2t² term rules that out.",
  },
  {
    n: 6, type: "short",
    question: "Is 5x⁻¹ + 2 a polynomial? Justify your answer.",
    answer: "No - the exponent -1 is not a whole number", accept: ["No. A polynomial requires every variable exponent to be a whole number; the exponent -1 is not a whole number.", "No - 5x^-1 + 2 is not a polynomial"],
    hints: [
      "What does the definition of a polynomial demand of every exponent on the variable?",
      "The exponents must be whole numbers (0, 1, 2, 3, ...). Here one exponent is -1.",
      "It fails the definition - not a polynomial.",
    ],
    wrongFeedback: "Check the exponent against the definition: every variable exponent must be a whole number (0, 1, 2, ...). The exponent here is -1, which is not a whole number, so the expression fails - the verdict is No, and the failed exponent is the justification.",
  },
  {
    n: 7, type: "short",
    question: "Decide for each pair whether the terms are like terms, and say why: (a) 3x² and -5x²; (b) 4x and 4x².",
    answer: "(a) Like terms (b) Not like terms - the degrees differ", accept: ["(a) Like terms - same variable x, same degree 2. (b) Not like terms - the degrees differ (1 and 2), even though the variable and coefficient match."],
    hints: [
      "Like terms must match on two things. What are they?",
      "Same variable AND same degree. Pair (a) matches both; pair (b) matches the variable but not the degree.",
      "(a) like; (b) not like.",
    ],
    wrongFeedback: "Like terms must match on BOTH tests - same variable AND same degree. (a) 3x² and -5x² match both: like terms. (b) 4x and 4x² share the variable and coefficient but their degrees differ (1 vs 2): not like terms.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev says the polynomial 6x² + 3x⁴ - 1 has degree 2 \"because the first term has degree 2.\" Find his mistake and give the correct degree.",
    answer: "Degree 4 - the degree of a polynomial is the GREATEST degree of any of its terms", accept: ["The degree of a polynomial is the GREATEST degree of any of its terms, not the degree of the first term. The terms have degrees 2, 4, and 0, so the degree is 4."],
    hints: [
      "What should be compared to find a polynomial's degree - one term, or all of them?",
      "List all the term degrees: 6x² → 2, 3x⁴ → 4, -1 → 0. Dev never looked past the first.",
      "The greatest is 4 - the degree is 4.",
    ],
    wrongFeedback: "Degree is a scan, not a first impression. List every term's degree - 2, 4, 0 - before naming the polynomial's degree. The greatest is 4, from 3x⁴, wherever that term sits in the order.",
  },
  {
    n: 9, type: "short",
    question: "A polynomial's terms are: a constant 5, the term -2x³, and the term 4x. Write the polynomial in conventional descending order and classify it by number of terms.",
    answer: "-2x³ + 4x + 5; a trinomial", accept: ["-2x^3 + 4x + 5; trinomial"],
    hints: [
      "Tag the degrees: -2x³ → 3, 4x → 1, 5 → 0. Descending order is 3, 1, 0.",
      "Carry each sign with its term as you write them in that order.",
      "-2x³ + 4x + 5 - three terms, a trinomial.",
    ],
    wrongFeedback: "Sort by degree tags: -2x³ (3), 4x (1), 5 (0) - descending gives -2x³ + 4x + 5, each sign riding with its term. Three terms makes it a trinomial; the classification counts chunks, not degrees.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the polynomial 8 - 3x³ + 2x, give: (a) its degree; (b) its classification by number of terms; (c) the polynomial rewritten in ascending order of degree.",
    answer: "(a) Degree 3 (b) Trinomial (c) 8 + 2x - 3x³", accept: ["(a) 3 (b) trinomial (c) 8 + 2x - 3x^3", "3; trinomial; 8 + 2x - 3x³", "3; trinomial; 8 + 2x - 3x^3", "Degree 3; trinomial; 8 + 2x - 3x³"],
    hints: [
      "(a) Scan every exponent: the terms are 8 (degree 0), -3x³ (degree 3), 2x (degree 1) - take the greatest. (b) Count the terms. (c) Ascending means lowest degree first, with signs attached to their terms.",
      "Sorted ascending by degree: 0, then 1, then 3 - the constant, then 2x, then -3x³.",
      "(a) 3; (b) trinomial; (c) 8 + 2x - 3x³.",
    ],
    wrongFeedback: "Three separate jobs - do them one at a time. Degree: scan all the exponents (0, 3, 1) and take the greatest, 3. Terms: count the chunks - three, a trinomial. Ascending order: lowest degree first, each sign riding on its term: 8 + 2x - 3x³.",
  },
];

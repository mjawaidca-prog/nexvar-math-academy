// Lesson G9U03 L3 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L3_GOAL =
  "I can multiply monomials using the exponent laws, and expand a monomial x polynomial product so that the monomial multiplies EVERY term - using an area model of algebra tiles to see why.";

export const G9U03L3_VOCAB = [
  { term: "Monomial", def: "a single term: the product of a coefficient and a power, e.g. 3x^2, -5x, 7 (review from L1)." },
  { term: "Distributive property", def: "a(b + c) = ab + ac: the factor outside multiplies every term inside. It is the engine of all expanding in this unit." },
  { term: "Expand", def: "rewrite a product as a sum of terms: the opposite direction from factoring (L5-L6)." },
];

export const G9U03L3_TEACHING = {
  workedExample:
    "Multiply (3x^2)(-2x^3). Step 1: Separate the number parts from the variable parts: (3 · -2) and (x^2 · x^3). Step 2: Coefficients: 3 · -2 = -6. Powers: x^2 · x^3 = x^(2+3) = x^5 - the product-of-powers law, because x^2 · x^3 is (x·x)(x·x·x), five x's in a row. Step 3: Reassemble: -6x^5. Second example, same routine: (-4x)(5x^4) = (-4 · 5)(x · x^4) = -20x^5. Say it plainly: multiplication is the operation where exponents ADD. (Combining like terms in L2 never touched the exponents - keep the two moves separate in your head.)",
  selfExplanation: {
    prompt: "In (3x^2)(-2x^3), why is the exponent 5 and not 6?",
    choices: [
      "Exponents add under multiplication: 2 + 3 = 5. Multiplying exponents is the power-of-a-power move, not this one",
      "Because the coefficient -6 \"uses up\" one power",
      "Because the coefficients multiply to -6, and -6 needs one power taken away",
    ],
    answer: "Exponents add under multiplication: 2 + 3 = 5. Multiplying exponents is the power-of-a-power move, not this one",
  },
  paired: "Multiply (6x)(2x^2). -> 12x^3 (6 · 2 = 12; x · x^2 = x^3)",
  faded:
    "\"(-5a^3)(___ a^2) = 10a^5. What is the missing coefficient?\" -> -2 (-5 · -2 = 10; a^3 · a^2 = a^5)",
};

export const G9U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply (4x^3)(3x^2).",
    answer: "12x^5",
    hints: [
      "Split the product into a coefficient part and a power part - each is handled by its own rule.",
      "Coefficients: 4 · 3. Powers: x^3 · x^2 - exponents add under multiplication.",
      "Coefficient 12; exponent 3 + 2 = 5. Assemble the two pieces.",
    ],
    wrongFeedback:
      "Multiply coefficients and add exponents: 4 · 3 = 12 and x^3 · x^2 = x^5. Result: 12x^5 - the exponents add, they do not multiply.",
  },
  {
    n: 2, type: "short",
    question: "Multiply (-7x)(2x^4).",
    answer: "-14x^5",
    hints: [
      "Sign first: a negative times a positive is negative. Then coefficients, then powers.",
      "Coefficients: 7 · 2 = 14, with the negative sign. Powers: x · x^4 - remember plain x is x^1.",
      "Exponent: 1 + 4 = 5. Assemble with the negative sign in front.",
    ],
    wrongFeedback:
      "Sign first: negative · positive = negative. Then -7 · 2 = -14 and x · x^4 = x^5: -14x^5.",
  },
  {
    n: 3, type: "mc",
    question: "(5x^2)(-3x) equals:",
    choices: ["-15x^2", "-15x^3", "15x^3", "-2x^3"], answer: "-15x^3",
    hints: [
      "Three things to settle: the sign, the coefficient, the exponent. Settle each one separately.",
      "Sign: positive x negative = negative. Coefficient: 5 · 3 = 15. -15x^2 is the trap - it forgot that x^2 · x still has to happen.",
      "Exponent: 2 + 1 = 3. Find the option with negative sign, 15, and exponent 3.",
    ],
    wrongFeedback:
      "5 · (-3) = -15, and x^2 · x = x^3 (exponents 2 + 1). Result: -15x^3.",
  },
  {
    n: 4, type: "short",
    question: "Expand 2x(3x + 4).",
    answer: "6x^2 + 8x",
    hints: [
      "The 2x multiplies BOTH terms - draw the two-section area strip in your head.",
      "Section 1: 2x · 3x. Section 2: 2x · 4.",
      "Sections: 6x^2 and 8x. Write them as a sum in descending order.",
    ],
    wrongFeedback:
      "Distribute 2x to both terms: 2x · 3x = 6x^2 and 2x · 4 = 8x. Result: 6x^2 + 8x - every term inside gets multiplied, not just the first.",
  },
  {
    n: 5, type: "short",
    question: "Expand 4x(x^2 - 5x + 3).",
    answer: "4x^3 - 20x^2 + 12x",
    hints: [
      "Three sections this time - make three products before writing anything.",
      "Products: 4x · x^2; 4x · (-5x); 4x · 3. Watch the middle sign.",
      "Products: 4x^3; -20x^2; 12x. Assemble in descending order.",
    ],
    wrongFeedback:
      "Multiply each of the three terms by 4x: 4x^3, -20x^2, 12x. Result: 4x^3 - 20x^2 + 12x - the last term 3 · 4x = 12x keeps its x.",
  },
  {
    n: 6, type: "short",
    question: "Expand -3x(2x^2 + x - 6).",
    answer: "-6x^3 - 3x^2 + 18x",
    hints: [
      "The multiplier is negative, so every product takes a sign decision: -3x times a positive is negative; -3x times the -6 is positive.",
      "Products one at a time: -3x · 2x^2; -3x · x; -3x · (-6).",
      "Products: -6x^3; -3x^2; +18x. Assemble in descending order.",
    ],
    wrongFeedback:
      "Distribute -3x term by term: -6x^3, -3x^2, and -3x · (-6) = +18x. The last product is positive - two negatives. Result: -6x^3 - 3x^2 + 18x.",
  },
  {
    n: 7, type: "short",
    question: "A garden bed is a rectangle with width 2x metres and length (x + 3) metres. Write its area as a polynomial in x.",
    answer: "2x^2 + 6x", accept: ["2x^2 + 6x (square metres)", "2x^2 + 6x m^2"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, sideLabels: ["2x m", "x + 3 m", "2x m", "x + 3 m"], label: "garden bed — area in m²" }],
      caption:
        "The garden bed: width 2x metres, length x + 3 metres, opposite sides equal as the labels show. The drawing is not to scale — the labels carry the measures. Its area is width × length: expand 2x(x + 3) to write the area as a polynomial.",
    },
    hints: [
      "Area = width x length: the product is 2x(x + 3) - a monomial x binomial expansion.",
      "Two sections: 2x · x and 2x · 3.",
      "Sections: 2x^2 and 6x. Write the area as their sum, in square metres.",
    ],
    wrongFeedback:
      "Area = width · length = 2x(x + 3) = 2x^2 + 6x. Distribute the 2x to both terms inside the bracket.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen expands -2x(x - 4) and gets -2x^2 - 8x. Find his mistake and give the correct expansion.",
    answer: "-2x^2 + 8x",
    accept: ["-2x^2 + 8x"],
    hints: [
      "Owen's first product is right. Interrogate only the second: what is -2x · (-4), sign first?",
      "Two negatives multiply to a positive, so the second section of the area strip contributes +8x, not -8x.",
      "Sections: -2x^2 (from -2x · x) and +8x. State Owen's sign error and assemble the corrected pair.",
    ],
    wrongFeedback:
      "Negative times negative is positive: -2x · (-4) = +8x, not -8x. Make the sign decision for each product separately, out loud - Owen's first product was right; only the second sign flipped.",
  },
  {
    n: 9, type: "mc",
    question: "Which expression is equivalent to 6x^2 - 12x?",
    choices: ["6x(x - 2)", "6(x^2 - 2)", "3x(2x - 6)", "6x(x - 12)"], answer: "6x(x - 2)",
    hints: [
      "\"Equivalent\" can be tested: expand each option until one reproduces 6x^2 - 12x exactly.",
      "6(x^2 - 2) expands to 6x^2 - 12 - the second term lost its x. 6x(x - 12) expands to 6x^2 - 72x - too big.",
      "Expand the remaining two: one gives 6x^2 - 12x; the other gives 6x^2 - 18x. The match is the answer. (This is factoring, L5, running in reverse.)",
    ],
    wrongFeedback:
      "Test by expanding: 6x(x - 2) = 6x^2 - 12x ✓. The other options change a sign or a coefficient when expanded - expansion is the check.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A monomial multiplied by (x^2 - 3x + 2) gives 5x^3 - 15x^2 + 10x. (a) What is the monomial?",
    answer: "5x",
    accept: ["5x"],
    hints: [
      "Compare the first terms: the monomial times x^2 produced 5x^3. What single term does that?",
      "A term with coefficient 5 and one power of x: 5 · x^2 = 5x^2 is too small; the monomial must supply one x itself.",
      "Candidate: 5x. Verify against the other two terms: 5x · (-3x) = -15x^2 and 5x · 2 = 10x. State the monomial and write out the full verification expansion.",
    ],
    wrongFeedback:
      "Compare first terms: the monomial times x^2 must give 5x^3, so the monomial supplies a 5 and one x: 5x. Check the rest: 5x · (-3x) = -15x^2 and 5x · 2 = 10x - both match.",
  },
];

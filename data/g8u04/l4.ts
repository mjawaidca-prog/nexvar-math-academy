// Lesson G8U04 L4 - transcribed from curriculum/content/G8U04-powers-monomials.md
import type { PracticeItem } from "../u04";

export const G8U04L4_GOAL =
  "I can move fluently among all of 8A1's skills - unfolding and folding terms, evaluating powers inside terms, classifying and ordering polynomials, justifying whether an expression is a polynomial, and combining like monomials - and check my work by substitution.";

export const G8U04L4_VOCAB = [
  { term: "Justify", def: "to prove a claim using the definition, not by appearance: \"it is a polynomial BECAUSE every exponent is a whole number.\"" },
  { term: "Clinic set", def: "a mixed set where the first skill is deciding WHICH tool each item needs before computing anything." },
];

export const G8U04L4_TEACHING = {
  workedExample:
    "Run the full checklist on 9x² - 4x + 1. Step 1: Polynomial? Exponents on the variable are 2, 1, and 0 (the constant) - all whole numbers; coefficients 9, -4, 1 are real. YES, it is a polynomial. Step 2: Terms: three - a trinomial. Degrees: 2, 1, 0 - the polynomial's degree is 2, so it is quadratic. It is already in conventional descending order. Step 3: Contrast: 3√x - 2 is NOT a polynomial: √x is x raised to the power 1/2, which is not a whole number. The checklist, not the look of the expression, decides.",
  selfExplanation: {
    prompt: "Why does the justification for 9x² - 4x + 1 mention exponents at all?",
    choices: [
      "Because whole-number exponents are part of the definition of a polynomial - the justification must cite the defining conditions",
      "Because exponents are the hardest part",
      "Because the term with the biggest exponent decides every classification on its own",
    ],
    answer: "Because whole-number exponents are part of the definition of a polynomial - the justification must cite the defining conditions",
  },
  paired: "Run the checklist on 7x³ - 2: polynomial? classification? degree? -> Yes (exponents 3 and 0 are whole numbers); binomial; degree 3 (cubic)",
  faded:
    "\"x⁶ - 4x² has degrees 6 and 2, so its degree is 6, and with two terms it is a ___\" -> binomial",
};

export const G8U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 10 · z · z · z · z as a single algebraic term.",
    answer: "10z⁴", accept: ["10z^4"],
    hints: [
      "Count the z factors.",
      "Four z's fold into z⁴; the 10 is the coefficient.",
      "10z⁴.",
    ],
    wrongFeedback: "Count the z factors: four z factors fold into the power z⁴, and the leading 10 stays as the coefficient - 10z⁴. The count of variable factors is the exponent; the number factor never joins it.",
  },
  {
    n: 2, type: "short",
    question: "Justify, using the definition, whether 6x⁴ - x + 8 is a polynomial.",
    answer: "It IS a polynomial: every variable exponent (4, 1, and 0 for the constant term) is a whole number, and all coefficients (6, -1, 8) are real numbers", accept: ["It is a polynomial - exponents are whole numbers and coefficients are real", "Yes - all exponents are whole numbers"],
    hints: [
      "The definition has two conditions - what are they?",
      "Check each: exponents must be whole numbers; coefficients must be real. List this expression's exponents: 4, 1, 0.",
      "Both conditions hold - it is a polynomial.",
    ],
    wrongFeedback: "Cite the definition, both conditions: the variable exponents are 4, 1, and 0 (the constant term) - all whole numbers - and the coefficients 6, -1, 8 are real numbers. Both conditions hold, so the expression IS a polynomial; an answer that only says 'yes' has not justified anything.",
  },
  {
    n: 3, type: "mc",
    question: "Which expression is NOT a polynomial?",
    choices: ["5x³ - x", "2x⁻³ + 7", "4x² + 3", "x⁵"], answer: "2x⁻³ + 7",
    hints: [
      "Scan the exponents in each option for one that is not a whole number.",
      "One option carries the exponent -3; every other option uses whole-number exponents only.",
      "2x⁻³ + 7 is not a polynomial.",
    ],
    wrongFeedback: "Scan exponents only: three options use whole-number exponents throughout. 2x⁻³ + 7 carries the exponent -3, which is not a whole number - that single failure disqualifies the whole expression.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate 5x² when x = -3.",
    answer: "45",
    hints: [
      "Square first - and be careful with the negative base: what is (-3)²?",
      "(-3)² = +9. Then multiply by the coefficient 5.",
      "45.",
    ],
    wrongFeedback: "Square the signed base first: (-3)² = +9, because a negative times a negative is positive. Then the coefficient acts: 5 x 9 = 45. Keeping a negative answer preserves a sign the square already removed.",
  },
  {
    n: 5, type: "short",
    question: "Give the degree and the term-count classification of x⁵ - 3x³.",
    answer: "Degree 5; binomial", accept: ["Degree 5, binomial"],
    hints: [
      "Two separate questions: greatest exponent, and number of terms.",
      "Exponents are 5 and 3 → degree 5. Terms: x⁵ and -3x³ → two terms.",
      "Degree 5, binomial.",
    ],
    wrongFeedback: "Two separate readings: the greatest exponent is 5 (from x⁵, ahead of the 3 in -3x³), so the degree is 5; and there are two terms, x⁵ and -3x³, so it is a binomial. Degree 5; binomial.",
  },
  {
    n: 6, type: "short",
    question: "Simplify 8x⁵ - 3x⁵.",
    answer: "5x⁵", accept: ["5x^5"],
    hints: [
      "Like terms: subtract the coefficients only.",
      "8 - 3 = 5; the unit x⁵ is unchanged.",
      "5x⁵.",
    ],
    wrongFeedback: "Like terms: subtract the counts only - 8 - 3 = 5 - and leave the unit x⁵ untouched: 5x⁵. Changing the exponent would be a multiplication rule leaking into a subtraction.",
  },
  {
    n: 7, type: "short",
    question: "A square garden plot has side length x metres. The gardener writes the area as x · x. Write the area as a single term, and find the area when x = 6 m.",
    answer: "x²; 36 m²", accept: ["x^2; 36 m^2", "x²; 36 m2"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["x m", "x m", "x m", "x m"], equalSideGroups: [[0, 1, 2, 3]], areaLabel: "?", label: "square garden — side x m" }],
      caption:
        "The square plot: every side is x metres, and the ? is its covering. The gardener's x · x is side times side — fold it into one term, then put x = 6 into it.",
    },
    hints: [
      "x · x is a power: how many x factors are there?",
      "Two factors fold into x². At x = 6 the value is 6².",
      "x²; 36 m².",
    ],
    wrongFeedback: "x · x is two factors of x, which folds to x². At x = 6 the area is 36 m² - both products are owed: the folded term AND its value at x = 6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee rewrites 2 - 5x³ + x in descending order as x - 5x³ + 2, and says the polynomial's degree is 1. Find BOTH mistakes and correct them.",
    answer: "Correct descending order: -5x³ + x + 2; degree 3", accept: ["-5x³ + x + 2; degree 3", "-5x^3 + x + 2; 3", "-5x³ + x + 2; 3", "Mistake 1: the order is not descending - Lee's sequence of degrees is 1, 3, 0. Correct descending order: -5x³ + x + 2. Mistake 2: the degree of a polynomial is the greatest term degree, which is 3, not the degree of any single chosen term."],
    hints: [
      "Tag every term with its degree first: 2 → 0, -5x³ → 3, x → 1. Now read the degrees in Lee's written order.",
      "Lee's order runs 1, 3, 0 - that climbs before it falls, so it is not descending. And the polynomial's degree is the maximum tag, 3.",
      "Descending: -5x³ + x + 2; degree 3.",
    ],
    wrongFeedback: "Two slips, and one habit fixes both: tag every term with its degree first (2 → 0, -5x³ → 3, x → 1). Descending means the tags must fall - 3, 1, 0 - giving -5x³ + x + 2, and the degree is the largest tag, 3, not the degree of whichever term is read first.",
  },
  {
    n: 9, type: "short",
    question: "Simplify 7x - 2x + 4x.",
    answer: "9x",
    hints: [
      "Work the coefficients left to right: 7 - 2, then + 4.",
      "7 - 2 = 5; 5 + 4 = 9.",
      "9x.",
    ],
    wrongFeedback: "Coefficients left to right: 7 - 2 = 5, then 5 + 4 = 9, unit x unchanged - 9x. Work in order; combining the last two terms first would misread the subtraction sign.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Simplify -2x² + 5x² - 3x², and verify your result by evaluating the original expression at x = 3.",
    answer: "0 (verification at x = 3: both give 0)", accept: ["0. Verification: at x = 3 (x² = 9): -2(9) + 5(9) - 3(9) = -18 + 45 - 27 = 0 - the original evaluates to 0, matching the simplification; the terms cancel completely."],
    hints: [
      "List the signed coefficients: -2, +5, -3. Combine them in pairs.",
      "-2 + 5 = 3; 3 - 3 = 0. A zero result is possible - but prove it by substitution before trusting it.",
      "0; check: -18 + 45 - 27 = 0 ✓.",
    ],
    wrongFeedback: "A zero answer is possible - but prove it before you trust it. The signed coefficients -2 + 5 - 3 cancel completely, so the simplification is 0. Substitution confirms it: at x = 3 the original gives -18 + 45 - 27 = 0.",
  },
];

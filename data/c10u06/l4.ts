// Lesson C10U06 L4 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L4_GOAL =
  "I can find the greatest common factor of a polynomial's terms - number and variable parts - factor it out completely, and verify the factorization by expanding.";

export const C10U06L4_VOCAB = [
  { term: "Common factor", def: "a factor shared by EVERY term of a polynomial (3x divides both 6x^2 and 9x, so 3x is a common factor of 6x^2 + 9x)." },
  { term: "Greatest common factor (GCF)", def: "the largest common factor: greatest number part, and each variable to the LOWEST power that appears in every term." },
  { term: "Factored form", def: "a polynomial rewritten as a product: factor x (what remains)." },
  { term: "Fully factored (for this lesson)", def: "the GCF is outside and the bracket that remains has no common factor left in its terms." },
];

export const C10U06L4_TEACHING = {
  workedExample:
    "Factor 6x^2 + 9x. Step 1: Number parts 6 and 9 -> GCF 3. Variable parts x^2 and x -> the lower power, x, appears in both -> x. GCF = 3x. Step 2: Divide each term by 3x: 6x^2 / 3x = 2x; 9x / 3x = 3. Step 3: 6x^2 + 9x = 3x(2x + 3). Step 4: Verify by expanding (L1 skill): 3x*2x + 3x*3 = 6x^2 + 9x.",
  selfExplanation: {
    prompt: "In 6x^2 + 9x, why is the GCF 3x and not 3x^2?",
    choices: [
      "x^2 does not divide 9x — a common factor must divide EVERY term, so variables enter at their lowest power",
      "The GCF is never allowed to have a squared variable",
      "Because the GCF may contain any power that appears in at least one term",
    ],
    answer: "x^2 does not divide 9x — a common factor must divide EVERY term, so variables enter at their lowest power",
  },
  paired: "Factor 8a^2 - 12a -> 4a(2a - 3) (GCF 4a; 8a^2 / 4a = 2a; -12a / 4a = -3)",
  faded:
    "\"10x^3 + 15x^2 = 5x^2(___ + ___)\" -> 2x, 3 (10x^3 / 5x^2 = 2x; 15x^2 / 5x^2 = 3)",
};

export const C10U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor 4x + 12 completely.",
    answer: "4(x + 3)",
    hints: [
      "What number divides both 4 and 12? Is there a variable in every term?",
      "GCF is 4 (no variable - the second term has none). Divide each term by 4.",
      "4x / 4 = x and 12 / 4 = 3 - write the factor outside and the two quotients inside the bracket.",
    ],
    wrongFeedback: "Factoring is distribution in reverse: both terms share 4 (4 * x and 4 * 3), so 4x + 12 = 4(x + 3). Expand your answer back - it must return the original exactly.",
  },
  {
    n: 2, type: "short",
    question: "Factor 9x^2 - 6x completely.",
    answer: "3x(3x - 2)",
    hints: [
      "Number GCF of 9 and 6? Variable: x^2 and x - which power is common?",
      "GCF = 3x. Divide: 9x^2 / 3x and -6x / 3x.",
      "Quotients: 3x and -2. Assemble, then expand mentally to confirm.",
    ],
    wrongFeedback: "Both terms share 3x: 9x^2 / 3x = 3x and -6x / 3x = -2. Stopping at 3 or at x alone leaves factorable material inside the bracket: 3x(3x - 2).",
  },
  {
    n: 3, type: "short",
    question: "Factor 14a^3 + 7a^2 completely.",
    answer: "7a^2(2a + 1)",
    hints: [
      "Why a^2 and not a^3 in the GCF - which term limits it?",
      "GCF = 7a^2. Quotients: 14a^3 / 7a^2 and 7a^2 / 7a^2.",
      "The second quotient is 1 - a term never vanishes in factoring, it becomes 1 (just as it will be multiplied back). Write the form.",
    ],
    wrongFeedback: "A common factor must divide the SMALLEST power present. a^3 does not divide 7a^2. Take each variable at the lowest power that appears in any term. And dividing a term by itself gives 1, never 0.",
  },
  {
    n: 4, type: "mc",
    question: "Which is the FULLY factored form of 18x^2 + 24x?",
    choices: ["6x(3x + 4)", "3x(6x + 8)", "6(3x^2 + 4x)", "x(18x + 24)"], answer: "6x(3x + 4)",
    hints: [
      "All four expand back to 18x^2 + 24x - so expansion cannot decide this. What else must be true of the fully factored form?",
      "The outside must be the GCF (number AND variable), and the bracket must be clean. Check each bracket for a leftover common factor: B's bracket shares 2; C left the x inside; D took only x.",
      "GCF of 18x^2 and 24x is 6x (6 and x to the first power); its bracket, 3x + 4, shares nothing. That is the fully factored form.",
    ],
    wrongFeedback: "Fully factored means the GCF is the LARGEST common factor AND the bracket is clean: 18x^2 + 24x shares 6x, giving 6x(3x + 4). 3x leaves a 2 inside both bracket terms; x alone leaves the numbers untouched.",
  },
  {
    n: 5, type: "short",
    question: "Factor -8x^2 + 20x completely.",
    answer: "-4x(2x - 5)", accept: ["4x(-2x + 5)"],
    hints: [
      "Rebuild the GCF and choose its sign so the bracket starts positive.",
      "GCF size 4x; divide -8x^2 and 20x by -4x.",
      "Quotients: 2x and -5. Assemble with -4x outside.",
    ],
    wrongFeedback: "Factor out -4x (or 4x and flip the bracket): -8x^2 / -4x = 2x and 20x / -4x = -5, giving -4x(2x - 5). Check the signs by expanding back.",
  },
  {
    n: 6, type: "short",
    question: "Factor 12x^2y - 8xy completely.",
    answer: "4xy(3x - 2)",
    hints: [
      "Two variables: the GCF must divide terms containing both x and y. Lowest powers?",
      "GCF = 4xy. Quotients: 12x^2y / 4xy and -8xy / 4xy.",
      "Quotients: 3x and -2 - one y cancels completely from the second term, which is expected. Assemble.",
    ],
    wrongFeedback: "The GCF must divide BOTH terms, y included: 12x^2y and 8xy share 4xy. Dividing: 3x and -2, so 4xy(3x - 2). Forgetting the y leaves it stranded in the bracket.",
  },
  {
    n: 7, type: "short",
    question: "The area of a rectangle is 15x^2 + 10x. One side of the rectangle is 5x. Find the other side.",
    answer: "3x + 2",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["?", "5x", "?", "5x"],
          areaLabel: "15x² + 10x",
          label: "the rectangle",
        },
      ],
      caption:
        "The rectangle as given: its area is 15x² + 10x and one side is 5x. The ? sides are the other side — factor 5x out of the area and read the bracket.",
    },
    hints: [
      "Area / side = other side - or equivalently: factor out 5x and read the bracket.",
      "15x^2 / 5x = 3x; 10x / 5x = 2.",
      "The bracket (3x + 2) is the other side. Confirm: 5x(3x + 2) = 15x^2 + 10x - say the check out loud.",
    ],
    wrongFeedback: "Divide the area by the known side: (15x^2 + 10x) / 5x = 3x + 2 - each term divided separately. Factoring out 5x is the same move in reverse.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia factored 12x^2 + 18x as 6x(2x + 18). Expand her answer, find her error, and give the correct fully factored form.",
    answer: "Mia's form expands to 12x^2 + 108x - not the original. Her error: she divided only the first term by the GCF; 18x / 6x = 3, not 18. Correct: 6x(2x + 3).",
    accept: ["6x(2x + 3)"],
    hints: [
      "Judge by expansion first: what does 6x(2x + 18) actually multiply out to?",
      "12x^2 + 108x is not 12x^2 + 18x. The first term survived; the second didn't. What SHOULD 18x / 6x be?",
      "18x / 6x = 3 (the x's cancel, 18 / 6 = 3). Mia kept the 18 untouched. Write the corrected bracket.",
    ],
    wrongFeedback: "Factoring out means dividing EVERY term by the GCF - it is distribution in reverse, and distribution touches every term. 18x / 6x = 3, always. If a term looks unchanged inside your bracket, you skipped it.",
  },
  {
    n: 9, type: "short",
    question: "Factor 20x^3 - 16x^2 + 8x completely.",
    answer: "4x(5x^2 - 4x + 2)",
    hints: [
      "Three terms: the GCF must divide all three - including the last term, 8x. Variable power?",
      "GCF = 4x. Divide each of the three terms.",
      "Quotients: 5x^2, -4x, 2. Assemble and check the bracket is clean (5, -4, 2 share nothing, and only two terms carry x).",
    ],
    wrongFeedback: "Work term by term: the three terms share 4x (the lowest x power is x^1). Dividing: 5x^2, -4x, +2 - so 4x(5x^2 - 4x + 2). The last term's +2 is the one most often dropped.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 27a^2b + 18ab^2 completely, then verify by expanding your answer.",
    answer: "9ab(3a + 2b). Verification: 9ab*3a = 27a^2b; 9ab*2b = 18ab^2 - the original polynomial.",
    accept: ["9ab(3a + 2b)"],
    hints: [
      "Both terms carry a AND b. Number GCF of 27 and 18? Variable powers: a^2/a -> a; b/b^2 -> b.",
      "GCF = 9ab. Quotients: 27a^2b / 9ab and 18ab^2 / 9ab.",
      "Quotients: 3a and 2b. Assemble, then run the verification expansion and compare term by term with the original.",
    ],
    wrongFeedback: "The GCF takes the lowest power of each variable across ALL terms: 9ab. Divide every term by it: 27a^2b ÷ 9ab = 3a and 18ab^2 ÷ 9ab = 2b, so 9ab(3a + 2b). Expand back to check.",
  },
];

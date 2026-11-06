// Lesson C10U06 L8 - transcribed from curriculum/content/C10U06-polynomials.md
import type { PracticeItem } from "../u04";

export const C10U06L8_GOAL =
  "I can factor any polynomial from this unit by running the strategy in order - common factor first, then count terms and choose the pattern - factor in stages when needed, and verify the complete factorization by expanding.";

export const C10U06L8_VOCAB = [
  { term: "Strategy order", def: "the fixed checklist: (1) GCF first, always; (2) count the remaining terms; (3) two terms -> difference of squares? three terms -> pair/ac hunt." },
  { term: "Staged factoring", def: "factoring in more than one step, e.g. 3x^2 - 27 = 3(x^2 - 9) = 3(x - 3)(x + 3): not finished until no stage can continue." },
  { term: "Prime polynomial (for this unit)", def: "a polynomial no tool in this unit factors, e.g. x^2 + x + 1 or x^2 + 25. Naming it correctly is a correct answer, not a failure." },
  { term: "Complete factorization", def: "the final product form after all stages: GCF outside, every remaining factor prime for this unit's tools." },
];

export const C10U06L8_TEACHING = {
  workedExample:
    "Factor 3x^2 - 27 completely. Step 1: Checklist step 1: GCF of 3x^2 and -27 is 3 -> 3(x^2 - 9). Step 2: Not finished - the bracket has two terms and is a difference of squares: x^2 - 9 = (x - 3)(x + 3). Step 3: 3x^2 - 27 = 3(x - 3)(x + 3). Step 4: Verify by expanding the full chain: (x - 3)(x + 3) = x^2 - 9, and 3(x^2 - 9) = 3x^2 - 27.",
  selfExplanation: {
    prompt: "A student stops at 3(x^2 - 9) and calls it complete. What test proves them wrong?",
    choices: [
      "The bracket x^2 - 9 still factors (difference of squares) - a factorization is complete only when NO remaining factor can be factored further",
      "Answers must always have three factors",
      "Because three factors appear only when the leading coefficient is composite",
    ],
    answer: "The bracket x^2 - 9 still factors (difference of squares) - a factorization is complete only when NO remaining factor can be factored further",
  },
  paired: "Factor 5x^2 - 20 completely -> 5(x - 2)(x + 2)",
  faded:
    "\"2x^2 + 12x + 18 = 2(x^2 + 6x + 9) = 2(x + ___)(x + ___)\" -> 3, 3 (pair of 9 summing to 6 is 3, 3 - a repeated factor is legal)",
};

export const C10U06L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Factor 10x^2 + 25x completely.",
    answer: "5x(2x + 5)",
    hints: [
      "Checklist step 1 only: what is the GCF (number and variable)?",
      "GCF = 5x. Quotients: 10x^2 / 5x and 25x / 5x.",
      "Quotients 2x and 5; the bracket (2x + 5) shares nothing further. Write the complete form.",
    ],
    wrongFeedback: "GCF first: both terms share 5x, and dividing gives 2x and 5: 5x(2x + 5). A strategy-order miss - expanding is not factoring.",
  },
  {
    n: 2, type: "short",
    question: "Factor x^2 - 3x - 28 completely.",
    answer: "(x - 7)(x + 4)",
    hints: [
      "No GCF (coefficients 1, -3, -28). Three terms, a = 1: which hunt?",
      "Pair of -28 summing to -3: list pairs of 28 and take differences: 7 and 4 are 3 apart.",
      "-7 and +4 (bigger wears b's sign: negative). Write the factors and expand to verify.",
    ],
    wrongFeedback: "No common factor; the pair for -28 adding to -3 is -7 and +4: (x - 7)(x + 4). Check both tests - product -28, sum -3.",
  },
  {
    n: 3, type: "short",
    question: "Factor 3x^2 + 12x + 9 completely.",
    answer: "3(x + 1)(x + 3)",
    hints: [
      "Step 1 first: GCF of 3, 12, 9? Factor it out before any pair hunt.",
      "3(x^2 + 4x + 3). Now the smaller trinomial: pair of 3 summing to 4.",
      "Pair 1 and 3 -> 3(x + 1)(x + 3). Expand the whole chain to verify you land on the original.",
    ],
    wrongFeedback: "Step 1 is not a courtesy - it is what makes the numbers small enough to hunt. Removing the GCF first is the only route to a complete answer.",
  },
  {
    n: 4, type: "mc",
    question: "Which polynomial is NOT factorable with the tools of this unit?",
    choices: ["x^2 + 4x + 3", "x^2 + x + 1", "x^2 - 9", "2x^2 + 6x"], answer: "x^2 + x + 1",
    hints: [
      "Factor the other three mentally first: A is an a = 1 trinomial, C is a difference of squares, D has a common factor. What pair would B need?",
      "B needs integers multiplying to 1 and adding to 1. The only pairs of 1 are (1, 1) and (-1, -1).",
      "Their sums are 2 and -2 - never 1. B is prime for this unit. That is the answer.",
    ],
    wrongFeedback: "A complete pair list with no matching sum is a PROOF of 'not factorable here', not a personal failure. Write the list, state the conclusion - that is full marks.",
  },
  {
    n: 5, type: "short",
    question: "Factor 2x^2 - 18 completely.",
    answer: "2(x - 3)(x + 3)",
    hints: [
      "Two stages hide here. Step 1: the GCF.",
      "2(x^2 - 9). Stage 2: the bracket's pattern - two terms, subtraction, both squares.",
      "Roots x and 3 -> 2(x - 3)(x + 3). Expand to verify.",
    ],
    wrongFeedback: "After every stage, re-ask the checklist about the bracket. x^2 - 9 factors further - so stopping at 2(x^2 - 9) is not complete. Complete means NOTHING inside can move.",
  },
  {
    n: 6, type: "short",
    question: "Factor 5x^2 + 17x + 6 completely.",
    answer: "(5x + 2)(x + 3)",
    hints: [
      "GCF? (5, 17, 6 - none.) Go straight to the ac hunt: ac and b?",
      "ac = 30, b = 17: pair 15 and 2. Split: 5x^2 + 15x + 2x + 6.",
      "Group: 5x(x + 3) + 2(x + 3). Write the factors.",
    ],
    wrongFeedback: "ac = 30; the pair adding to 17 is 15 and 2: split 5x^2 + 15x + 2x + 6 = 5x(x + 3) + 2(x + 3) = (5x + 2)(x + 3).",
  },
  {
    n: 7, type: "short",
    question: "A rectangular deck's area is 4x^2 - 36. Factor completely to find its side lengths (as expressions), including the constant factor as part of one side.",
    answer: "4(x - 3)(x + 3): sides 4(x - 3) and (x + 3), or equivalently 4(x + 3) and (x - 3)", accept: ["4(x - 3)(x + 3)"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["?", "?", "?", "?"],
          areaLabel: "4x² - 36",
          label: "the deck",
        },
      ],
      caption:
        "The deck as given: its area is 4x² - 36, and the ? sides are its two side lengths. Factor the area completely, in stages, and assign the constant factor to one side.",
    },
    hints: [
      "Factor the area fully, in stages: GCF first.",
      "4(x^2 - 9). The bracket is a familiar pattern.",
      "4(x - 3)(x + 3). Assign the 4 to either side - the product of the two side expressions must rebuild 4x^2 - 36; verify by expanding.",
    ],
    wrongFeedback: "Strategy order: GCF 4 first - 4(x^2 - 9) - then the bracket is a difference of squares: 4(x - 3)(x + 3). Stopping after the GCF leaves the job half done.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rae factored 6x^2 + 9x - 15 as (6x - 5)(x + 3). Expand her answer, state the FIRST checklist step she skipped and what it would have removed, then give the complete factorization.",
    answer: "Rae's form expands to 6x^2 + 13x - 15, not the original. She skipped Step 1: the GCF 3. Correct: 6x^2 + 9x - 15 = 3(2x^2 + 3x - 5) = 3(2x + 5)(x - 1) (the inner factorization uses the pair +5, -2 of ac = -10).",
    accept: ["3(2x + 5)(x - 1)"],
    hints: [
      "Expand (6x - 5)(x + 3) and compare coefficients with (6, +9, -15).",
      "Middle fails (13, not 9). Before re-hunting pairs, run the checklist from the top: do 6, 9 and -15 share a factor?",
      "GCF 3 comes out first: 3(2x^2 + 3x - 5). The smaller trinomial needs pair +5, -2 (ac = -10, sum +3): split 2x^2 + 5x - 2x - 5 = x(2x + 5) - 1(2x + 5). Assemble all three factors and expand the chain to verify.",
    ],
    wrongFeedback: "Step 1 is not a courtesy - it is what makes the numbers small enough to hunt. 6x^2 + 9x - 15 with the 3 removed is a friendlier problem AND the only route to a complete answer.",
  },
  {
    n: 9, type: "short",
    question: "Factor x^2 + 10xy + 21y^2 completely.",
    answer: "(x + 3y)(x + 7y)",
    hints: [
      "Two variables, a = 1: skeleton pair of 21 summing to 10?",
      "Pair 3 and 7. Attach y to both.",
      "(3y)(7y) = 21y^2; cross sum 7xy + 3xy = 10xy. Write the factors.",
    ],
    wrongFeedback: "Two-variable form of x^2 + bx + c: the pair for +21y^2 adding to +10xy is +3y and +7y: (x + 3y)(x + 7y).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Factor 6x^2 + 7x - 3 completely, then verify by expanding your factors.",
    answer: "(3x - 1)(2x + 3). Verification: 6x^2 + 9x - 2x - 3 = 6x^2 + 7x - 3.",
    accept: ["(3x - 1)(2x + 3)"],
    hints: [
      "Checklist: GCF? (6, 7, -3 - none.) ac = -18, b = +7: opposite signs, bigger positive. List the pairs of 18 by difference.",
      "Pair: +9 and -2 (product -18, sum +7). Split: 6x^2 + 9x - 2x - 3.",
      "Group: 3x(2x + 3) - 1(2x + 3). Write the factors, expand all four partials, and match (6, +7, -3).",
    ],
    wrongFeedback: "No common factor, so split the middle: ac = -18, pair -2 and +9. 6x^2 - 2x + 9x - 3 = 2x(3x - 1) + 3(3x - 1) = (3x - 1)(2x + 3).",
  },
];

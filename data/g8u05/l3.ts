// Lesson G8U05 L3 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U05L3_GOAL =
  "I can solve equations containing parentheses - by expanding with the distributive property or by dividing both sides first - including cases with a negative or fractional multiplier outside the brackets, and verify every solution by substitution.";

export const G8U05L3_VOCAB = [
  { term: "Parentheses", def: "grouping symbols that package several terms into a single unit that must be treated together: in 3(x + 2), the package is (x + 2)." },
  { term: "Distributive property", def: "a multiplier outside parentheses multiplies EVERY term inside: 3(x + 2) = 3x + 6, and 3(x - 4) = 3x - 12." },
  { term: "Expand", def: "to rewrite a packaged expression without parentheses, using the distributive property." },
  { term: "Package-first route", def: "the alternative strategy: divide both sides by the outside multiplier first (3(x + 2) = 21 -> x + 2 = 7), then unwrap the package." },
];

export const G8U05L3_TEACHING = {
  workedExample:
    "Solve 3(x + 2) = 21. Route 1 - expand first: the 3 multiplies every term inside: 3x + 6 = 21. Then it is a Grade 7 two-step: 3x = 15, x = 5. Route 2 - package first: divide both sides by 3: x + 2 = 7. Then x = 5. Verify in the original: 3(5 + 2) = 3 x 7 = 21. Say it plainly: parentheses package terms into one unit. You may unwrap the package first (expand) or shrink the whole equation first (divide) - both are preservation of equality, and both must end at the same answer.",
  selfExplanation: {
    prompt: "In expanding 3(x + 2), why is the result 3x + 6 and not 3x + 2?",
    choices: [
      "Because the multiplier outside applies to every term inside the package - 3 x 2 = 6 is part of the expansion",
      "Because 6 is a nicer number than 2",
      "Because the 2 is part of x's value, so it is multiplied as part of x",
    ],
    answer: "Because the multiplier outside applies to every term inside the package - 3 x 2 = 6 is part of the expansion",
  },
  paired: "Solve 4(x - 1) = 20 -> x = 6 (expand: 4x - 4 = 20, so 4x = 24; or package-first: x - 1 = 5. Check: 4(6 - 1) = 20)",
  faded:
    "\"2(x + 7) = 22: expand to 2x + 14 = 22, then 2x = 8, so x = ___\" -> 4",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "x" }, { count: 6 }], label: "3x + 6" },
      right: { groups: [{ count: 21 }], label: "21" },
      caption:
        "Route 1's landing: the package unwrapped — 3 stamped onto BOTH terms inside gives 3x + 6 = 21 on the pans. From here it is a two-step balance: x = 5, and the original package agrees: 3(5 + 2) = 21. Route 2 shrinks the package first (x + 2 = 7) and lands at the same 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "x" }, { count: 4, crossed: 4, tone: "b" }], label: "4x − 4" },
      right: { groups: [{ count: 20 }], label: "20" },
      caption:
        "The expanded form on the pans: 4(x − 1) becomes 4x − 4 — the crossed counters are the −4 the 4 stamped onto the −1 inside. The box value is 6 either way: check 4(6 − 1) = 20.",
    } satisfies VisualSpec,
  },
};

export const G8U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Expand 4(x + 3).",
    answer: "4x + 12",
    hints: [
      "The 4 multiplies EVERY term inside the package. Which terms are inside?",
      "x and 3: the products are 4 times x and 4 times 3.",
      "4x + 12.",
    ],
    wrongFeedback: "The 4 multiplies EVERY term inside the package: 4 x x and 4 x 3. The expansion is 4x + 12, not 4x + 3.",
  },
  {
    n: 2, type: "short",
    question: "Solve 2(x + 5) = 18.",
    answer: "x = 4",
    hints: [
      "Choose a route: expand first, or divide both sides by 2 first. Commit to one and carry it through.",
      "Expanding: 2x + 10 = 18, so 2x = 8. (Package-first: x + 5 = 9.)",
      "x = 4. Verify: 2(4 + 5) = 18.",
    ],
    wrongFeedback: "Expand fully first: 2x + 10 = 18, so 2x = 8 and x = 4. Check: 2(4 + 5) = 18.",
  },
  {
    n: 3, type: "mc",
    question: "The solution of 3(x - 2) = 15 is:",
    choices: ["3", "5", "7", "9"], answer: "7",
    hints: [
      "Expand first: the 3 multiplies both x and -2. What is the expanded equation?",
      "3x - 6 = 15, so 3x = 21.",
      "x = 7. Verify: 3(7 - 2) = 3 x 5 = 15.",
    ],
    wrongFeedback: "Expand before solving: 3x - 6 = 15, so 3x = 21 and x = 7. Check: 3(7 - 2) = 15.",
  },
  {
    n: 4, type: "short",
    question: "Solve 5(2x - 1) = 35.",
    answer: "x = 4",
    hints: [
      "Expand carefully: what are the two products, 5 times 2x and 5 times (-1)?",
      "10x - 5 = 35. Add 5 to both sides: 10x = 40.",
      "x = 4. Verify: 5(2(4) - 1) = 5 x 7 = 35.",
    ],
    wrongFeedback: "Both products matter: 5 x 2x = 10x and 5 x (-1) = -5. Then 10x - 5 = 35 gives 10x = 40, so x = 4. Check: 5(2(4) - 1) = 35.",
  },
  {
    n: 5, type: "short",
    question: "A teacher buys 4 identical prize packs. Each pack contains one notebook costing n dollars and one pen costing $3. The total cost is $44. Find the cost of one notebook.",
    answer: "n = $8", accept: ["$8", "8 dollars", "n = 8"],
    hints: [
      "Each pack costs (n + 3) dollars and there are 4 packs - write the equation.",
      "4(n + 3) = 44. Package-first: divide both sides by 4, so n + 3 = 11.",
      "n = 8 dollars. Verify: 4(8 + 3) = 4 x 11 = 44.",
    ],
    wrongFeedback: "Model the pack: 4(n + 3) = 44. Divide both sides by 4 first: n + 3 = 11, so n = $8. Check: 4(8 + 3) = 44.",
  },
  {
    n: 6, type: "short",
    question: "Solve (1/3)(x + 9) = 6.",
    answer: "x = 9",
    hints: [
      "Dividing by 1/3 is multiplying by 3 - apply that to BOTH sides first.",
      "x + 9 = 18.",
      "x = 9. Verify: (1/3)(9 + 9) = (1/3)(18) = 6.",
    ],
    wrongFeedback: "Clear the fraction first: multiply both sides by 3 to get x + 9 = 18, so x = 9. Check: (1/3)(18) = 6.",
  },
  {
    n: 7, type: "short",
    question: "Solve -2(x + 1) = 10.",
    answer: "x = -6",
    hints: [
      "Expand: -2 multiplies both x and +1 - what is the sign of the second product?",
      "-2x - 2 = 10, so -2x = 12.",
      "x = -6. Verify: -2(-6 + 1) = -2 x (-5) = 10.",
    ],
    wrongFeedback: "The negative multiplier stamps both terms: -2x - 2 = 10, so -2x = 12 and x = -6. Check: -2(-6 + 1) = -2 x (-5) = 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia expands 3(x - 4) as 3x - 4, solves 3x - 4 = 18 to get 3x = 22 and x = 22/3, and moves on. Find her mistake and solve 3(x - 4) = 18 correctly.",
    answer: "x = 10", accept: ["Mia's expansion multiplied only the first term inside the parentheses - the 3 must also multiply the -4, giving 3x - 12. (Her answer fails the check: 3(22/3 - 4) = 3 x (10/3) = 10, not 18.) Correct: 3x - 12 = 18, so 3x = 30 and x = 10. Verification: 3(10 - 4) = 18.", "Mia forgot to multiply the -4 by 3; correct expansion is 3x - 12, giving x = 10"],
    hints: [
      "Test the expansion itself with a number: put x = 5 into 3(x - 4) and into Mia's 3x - 4. Are they equal?",
      "3(5 - 4) = 3, but 3(5) - 4 = 11 - not equal, so the expansion is wrong before any solving begins. The multiplier stamps every term: 3 x (-4) = -12.",
      "3x - 12 = 18, so 3x = 30 and x = 10. Verify: 3(6) = 18.",
    ],
    wrongFeedback: "The outside multiplier stamps every term inside the package - Mia stamped only the x and left the -4 untouched. Expand fully: 3x - 12 = 18, so 3x = 30 and x = 10. Her 22/3 fails the check; 3(10 - 4) = 18.",
  },
  {
    n: 9, type: "short",
    question: "Solve 2(3x + 1) = 20.",
    answer: "x = 3",
    hints: [
      "Expand: what are 2 times 3x and 2 times 1?",
      "6x + 2 = 20, so 6x = 18.",
      "x = 3. Verify: 2(3(3) + 1) = 2 x 10 = 20.",
    ],
    wrongFeedback: "Expand both products: 2 x 3x = 6x and 2 x 1 = 2, so 6x + 2 = 20, 6x = 18, and x = 3. Check: 2(3(3) + 1) = 20.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (2/3)(x - 3) = 8. It is given that substituting x = 15 gives (2/3)(15 - 3) = 8 on the left and 8 on the right.",
    answer: "x = 15", accept: ["x = 15. Multiply both sides by 3: 2(x - 3) = 24; divide both sides by 2: x - 3 = 12; add 3: x = 15. Verification: (2/3)(15 - 3) = (2/3)(12) = 24/3 = 8."],
    hints: [
      "Clear the fraction first: multiply both sides by the denominator 3.",
      "2(x - 3) = 24. Now package-first: divide by 2, so x - 3 = 12.",
      "x = 15. Verify in the ORIGINAL: (2/3)(12) = 8.",
    ],
    wrongFeedback: "Clear the fraction before you unwrap the package: multiply both sides by 3 to get 2(x - 3) = 24, then divide by 2: x - 3 = 12, so x = 15. Verify in the original: (2/3)(12) = 8.",
  },
];

// Lesson G8U05 L2 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U05L2_GOAL =
  "I can convert an equation with rational coefficients into an equivalent equation with integer coefficients by multiplying EVERY term by the LCM of the denominators (or by a power of 10 for decimals), then solve the integer equation and verify the solution in the original.";

export const G8U05L2_VOCAB = [
  { term: "Equivalent equation", def: "an equation with exactly the same solution as the original. Multiplying every term of an equation by the same non-zero number produces an equivalent equation." },
  { term: "Integer equation", def: "an equation whose coefficients (and constants) are all integers - the destination form of this lesson's conversions." },
  { term: "LCM of the denominators", def: "the least common multiple of all denominators in the equation; the smallest multiplier that clears every fraction at once." },
  { term: "Clearing fractions", def: "multiplying through so that every fractional coefficient becomes an integer." },
];

export const G8U05L2_TEACHING = {
  workedExample:
    "Solve (1/2)x + 3 = 5. (This is the curriculum's own example of an equivalent equation.) Step 1: The only denominator is 2, so the clearing multiplier is 2. Step 2: Multiply EVERY term by 2 - the x-term, the +3, and the 5: (1/2)x x 2 = x; 3 x 2 = 6; 5 x 2 = 10. The equivalent integer equation is x + 6 = 10. Step 3: Solve the integer equation: x = 4. Step 4: Verify in the ORIGINAL (the converted equation's answer must satisfy the original - that is what \"equivalent\" promises): (1/2)(4) + 3 = 2 + 3 = 5. Say it plainly: scaling a balance by the same factor on both pans changes nothing about what balances it. But the stamp must land on every term - a term that escapes the multiplier breaks the equivalence.",
  selfExplanation: {
    prompt: "Why must the +3 be multiplied by 2 as well, when it has no fraction in it?",
    choices: [
      "Because equivalence needs every term on both sides multiplied by the same number; skipping one changes the solution",
      "Because whole numbers are jealous",
      "Because every term must end up with the same denominator before solving",
    ],
    answer: "Because equivalence needs every term on both sides multiplied by the same number; skipping one changes the solution",
  },
  paired: "Convert and solve (1/3)x + 2 = 6 -> multiply by 3: x + 6 = 18, so x = 12 (check: (1/3)(12) + 2 = 4 + 2 = 6)",
  faded:
    "\"(1/4)x + 5 = 9, multiplied through by 4, becomes x + 20 = ___\" -> 36",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 6 }], label: "x + 6" },
      right: { groups: [{ count: 10 }], label: "10" },
      caption:
        "The converted equation on the balance: every term of (1/2)x + 3 = 5 was stamped by 2 — the x-term, the +3 and the 5 — and the integer equation x + 6 = 10 balances on the same x. Solve it here: x = 4, and the original agrees: (1/2)(4) + 3 = 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 6 }], label: "x + 6" },
      right: { groups: [{ count: 18 }], label: "18" },
      caption:
        "After the stamp: multiplying every term of (1/3)x + 2 = 6 by 3 gives x + 6 = 18 on the pans. The box alone balances 12 — and (1/3)(12) + 2 = 6 checks it in the original.",
    } satisfies VisualSpec,
  },
};

export const G8U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the equation (1/4)x + 2 = 7: state the clearing multiplier, and write the equivalent integer equation. (Do not solve it.)",
    answer: "x + 8 = 28", accept: ["Multiply every term by 4: x + 8 = 28", "Multiplier 4; x + 8 = 28"],
    hints: [
      "The only denominator is 4. What multiplier clears it?",
      "Multiply every term by 4: (1/4)x becomes x; 2 becomes 8; 7 becomes 28.",
      "x + 8 = 28.",
    ],
    wrongFeedback: "The multiplier stamps EVERY term, not just the fraction: (1/4)x x 4 = x, 2 x 4 = 8, 7 x 4 = 28. The integer equation is x + 8 = 28 - this item asks for the conversion only, not the solution.",
  },
  {
    n: 2, type: "short",
    question: "Solve (1/5)x + 3 = 6 by converting to an integer equation first.",
    answer: "x = 15",
    hints: [
      "Denominator 5: multiply every term by 5 - write the integer equation.",
      "x + 15 = 30, so x = 15.",
      "Verify in the ORIGINAL: (1/5)(15) + 3 = 3 + 3 = 6.",
    ],
    wrongFeedback: "Convert first: multiply every term by 5 to get x + 15 = 30, so x = 15. Check in the original: (1/5)(15) + 3 = 6.",
  },
  {
    n: 3, type: "mc",
    question: "Multiplying every term of (2/3)x - 1 = 5 by 3 gives:",
    choices: ["2x - 1 = 5", "2x - 3 = 15", "2x - 3 = 5", "6x - 3 = 15"], answer: "2x - 3 = 15",
    hints: [
      "Every term is multiplied by 3 - including the -1 and the 5. Work each one.",
      "(2/3)x x 3 = 2x; -1 x 3 = -3; 5 x 3 = 15.",
      "2x - 3 = 15. (The first option skipped two stamps; the third skipped the right side; the fourth stamped the x-term twice.)",
    ],
    wrongFeedback: "Every term gets stamped by 3 - including the -1 and the 5: (2/3)x x 3 = 2x, -1 x 3 = -3, 5 x 3 = 15. The result is 2x - 3 = 15.",
  },
  {
    n: 4, type: "short",
    question: "Solve (1/2)x + (1/3) = (5/6) by converting first.",
    answer: "x = 1",
    hints: [
      "Denominators 2, 3, 6 - what is their LCM?",
      "Multiply every term by 6: 3x + 2 = 5. Then 3x = 3.",
      "x = 1. Verify: (1/2)(1) + (1/3) = 3/6 + 2/6 = 5/6.",
    ],
    wrongFeedback: "Use the LCM 6 and stamp all three terms: 3x + 2 = 5, so 3x = 3 and x = 1. Check: 1/2 + 1/3 = 5/6.",
  },
  {
    n: 5, type: "short",
    question: "Half of a number plus a third of the same number is 10. Find the number.",
    answer: "12", accept: ["n = 12"],
    hints: [
      "Let n be the number. Both fractions are taken of the SAME n - write the equation.",
      "(1/2)n + (1/3)n = 10. Multiply through by 6: 3n + 2n = 60.",
      "5n = 60, so n = 12. Verify: (1/2)(12) + (1/3)(12) = 6 + 4 = 10.",
    ],
    wrongFeedback: "Both fractions are of the SAME number: (1/2)n + (1/3)n = 10. Convert (multiply by 6): 5n = 60, so n = 12. Check: 6 + 4 = 10.",
  },
  {
    n: 6, type: "short",
    question: "Solve 0.2x + 1 = 2.6 by converting to an integer equation.",
    answer: "x = 8",
    hints: [
      "Tenths become integers when multiplied by what power of 10?",
      "Multiply by 10: 2x + 10 = 26. Subtract 10: 2x = 16.",
      "x = 8. Verify: 0.2(8) + 1 = 1.6 + 1 = 2.6.",
    ],
    wrongFeedback: "Tenths clear with x10: 2x + 10 = 26, so 2x = 16 and x = 8. Check: 0.2(8) + 1 = 2.6.",
  },
  {
    n: 7, type: "short",
    question: "Solve (5/6)x - (1/3) = (1/2) by converting first.",
    answer: "x = 1",
    hints: [
      "Denominators 6, 3, 2: their LCM is 6. Stamp every term.",
      "5x - 2 = 3. Add 2 to both sides: 5x = 5.",
      "x = 1. Verify: (5/6)(1) - (1/3) = 5/6 - 2/6 = 3/6 = 1/2.",
    ],
    wrongFeedback: "LCM 6 stamps every term: 5x - 2 = 3, so 5x = 5 and x = 1. Check: 5/6 - 1/3 = 1/2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom converts (1/2)x + 3 = 7 by \"multiplying the fraction part by 2,\" writes x + 3 = 7, and solves x = 4. Find his mistake, do the conversion correctly, and solve the equation.",
    answer: "x = 8", accept: ["Tom multiplied only the fractional term; the +3 and the 7 escaped the multiplier, so his new equation is NOT equivalent to the original (his answer fails the check: (1/2)(4) + 3 = 5, not 7). Correct conversion - every term x2: x + 6 = 14, so x = 8. Verification: (1/2)(8) + 3 = 4 + 3 = 7.", "Tom multiplied only the fraction term; correct conversion gives x + 6 = 14, so x = 8"],
    hints: [
      "Test Tom's answer in the original equation: what is (1/2)(4) + 3?",
      "It equals 5, not 7 - the conversion broke equivalence. Equivalence requires the same multiplier on EVERY term of both sides.",
      "Multiply everything by 2: x + 6 = 14, so x = 8. Verify: (1/2)(8) + 3 = 7.",
    ],
    wrongFeedback: "The multiplier must land on every term. Tom stamped only the fraction, so his new equation is not equivalent to the original - his x = 4 gives 5, not 7, in the original. Stamp all three terms by 2: x + 6 = 14, so x = 8.",
  },
  {
    n: 9, type: "short",
    question: "Solve (2/5)x + (3/10) = (9/10) by converting first.",
    answer: "x = 3/2", accept: ["x = 1.5", "3/2"],
    hints: [
      "Denominators 5 and 10: the LCM multiplier is 10. Stamp every term.",
      "4x + 3 = 9, so 4x = 6. The answer need not be a whole number - divide: 6/4 and simplify.",
      "x = 3/2. Verify: (2/5)(3/2) + (3/10) = 3/5 + 3/10 = 6/10 + 3/10 = 9/10.",
    ],
    wrongFeedback: "A fractional answer is allowed. Convert (multiply by 10): 4x + 3 = 9, so 4x = 6 and x = 3/2. Check: (2/5)(3/2) + 3/10 = 9/10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (3/4)x - (1/2) = (7/4) by converting to an integer equation. It is given that substituting x = 3 gives (3/4)(3) - (1/2) = 7/4 on the left and 7/4 on the right.",
    answer: "x = 3", accept: ["x = 3. Conversion (x4): 3x - 2 = 7; then 3x = 9, so x = 3. Verification: (3/4)(3) - (1/2) = 9/4 - 2/4 = 7/4."],
    hints: [
      "Every denominator (4, 2, 4) divides into 4 - the multiplier is 4. Stamp every term, including the (7/4) on the right.",
      "3x - 2 = 7, so 3x = 9.",
      "x = 3. Verify in the ORIGINAL using common denominators: 9/4 - 2/4 = 7/4.",
    ],
    wrongFeedback: "Denominators 4, 2, 4 - the clearing multiplier is 4, and it stamps every term, including the 7/4 on the right. Converted: 3x - 2 = 7, so 3x = 9 and x = 3. Verify in the original: 9/4 - 2/4 = 7/4.",
  },
];

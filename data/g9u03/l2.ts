// Lesson G9U03 L2 - transcribed from curriculum/content/G9U03-polynomials.md
import type { PracticeItem } from "../u04";

export const G9U03L2_GOAL =
  "I can add polynomials by combining like terms, and subtract polynomials by adding the additive inverse - flipping every sign in the polynomial being subtracted.";

export const G9U03L2_VOCAB = [
  { term: "Combine like terms", def: "add the coefficients of like terms (same variable, same degree) and keep the variable part unchanged: 3x^2 + x^2 = 4x^2, never 4x^4." },
  { term: "Additive inverse", def: "the polynomial with every sign flipped: the additive inverse of 2x^2 + 3x - 5 is -2x^2 - 3x + 5. A polynomial plus its additive inverse is 0." },
  { term: "Simplify", def: "write a polynomial with all like terms combined, in descending order (the canonical form for this unit)." },
];

export const G9U03L2_TEACHING = {
  workedExample:
    "Simplify (3x^2 + 2x - 5) + (x^2 - 4x + 1). Step 1: Addition means the brackets come off unchanged: 3x^2 + 2x - 5 + x^2 - 4x + 1. Step 2: Group like terms: x^2 terms: 3x^2 + x^2. x terms: 2x - 4x. Constants: -5 + 1. Step 3: Combine each group by adding coefficients: 4x^2; -2x; -4. Result: 4x^2 - 2x - 4. Say it plainly: combining like terms changes only the coefficient. The variable part - x^2 stays x^2 - is untouched.",
  selfExplanation: {
    prompt: "In the sum above, why can 3x^2 and x^2 be combined, but 2x and -5 cannot?",
    choices: [
      "3x^2 and x^2 share the same variable part; 2x and -5 have different parts, so they are not like terms",
      "Because x^2 terms are always added first in the order of operations",
      "Because any two terms can combine if you add their coefficients and keep both variable parts",
    ],
    answer: "3x^2 and x^2 share the same variable part; 2x and -5 have different parts, so they are not like terms",
  },
  paired: "Simplify (5x^2 - 3x + 2) + (2x^2 + 6x - 8). -> 7x^2 + 3x - 6 (5x^2 + 2x^2 = 7x^2; -3x + 6x = 3x; 2 - 8 = -6)",
  faded:
    "\"(4x^2 + x - 7) + (___ + 2x + 3) = 6x^2 + 3x - 4. What is the missing term?\" -> 2x^2 (the x^2 group must total 6x^2, and 4x^2 + 2x^2 = 6x^2; check the rest: x + 2x = 3x, -7 + 3 = -4)",
};

export const G9U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify (2x^2 + 3x - 1) + (4x^2 - x + 5).",
    answer: "6x^2 + 2x + 4",
    hints: [
      "Addition: brackets come off unchanged - then sort the six terms into three like-term groups.",
      "Groups: (2x^2, 4x^2), (3x, -x), (-1, 5).",
      "Group sums: x^2 group 6x^2; x group 3x - x = 2x; constants -1 + 5 = 4. Write the three group sums in descending order.",
    ],
    wrongFeedback:
      "Combine like terms column by column: 2x^2 + 4x^2 = 6x^2; 3x - x = 2x; -1 + 5 = 4. Result: 6x^2 + 2x + 4.",
  },
  {
    n: 2, type: "short",
    question: "Simplify (5x^2 - 2x + 7) + (-x^2 + 6x - 3).",
    answer: "4x^2 + 4x + 4",
    hints: [
      "The second polynomial starts with -x^2 - addition does not flip it. Group and combine.",
      "Groups: (5x^2, -x^2), (-2x, 6x), (7, -3).",
      "Group sums: 4x^2; 4x; 4. Assemble in descending order.",
    ],
    wrongFeedback:
      "Add term by term: 5x^2 - x^2 = 4x^2; -2x + 6x = 4x; 7 - 3 = 4. Result: 4x^2 + 4x + 4. Watch the signs on the second polynomial's terms.",
  },
  {
    n: 3, type: "mc",
    question: "(3x^2 + 4x) + (2x^2 - 4x + 9) equals:",
    choices: ["5x^2 + 9", "5x^2 + 8x + 9", "5x^4 + 9", "6x^2 + 9"], answer: "5x^2 + 9",
    hints: [
      "Combine each group separately - pay attention to what the x group does.",
      "x^2 group: 3x^2 + 2x^2 = 5x^2. x group: 4x - 4x = 0 - the x terms cancel completely. Constant: 9.",
      "Two pieces survive: a 5x^2 term and the constant 9. Find the option with exactly those two pieces (5x^4 added the exponents - combining never does that).",
    ],
    wrongFeedback:
      "The x-terms cancel: 4x - 4x = 0, so no x-term survives. 3x^2 + 2x^2 = 5x^2 and the constant is 9: 5x^2 + 9.",
  },
  {
    n: 4, type: "short",
    question: "Simplify (8x^2 + 3x - 2) - (3x^2 + x - 6).",
    answer: "5x^2 + 2x + 4",
    hints: [
      "First move in any polynomial subtraction: flip every sign in the second bracket, then combine.",
      "After the flip: 8x^2 + 3x - 2 - 3x^2 - x + 6. Note -(-6) = +6.",
      "Group sums: 5x^2; 3x - x = 2x; -2 + 6 = 4. Assemble in descending order.",
    ],
    wrongFeedback:
      "Subtraction flips every sign in the second bracket first: -(3x^2 + x - 6) = -3x^2 - x + 6. Then 8x^2 - 3x^2 = 5x^2, 3x - x = 2x, -2 + 6 = 4: 5x^2 + 2x + 4.",
  },
  {
    n: 5, type: "short",
    question: "Simplify (4x^2 - 5x + 1) - (6x^2 - 2x + 8).",
    answer: "-2x^2 - 3x - 7",
    hints: [
      "Flip the second bracket first: it becomes -6x^2 + 2x - 8. Then combine group by group.",
      "Watch the x group: -5x + 2x - subtracting a negative term reduced the debt, it did not add to it.",
      "Group sums: 4x^2 - 6x^2 = -2x^2; -5x + 2x = -3x; 1 - 8 = -7. Assemble, keeping the leading negative sign.",
    ],
    wrongFeedback:
      "Flip the whole second bracket: -(6x^2 - 2x + 8) = -6x^2 + 2x - 8. Then 4x^2 - 6x^2 = -2x^2, -5x + 2x = -3x, 1 - 8 = -7: -2x^2 - 3x - 7.",
  },
  {
    n: 6, type: "short",
    question: "The perimeter of a triangle is 9x + 4. Two of its sides measure 2x + 1 and 3x - 2. What is the length of the third side?",
    answer: "4x + 5",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", sideLabels: ["2x + 1", "?", "3x − 2"], label: "triangle — perimeter 9x + 4" }],
      caption:
        "The triangle from the question: two sides are labelled 2x + 1 and 3x − 2, the third side is the ? side, and the walk around all three totals the perimeter, 9x + 4. The drawing is not to scale — the labels carry the measures. Find the ? side by subtracting the two known sides from the perimeter.",
    },
    hints: [
      "Third side = perimeter - (the two known sides). Set that subtraction up with brackets around the known sides.",
      "(9x + 4) - (2x + 1) - (3x - 2): flip in stages - subtract (2x + 1) first, then subtract (3x - 2), where the -2 flips to +2.",
      "x terms: 9x - 2x - 3x = 4x. Constants: 4 - 1 + 2 = 5. Combine the two pieces.",
    ],
    wrongFeedback:
      "Third side = perimeter - the two known sides: (9x + 4) - (2x + 1) - (3x - 2) = 9x + 4 - 2x - 1 - 3x + 2 = 4x + 5. The -2 flips to +2 when subtracted.",
  },
  {
    n: 7, type: "short",
    question: "Simplify (x^2 + 7x - 3) + (2x - 7) - (x^2 + x).",
    answer: "8x - 10",
    hints: [
      "Treat the three brackets one at a time: first two come off unchanged (addition); the third flips every sign.",
      "After the flip: x^2 + 7x - 3 + 2x - 7 - x^2 - x. The x^2 terms cancel exactly.",
      "Survivors: x group 7x + 2x - x = 8x; constants -3 - 7 = -10. Assemble the two survivors.",
    ],
    wrongFeedback:
      "Work left to right, flipping the subtracted bracket: (x^2 + 7x - 3) + (2x - 7) = x^2 + 9x - 10; subtract (x^2 + x): the x^2 terms cancel and 9x - x = 8x, giving 8x - 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina computes (5x^2 - 3x + 2) - (2x^2 - 3x + 1) and gets 3x^2 - 6x + 1. Find her mistake and give the correct answer.",
    answer: "3x^2 + 1",
    accept: ["3x^2 + 1"],
    hints: [
      "Check only the x group of Mina's work: she had -3x in the first bracket and -3x in the second. What should subtracting -3x do?",
      "Flip first: the second bracket becomes -2x^2 + 3x - 1. Now the x group reads -3x + 3x.",
      "-3x + 3x = 0, x^2 group 3x^2, constants 2 - 1 = 1. State Mina's error (the un-flipped -3x) and assemble the corrected pieces.",
    ],
    wrongFeedback:
      "Subtracting -3x means adding 3x. -3x - (-3x) = -3x + 3x = 0 - the terms cancel.",
  },
  {
    n: 9, type: "mc",
    question: "(6x^2 - x + 3) - (6x^2 - x - 3) equals:",
    choices: ["0", "6", "12x^2 - 2x", "-6"], answer: "6",
    hints: [
      "Flip the second bracket, then see what survives - the two polynomials are almost identical.",
      "After the flip: 6x^2 - x + 3 - 6x^2 + x + 3. The x^2 terms cancel and the x terms cancel.",
      "Only the constants remain: 3 + 3. That single number is the answer (0 is the trap: identical-looking brackets, but the constants differ in sign, so they add instead of cancelling).",
    ],
    wrongFeedback:
      "Everything except the constants cancels: 6x^2 - 6x^2 = 0 and -x - (-x) = 0, while 3 - (-3) = 6. The difference is just 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "One polynomial is 4x^2 - 2x + 9. The sum of this polynomial and another polynomial is 7x^2 + 3x + 2. What is the other polynomial?",
    answer: "3x^2 + 5x - 7",
    hints: [
      "\"Other = sum - known.\" Set up (7x^2 + 3x + 2) - (4x^2 - 2x + 9) - a subtraction, so the flip applies.",
      "After the flip: 7x^2 + 3x + 2 - 4x^2 + 2x - 9. Mind the x group: 3x - (-2x) = 3x + 2x.",
      "Group sums: 3x^2; 5x; 2 - 9 = -7. Assemble in descending order - then check by adding your answer to 4x^2 - 2x + 9 to recover 7x^2 + 3x + 2.",
    ],
    wrongFeedback:
      "Other = sum - known, and subtraction flips every sign: (7x^2 + 3x + 2) - (4x^2 - 2x + 9) = 3x^2 + 5x - 7. Check by adding your answer back to 4x^2 - 2x + 9.",
  },
];

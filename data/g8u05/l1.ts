// Lesson G8U05 L1 - transcribed from curriculum/content/G8U05-linear-equations.md
import type { PracticeItem } from "../u04";

export const G8U05L1_GOAL =
  "I can solve equations whose coefficients are fractions or decimals - like (2/3)x = 12 or 0.4x = 12 - by undoing with inverse operations, and verify every solution by substitution.";

export const G8U05L1_VOCAB = [
  { term: "Rational coefficient", def: "a coefficient that is a rational number: a fraction like 2/3, or a decimal like 0.4, multiplying the variable." },
  { term: "Reciprocal", def: "the flipped fraction: the reciprocal of 2/3 is 3/2. A number times its reciprocal is 1 - which is exactly why reciprocals undo fraction coefficients." },
  { term: "Inverse operation", def: "the operation that undoes another (review from Grade 7): multiplying by 2/3 is undone by multiplying by 3/2." },
  { term: "Verify by substitution", def: "replace the variable with your answer in the ORIGINAL equation and check that the two sides are equal (review from Grade 7; mandatory in this unit)." },
];

export const G8U05L1_TEACHING = {
  workedExample:
    "Solve (2/3)x = 12. Step 1: Read the forward story: x was multiplied by 2/3. One arrow only. Step 2: Undo it with the reciprocal: multiply BOTH sides by 3/2. On the left, (3/2) x (2/3) = 1, so x stands alone. Step 3: On the right: 12 x (3/2) = 36/2 = 18. So x = 18. Step 4: Verify in the original: (2/3)(18) = 36/3 = 12. Say it plainly: a fraction coefficient is undone by its reciprocal, because a number times its reciprocal is exactly 1 - the coefficient vanishes, the balance survives. An equally legal route: multiply both sides by the denominator first ((2/3)x x 3 = 2x = 36), then divide by the numerator (x = 18). Same destination; L2 turns that route into a system.",
  selfExplanation: {
    prompt: "Why does multiplying (2/3)x by 3/2 leave just x?",
    choices: [
      "Because (3/2) x (2/3) = 1, and 1 multiplied by x is x",
      "Because 3/2 is bigger than 2/3",
    ],
    answer: "Because (3/2) x (2/3) = 1, and 1 multiplied by x is x",
  },
  paired: "Solve (1/4)x = 9 -> x = 36 (multiply both sides by 4; check: (1/4)(36) = 9)",
  faded:
    "\"(3/5)x = 15: multiply both sides by the reciprocal 5/3, so x = 15 x (5/3) = ___\" -> 25",
};

export const G8U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve (1/3)x = 7.",
    answer: "x = 21",
    hints: [
      "(1/3)x means one third of x. What operation undoes taking a third?",
      "Multiply both sides by 3 - the reciprocal of 1/3.",
      "x = 7 x 3 = 21. Verify: (1/3)(21) = 7.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Solve (4/5)x = 20.",
    answer: "x = 25",
    hints: [
      "Clear the fraction by multiplying both sides by the denominator 5 - what equation do you get?",
      "4x = 100. Now divide both sides by 4.",
      "x = 25. Verify: (4/5)(25) = 100/5 = 20.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "The solution of (3/2)x = 9 is:",
    choices: ["3", "6", "13.5", "27"], answer: "6",
    hints: [
      "Multiply both sides by 2 to clear the denominator - what equation results?",
      "3x = 18. Divide both sides by 3.",
      "x = 6. Verify: (3/2)(6) = 18/2 = 9. (13.5 is 9 x (3/2) - multiplying by the coefficient instead of its reciprocal; 27 is 9 x 3.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve 0.4x = 12.",
    answer: "x = 30",
    hints: [
      "0.4 is 2/5 in fraction clothing - or divide both sides by 0.4 directly. Either way, what is 12 / 0.4?",
      "Dividing by 0.4 is multiplying by 10/4: 12 x 10 = 120, and 120 / 4 = 30.",
      "x = 30. Verify: 0.4 x 30 = 12.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A rope is cut so that (2/3) of its full length measures 14 m. How long is the whole rope?",
    answer: "21 m", accept: ["L = 21 m", "21 metres"],
    hints: [
      "Let L be the full length in metres. Write the equation the sentence gives you.",
      "(2/3)L = 14. Multiply both sides by 3: 2L = 42.",
      "L = 21 m. Verify: (2/3)(21) = 42/3 = 14.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Solve x/6 = -4.",
    answer: "x = -24",
    hints: [
      "x/6 is x multiplied by 1/6. What undoes that?",
      "Multiply both sides by 6, keeping the sign: -4 x 6.",
      "x = -24. Verify: -24/6 = -4.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve (5/6)x + 1 = 11.",
    answer: "x = 12",
    hints: [
      "Reverse order: which is undone first, the +1 or the x(5/6)?",
      "Subtract 1 from both sides: (5/6)x = 10. Then multiply both sides by 6: 5x = 60.",
      "x = 12. Verify: (5/6)(12) + 1 = 10 + 1 = 11.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa solves (2/3)x = 12 by multiplying both sides by 2/3 again. She gets (4/9)x = 8, stares at it, and declares that the equation \"can't be undone.\" Find her mistake and solve the equation correctly.",
    answer: "x = 18", accept: ["Rosa multiplied by the coefficient itself instead of its reciprocal; multiplying by 2/3 again makes the coefficient smaller, never 1, so x is never freed. Correct: multiply both sides by the reciprocal 3/2: x = 12 x (3/2) = 18. Verification: (2/3)(18) = 12.", "Rosa should have multiplied by the reciprocal 3/2, giving x = 18"],
    hints: [
      "What must the coefficient become for x to stand alone - and what does (2/3) x (2/3) actually give?",
      "The coefficient must become 1. (2/3) x (2/3) = 4/9, not 1. The multiplier that produces 1 from 2/3 is its reciprocal, 3/2.",
      "x = 12 x (3/2) = 18. Verify: (2/3)(18) = 36/3 = 12.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Three quarters of the students in a class ride the bus - that is (3/4) of the class, and it is 18 students. How many students are in the class?",
    answer: "24 students", accept: ["24", "c = 24"],
    hints: [
      "Write the equation with c for the class size.",
      "(3/4)c = 18. Multiply both sides by 4: 3c = 72.",
      "c = 24. Verify: (3/4)(24) = 72/4 = 18.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve (3/5)x - 4 = 8 and verify your solution by substitution.",
    answer: "x = 20", accept: ["x = 20. Add 4 to both sides: (3/5)x = 12; multiply both sides by 5: 3x = 60; divide by 3: x = 20. Verification: (3/5)(20) - 4 = 12 - 4 = 8."],
    hints: [
      "Plan the reverse-order undo before computing: which arrow comes off first?",
      "Add 4: (3/5)x = 12. Clear the fraction by multiplying by 5: 3x = 60.",
      "x = 20. Verify in the ORIGINAL: (3/5)(20) - 4 = 12 - 4 = 8 - both sides match.",
    ],
  },
];

// Lesson G5U08 L1 - transcribed from curriculum/content/G5U08-expressions-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U08L1_GOAL =
  "I can read and write algebraic expressions with one or two terms - using coefficient form like 3n and fraction form like n/4 - and evaluate an expression by substituting a number for the variable.";

export const G5U08L1_VOCAB = [
  { term: "Variable", def: "a letter that stands for a specific unknown value, like n or k. The letter can be replaced by a number." },
  { term: "Algebraic expression", def: "a mathematical phrase that includes a variable, like 4n or 3n + 2. It has no equals sign." },
  { term: "Term", def: "one part of an expression: a product with a variable (4n), a quotient with a variable (n/4), or a plain number (2) each count as one term." },
  { term: "Coefficient", def: "the number multiplied by the variable in a term: in 4n, the coefficient is 4." },
];

export const G5U08L1_TEACHING = {
  workedExample:
    "Start with repeated addition: n + n + n + n. Step 1: The same variable added 4 times is 4 groups of n - a product. Step 2: Write it in coefficient form, with NO multiplication sign: 4n. Read it as \"4 times n\" or \"4 groups of n.\" Step 3: Evaluate by substitution. When n = 5: 4n = 4 x 5 = 20. A quotient term works the same way, written as a fraction: n/4 means n divided by 4. When n = 20: n/4 = 20 / 4 = 5. Arrow view, in words: n -> (x4) -> 4n. Substituting runs the arrow forward with a real number.",
  selfExplanation: {
    prompt: "In 4n, why is there no multiplication sign, and what does the 4 tell you?",
    choices: [
      "The letter stands for a number you do not know yet - a value, not a label for an object",
      "Because 4n means 4 next to n, like the number 4n is forty-something",
      "Because writing 4 x n would make the x look like another letter",
    ],
    answer: "The letter stands for a number you do not know yet - a value, not a label for an object",
  },
  paired: "Write k + k + k in coefficient form, then evaluate it when k = 6 -> 3k; 3 x 6 = 18",
  faded:
    "\"When m = 12, m/3 = 12 / 3 = ___\" -> 4",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid", rows: 4, cols: 5,
      caption:
        "4 groups of n, with n = 5 substituted: 4 rows of 5 counters — 4n = 4 × 5 = 20. The quotient term runs the same way: n/4 with n = 20 is 20 / 4 = 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid", rows: 3, cols: 6,
      caption:
        "k + k + k is 3 groups of k; with k = 6 that is 3 rows of 6 — 3k = 3 × 6 = 18.",
    } satisfies VisualSpec,
  },
};

export const G5U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write n + n + n in coefficient form.",
    answer: "3n",
    hints: [
      "How many times is n added?",
      "Picture 3 separate groups, each holding n counters: the total is 3 groups of n.",
      "Write the count of groups directly in front of n, with no operation sign between them.",
    ],
    wrongFeedback:
      "Count the groups of n: there are 3. Coefficient form writes the count in front of the letter, with no sign.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 5k when k = 3.",
    answer: "15",
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 3,
      caption:
        "5k with k = 3 substituted: 5 groups of 3 counters. The coefficient multiplies — count the counters in the 5 groups.",
    },
    hints: [
      "What operation hides inside 5k?",
      "Arrow: k -> (x5) -> 5k. Run the arrow forward with k = 3.",
      "Compute 5 x 3 (the product of the coefficient and the substituted value).",
    ],
    wrongFeedback:
      "5k means 5 x k. Substitute: 5 x 3 = 15.",
  },
  {
    n: 3, type: "short",
    question: "Evaluate n/4 when n = 28.",
    answer: "7",
    visual: {
      kind: "fraction",
      bars: [{ label: "1/4 of 28", parts: 4, shaded: 1 }],
      caption:
        "The whole bar is 28, split into 4 equal parts. n/4 asks for ONE of those parts — the shaded part.",
    },
    hints: [
      "What operation does the fraction bar show in n/4?",
      "Arrow: n -> (/4) -> n/4. Substitute n = 28 and run it.",
      "Compute 28 / 4.",
    ],
    wrongFeedback:
      "n/4 means n divided by 4. Substitute: 28 / 4 = 7.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate 2m + 3 when m = 6.",
    answer: "15",
    visual: {
      kind: "array",
      layout: "groups", clusters: [{ dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "a", count: 6 }] }, { dots: [{ tone: "b", count: 3 }] }], joiner: "+",
      caption:
        "2m + 3 with m = 6 substituted: two groups of 6 first, then the fixed group of 3. Evaluate the product part before adding the constant part.",
    },
    hints: [
      "Which operation do you do first - the product or the addition?",
      "Two-part bar: the 2m part first (2 groups of 6), then the fixed +3 part.",
      "Compute 2 x 6, then add 3 to that result.",
    ],
    wrongFeedback:
      "Multiply first: 2 x 6 = 12. Then add the constant term: 12 + 3 = 15.",
  },
  {
    n: 5, type: "mc",
    question: "Which expression means \"a number increased by 7\"?",
    choices: ["7n", "n + 7", "n/7", "7 - n"], answer: "n + 7",
    hints: [
      "What does \"increased by\" do to a number - multiply it, divide it, or add to it?",
      "Test A with n = 10: 7n = 70, but \"a number increased by 7\" starting from 10 gives 17.",
      "The answer is the option that adds 7 to n.",
    ],
    wrongFeedback:
      "A) is 7 groups of the number; C) divides it by 7. \"Increased by 7\" adds 7 on.",
  },
  {
    n: 6, type: "mc",
    question: "Evaluate 3x - 2 when x = 5.",
    choices: ["13", "17", "3", "45"], answer: "13",
    hints: [
      "Substitute first: what does the expression become with x = 5 written in?",
      "Multiply 3 x 5 before touching the -2; the constant is subtracted last.",
      "Compute 15 - 2.",
    ],
    wrongFeedback:
      "3 x 5 = 15 first, then subtract the constant: 15 - 2 = 13. B) added instead of subtracting.",
  },
  {
    n: 7, type: "short",
    question: "Write an algebraic expression for: \"double a number, then add 5.\" Use the variable n.",
    answer: "2n + 5",
    hints: [
      "\"Double\" names which operation, and how is it written with a variable?",
      "Build it in two pieces: first the product term for doubling, then the constant term for \"add 5.\"",
      "Write (coefficient)(n) + (the added number).",
    ],
    wrongFeedback:
      "\"Double\" is the product term 2n. \"Then add 5\" is the constant term. Two terms, in that order.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi says: \"4n when n = 3 equals 43, because 4n means 4 beside 3.\" Find Ravi's error and evaluate 4n correctly.",
    answer: "12", accept: ["Error: 4n is a product, not digits placed side by side. 4n = 4 x 3 = 12."],
    visual: {
      kind: "array",
      layout: "grid", rows: 4, cols: 3,
      caption:
        "Ravi's claim, tested with counters: 4 groups of 3. Count every counter — a coefficient MULTIPLIES the substituted value; it does not sit beside it as a tens digit.",
    },
    hints: [
      "Test Ravi's claim: is 4 groups of 3 the same as the number forty-three? Count 4 groups of 3 counters.",
      "Coefficient form means multiplication. Ravi read it as place value - digits side by side.",
      "The correct evaluation is 4 x 3; compute that product.",
    ],
    wrongFeedback:
      "A coefficient is a multiplier, not a place-value neighbour. 4 x 3, not forty-three.",
  },
  {
    n: 9, type: "short",
    question: "Evaluate t/2 + 1 when t = 10.",
    answer: "6",
    hints: [
      "Which term do you evaluate first, the quotient or the +1?",
      "Arrow: t -> (/2) -> t/2, then +1. Substitute t = 10 at the start of the arrows.",
      "Compute 10 / 2, then add 1.",
    ],
    wrongFeedback:
      "Quotient first: 10 / 2 = 5. Then add the constant: 5 + 1 = 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Evaluate 6a - 4 when a = 4. A substitution step writes the number in place of the letter - 6(4) - 4 - before the value is worked out.",
    answer: "20", accept: ["6(4) - 4 = 24 - 4 = 20", "6 x 4 - 4 = 20"],
    hints: [
      "Write the substitution line first: what replaces a?",
      "Multiply the coefficient by 4 before subtracting the constant - order of operations.",
      "Compute 6 x 4, then subtract 4 from that result.",
    ],
    wrongFeedback:
      "Substitution first protects you: replace a with 4, multiply (6 x 4 = 24), then subtract 4 - 20. If your answer came from 6 x 4 - 4 in a different order, rebuild it in that order and compare.",
  },
];

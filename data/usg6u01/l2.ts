// Lesson USG6U01 L2 - US G6 6.NS.A.1 computing quotients of fractions
import type { PracticeItem } from "../u04";
import type { USG6U01LessonData } from "./index";

export const USG6U01L2_GOAL =
  "I can divide fractions by fractions using the reciprocal, explain why that method counts the groups in the model, and check my quotient by multiplying back.";

export const USG6U01L2_VOCAB = [
  { term: "Reciprocal", def: "the fraction flipped over: the reciprocal of 4/5 is 5/4. A number times its reciprocal is 1." },
  { term: "Invert", def: "to swap the numerator and denominator of a fraction." },
  { term: "Quotient", def: "the result of a division." },
];

const MODEL = {
  kind: "fraction" as const,
  bars: [
    { label: "2/3", parts: 3, shaded: 2 },
    { label: "4/5", parts: 5, shaded: 4 },
  ],
  caption: "Dividing 2/3 by 4/5 asks how many groups of 4/5 fit in 2/3. The reciprocal method counts those groups: 2/3 x 5/4 = 5/6 of one group.",
};

export const USG6U01L2_TEACHING: USG6U01LessonData["teaching"] = {
  workedExample:
    "Compute 2/3 / (4/5). In the model this asks how many groups of 4/5 fit in 2/3 - less than one whole group, so expect an answer below 1 group but close to it. Step 1 (use the reciprocal of the divisor): dividing by 4/5 is the same as multiplying by 5/4, because 5/4 is the number of 4/5-sized pieces in each whole scaled back up - the reciprocal undoes the divisor. Step 2 (multiply): 2/3 x 5/4 = 10/12 = 5/6. Step 3 (verify by multiplying back): quotient x divisor should rebuild the dividend: 5/6 x 4/5 = 20/30 = 2/3. It does, so 2/3 / (4/5) = 5/6. Never flip the first fraction: only the divisor is inverted.",
  selfExplanation: {
    prompt: "We multiply by the reciprocal of the divisor because...",
    choices: [
      "It counts how many divisor-size groups fit",
      "Flipping any fraction in a problem always gives the right answer in every situation",
      "Division is impossible with fractions, so every division problem must secretly be changed into addition instead",
    ],
    answer: "It counts how many divisor-size groups fit",
  },
  paired:
    "Compute 3/5 / (3/10), and check by multiplying back. -> Flip the divisor: 3/5 x 10/3 = 30/15 = 2. Check: 2 x 3/10 = 6/10 = 3/5, the dividend. So the quotient is 2.",
  faded:
    "\"Compute 5/8 / (1/4): flip the divisor 1/4 to ___, multiply 5/8 x ___ = ___, then simplify.\" -> 4/1; 4/1; 5/2 = 2 1/2",
  visuals: {
    workedExample: MODEL,
  },
};

export const USG6U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute: 3/4 / (1/2)",
    answer: "1 1/2", accept: ["3/2", "1.5"],
    hints: [
      "Flip the divisor 1/2 to 2/1, then multiply.",
      "3/4 x 2 = 6/4.",
      "Simplify 6/4 and write it as a mixed number.",
    ],
    wrongFeedback:
      "Flip only the divisor: 3/4 x 2/1 = 6/4 = 3/2 = 1 1/2. Check by multiplying back: 1 1/2 x 1/2 = 3/4, the dividend.",
  },
  {
    n: 2, type: "short",
    question: "Compute: 4/5 / (2/3)",
    answer: "1 1/5", accept: ["6/5", "1.2"],
    hints: [
      "Flip the divisor 2/3 to 3/2, then multiply.",
      "4/5 x 3/2 = 12/10.",
      "Simplify 12/10 to lowest terms, then write it as a mixed number.",
    ],
    wrongFeedback:
      "4/5 x 3/2 = 12/10 = 6/5 = 1 1/5. Check: 6/5 x 2/3 = 12/15 = 4/5. If you flipped the first fraction instead, the check would fail.",
  },
  {
    n: 3, type: "short",
    question: "Compute: 5/6 / (5/12)",
    answer: "2", accept: ["2 groups"],
    hints: [
      "Flip the divisor 5/12 to 12/5, then multiply.",
      "5/6 x 12/5 - the 5s cancel.",
      "6 and 12 share a factor: simplify before or after multiplying.",
    ],
    wrongFeedback:
      "5/6 x 12/5 = 60/30 = 2. Check: 2 x 5/12 = 10/12 = 5/6, the dividend. The quotient is a whole number here because 5/12 fits into 5/6 exactly twice.",
  },
  {
    n: 4, type: "short",
    question: "Compute: 7/8 / (7/16)",
    answer: "2", accept: ["2 groups"],
    hints: [
      "Flip the divisor 7/16 to 16/7, then multiply.",
      "7/8 x 16/7 - the 7s cancel.",
      "16 / 8 gives the quotient.",
    ],
    wrongFeedback:
      "7/8 x 16/7 = 16/8 = 2. Check: 2 x 7/16 = 14/16 = 7/8. Notice 7/16 is exactly half of 7/8, so it must fit exactly twice.",
  },
  {
    n: 5, type: "mc",
    question: "Compute: 3/5 / (3/10)",
    choices: ["9/50", "1/2", "2", "6/15"], answer: "2",
    hints: [
      "Flip the divisor 3/10 to 10/3, then multiply.",
      "3/5 x 10/3 = 30/15.",
      "Simplify 30/15.",
    ],
    wrongFeedback:
      "3/5 x 10/3 = 30/15 = 2. The choice 9/50 comes from multiplying straight across without flipping the divisor - that computes a product, not a quotient.",
  },
  {
    n: 6, type: "short",
    question: "Compute: 2/9 / (4/9)",
    answer: "1/2", accept: ["0.5"],
    hints: [
      "Both fractions are measured in ninths. How many groups of 4 ninths fit in 2 ninths?",
      "Using the reciprocal: 2/9 x 9/4.",
      "Simplify 18/36.",
    ],
    wrongFeedback:
      "2/9 x 9/4 = 18/36 = 1/2. Check: 1/2 x 4/9 = 4/18 = 2/9. With a shared denominator, the quotient is just 2 / 4 = 1/2.",
  },
  {
    n: 7, type: "short",
    question: "Compute: 5/7 / (15/14)",
    answer: "2/3", accept: ["10/15"],
    hints: [
      "Flip the divisor 15/14 to 14/15, then multiply.",
      "5/7 x 14/15 = 70/105.",
      "Divide top and bottom by 35 to simplify.",
    ],
    wrongFeedback:
      "5/7 x 14/15 = 70/105 = 2/3. Check: 2/3 x 15/14 = 30/42 = 5/7, the dividend, so the quotient is right.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia computes 3/4 / (2/5) by flipping the first fraction: 4/3 x 2/5 = 8/15. Find Mia's mistake: what is the correct quotient?",
    answer: "1 7/8", accept: ["15/8", "1.875"],
    hints: [
      "Only the divisor - the second fraction - gets flipped.",
      "Redo it: 3/4 x 5/2.",
      "Multiply, then write the result as a mixed number.",
    ],
    wrongFeedback:
      "The reciprocal belongs to the divisor only: 3/4 x 5/2 = 15/8 = 1 7/8. Check: 15/8 x 2/5 = 30/40 = 3/4. Mia's 8/15 fails that check.",
  },
  {
    n: 9, type: "short",
    question: "Compute: 4/9 / (2/3)",
    answer: "2/3", accept: ["6/9"],
    hints: [
      "Flip the divisor 2/3 to 3/2, then multiply.",
      "4/9 x 3/2 = 12/18.",
      "Simplify 12/18.",
    ],
    wrongFeedback:
      "4/9 x 3/2 = 12/18 = 2/3. Check: 2/3 x 2/3 = 4/9, the dividend. Here the quotient equals the divisor by coincidence - the method, not the pattern, is what matters.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute: 9/10 / (3/5)  (b) Compute: 1/4 / (5/8)",
    answer: "(a) 1 1/2 (b) 2/5", accept: ["1 1/2; 2/5", "(a) 3/2. (b) 2/5"],
    hints: [
      "Flip each divisor, multiply, then simplify each result.",
      "(a) 9/10 x 5/3. (b) 1/4 x 8/5.",
      "One answer is greater than 1 and the other is less than 1 - that is expected.",
    ],
    wrongFeedback:
      "(a) 9/10 x 5/3 = 45/30 = 3/2 = 1 1/2. (b) 1/4 x 8/5 = 8/20 = 2/5. Checks: 3/2 x 3/5 = 9/10 and 2/5 x 5/8 = 10/40 = 1/4 - both rebuild their dividends.",
  },
];

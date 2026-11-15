// Lesson USG6U01 L3 - US G6 6.NS.A.1 mixed numbers and word problems
import type { PracticeItem } from "../u04";
import type { USG6U01LessonData } from "./index";

export const USG6U01L3_GOAL =
  "I can divide mixed numbers and fractions in word problems by rewriting mixed numbers as fractions, using the reciprocal, and checking the size of my answer.";

export const USG6U01L3_VOCAB = [
  { term: "Mixed number", def: "a whole number and a fraction together, like 3 1/2." },
  { term: "Improper fraction", def: "a fraction with numerator greater than or equal to its denominator, like 7/2 for 3 1/2. It is a correct name, not a wrong one." },
  { term: "Reciprocal", def: "the fraction flipped over: the reciprocal of 7/4 is 4/7." },
];

const TRAIL = {
  kind: "fraction" as const,
  bars: [
    { label: "1", parts: 2, shaded: 2 },
    { label: "1", parts: 2, shaded: 2 },
    { label: "1", parts: 2, shaded: 2 },
    { label: "1/2", parts: 2, shaded: 1 },
  ],
  caption: "3 1/2 written as halves: 7 halves in all, the improper fraction 7/2. Dividing by 1 3/4 (7/4) counts groups of 7 quarters inside 14 quarters.",
};

export const USG6U01L3_TEACHING: USG6U01LessonData["teaching"] = {
  workedExample:
    "A water tank holds 3 1/2 gallons. A jug holds 1 3/4 gallons. How many jugfuls fill the tank? This is 3 1/2 / (1 3/4). Step 1 (rewrite mixed numbers as improper fractions): 3 1/2 = 7/2 and 1 3/4 = 7/4. Step 2 (flip the divisor and multiply): 7/2 x 4/7 = 28/14 = 2. Step 3 (check the size and multiply back): 2 jugfuls, and 2 x 1 3/4 = 3 1/2 gallons - it rebuilds the tank exactly. When the dividend is smaller than the divisor, expect a quotient less than 1; when it is larger, expect a quotient greater than 1. Use that estimate before you compute.",
  selfExplanation: {
    prompt: "The first step with mixed numbers is to rewrite them as improper fractions because...",
    choices: [
      "Mixed numbers look nicer that way",
      "The reciprocal method works on single fractions, numerator over denominator",
      "Improper fractions are always smaller than mixed numbers, so the division becomes much easier to finish",
    ],
    answer: "The reciprocal method works on single fractions, numerator over denominator",
  },
  paired:
    "Compute 2 1/4 / (3/4). -> Rewrite: 2 1/4 = 9/4. Flip and multiply: 9/4 x 4/3 = 36/12 = 3. Check: 3 x 3/4 = 9/4 = 2 1/4. The quotient is 3.",
  faded:
    "\"Compute 4 1/2 / (1 1/2): rewrite as ___ / ___ , flip the divisor to ___, multiply to get ___.\" -> 9/2; 3/2; 2/3; 3",
  visuals: {
    workedExample: TRAIL,
  },
};

export const USG6U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute: 2 1/4 / (3/4)",
    answer: "3", accept: ["3 groups"],
    hints: [
      "Rewrite 2 1/4 as an improper fraction first.",
      "2 1/4 = 9/4. Now flip 3/4 and multiply.",
      "9/4 x 4/3 - simplify.",
    ],
    wrongFeedback:
      "2 1/4 = 9/4, and 9/4 x 4/3 = 36/12 = 3. Check: 3 x 3/4 = 9/4 = 2 1/4, the starting amount.",
  },
  {
    n: 2, type: "short",
    question: "Compute: 1 1/2 / (2 1/4)",
    answer: "2/3", accept: ["4/6"],
    hints: [
      "The dividend is smaller than the divisor, so expect an answer less than 1.",
      "Rewrite: 1 1/2 = 3/2 and 2 1/4 = 9/4.",
      "Flip the divisor: 3/2 x 4/9.",
    ],
    wrongFeedback:
      "3/2 x 4/9 = 12/18 = 2/3. Check: 2/3 x 9/4 = 18/12 = 3/2 = 1 1/2. A quotient less than 1 is correct here - less than one full group fits.",
  },
  {
    n: 3, type: "short",
    question: "Compute: 4 2/3 / (1 1/6)",
    answer: "4", accept: ["4 groups"],
    hints: [
      "Rewrite both mixed numbers as improper fractions.",
      "4 2/3 = 14/3 and 1 1/6 = 7/6.",
      "Flip and multiply: 14/3 x 6/7.",
    ],
    wrongFeedback:
      "14/3 x 6/7 = 84/21 = 4. Check: 4 x 7/6 = 28/6 = 14/3 = 4 2/3, so the quotient rebuilds the dividend.",
  },
  {
    n: 4, type: "short",
    question: "A trail is 5 1/4 miles long. Water stops are placed every 3/4 mile, starting at the trailhead. How many 3/4-mile intervals are in the trail?",
    answer: "7", accept: ["7 intervals"],
    hints: [
      "This asks how many groups of 3/4 fit in 5 1/4: divide.",
      "Rewrite 5 1/4 in quarters: 21/4.",
      "Groups of 3 quarters: 21 / 3, or compute 21/4 x 4/3.",
    ],
    wrongFeedback:
      "5 1/4 = 21/4, and 21/4 / (3/4) = 21/4 x 4/3 = 7 intervals. Check: 7 x 3/4 = 21/4 = 5 1/4 miles, the whole trail.",
  },
  {
    n: 5, type: "short",
    question: "Compute: 2 2/5 / (4/5)",
    answer: "3", accept: ["3 groups"],
    hints: [
      "Rewrite 2 2/5 as an improper fraction.",
      "2 2/5 = 12/5.",
      "Flip and multiply: 12/5 x 5/4.",
    ],
    wrongFeedback:
      "12/5 x 5/4 = 60/20 = 3. Check: 3 x 4/5 = 12/5 = 2 2/5, the dividend.",
  },
  {
    n: 6, type: "short",
    question: "Compute: 1 3/5 / 2",
    answer: "4/5", accept: ["0.8"],
    hints: [
      "Dividing by the whole number 2 means dividing by 2/1 - flip it to 1/2.",
      "Rewrite 1 3/5 = 8/5.",
      "Multiply: 8/5 x 1/2.",
    ],
    wrongFeedback:
      "1 3/5 = 8/5, and 8/5 x 1/2 = 8/10 = 4/5. Check: 4/5 x 2 = 8/5 = 1 3/5. A whole-number divisor still has a reciprocal: 2 = 2/1 flips to 1/2.",
  },
  {
    n: 7, type: "mc",
    question: "Compute: 3 3/4 / (1 1/4)",
    choices: ["3/4", "3", "4 11/16", "15/16"], answer: "3",
    hints: [
      "Rewrite both mixed numbers: 3 3/4 = 15/4 and 1 1/4 = 5/4.",
      "With the same denominator, the quotient is 15 / 5.",
      "Or flip and multiply: 15/4 x 4/5.",
    ],
    wrongFeedback:
      "15/4 / (5/4) = 15 / 5 = 3. The choice 15/16 comes from flipping the first fraction; 4 11/16 is the product, not the quotient.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon computes 2 1/3 / (1/6) as 7/3 x 1/6 = 7/18, multiplying straight across after rewriting 2 1/3. Find Jon's mistake: what is the correct quotient?",
    answer: "14", accept: ["14 groups"],
    hints: [
      "Jon rewrote the mixed number correctly but skipped a step before multiplying.",
      "The divisor must be flipped first: 1/6 becomes 6/1.",
      "Compute 7/3 x 6.",
    ],
    wrongFeedback:
      "Dividing by 1/6 means multiplying by its reciprocal, 6: 7/3 x 6 = 42/3 = 14. Check: 14 x 1/6 = 14/6 = 7/3 = 2 1/3. Jon's 7/18 is the product 2 1/3 x 1/6, not the quotient.",
  },
  {
    n: 9, type: "short",
    question: "A baker has 4 1/2 cups of flour. Each batch of rolls uses 1 1/8 cups. How many batches can the baker make?",
    answer: "4", accept: ["4 batches"],
    hints: [
      "This asks how many groups of 1 1/8 fit in 4 1/2: divide.",
      "Rewrite: 4 1/2 = 9/2 and 1 1/8 = 9/8.",
      "Flip and multiply: 9/2 x 8/9.",
    ],
    wrongFeedback:
      "9/2 x 8/9 = 72/18 = 4 batches. Check: 4 x 9/8 = 36/8 = 9/2 = 4 1/2 cups - all the flour is used exactly.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Compute: 5 1/3 / (8/9)  (b) Compute: 1 7/8 / (3 3/4)",
    answer: "(a) 6 (b) 1/2", accept: ["6; 1/2", "(a) 6. (b) 1/2"],
    hints: [
      "Rewrite every mixed number first, then flip each divisor.",
      "(a) 5 1/3 = 16/3; flip 8/9 to 9/8. (b) 1 7/8 = 15/8 and 3 3/4 = 15/4; flip to 4/15.",
      "Expect (a) to be greater than 1 and (b) to be less than 1.",
    ],
    wrongFeedback:
      "(a) 16/3 x 9/8 = 144/24 = 6. (b) 15/8 x 4/15 = 60/120 = 1/2. Checks: 6 x 8/9 = 48/9 = 16/3 = 5 1/3, and 1/2 x 15/4 = 15/8 = 1 7/8.",
  },
];

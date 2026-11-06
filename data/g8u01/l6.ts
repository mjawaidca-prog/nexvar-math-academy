// Lesson G8U01 L6 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L6)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U01L6_GOAL =
  "I can evaluate expressions involving rational numbers, brackets and powers in the conventional order, and I can estimate a result first so I can judge whether an exact answer is reasonable.";

export const G8U01L6_VOCAB = [
  { term: "Order of operations", def: "the convention: brackets first, then powers, then multiplication and division (left to right), then addition and subtraction (left to right). It exists so an expression has ONE value, agreed by everyone." },
  { term: "Power", def: "a number multiplied by itself: (3/5)^2 = 3/5 x 3/5 = 9/25. Powers apply to the number (or bracket) they sit on - including a negative sign inside the bracket." },
  { term: "Estimate", def: "a deliberate approximation made BEFORE or INSTEAD of exact work, to predict size or to judge an answer." },
  { term: "Benchmark", def: "a nearby easy value used for estimating: 7/8 is benchmarked to 1, -19.6 to -20." },
];

export const G8U01L6_TEACHING = {
  workedExample:
    "-1/2 + 3/4 x 2. Step 1: Scan for brackets and powers - none. Multiplication/division before addition: 3/4 x 2 = 3/2. Step 2: Now the addition: -1/2 + 3/2 = 1. So -1/2 + 3/4 x 2 = 1. (Adding first would give (-1/2 + 3/4) x 2 = 1/2 - a different value; the convention exists precisely to forbid that ambiguity.) Second example, with a power: (1/2)^2 + 3/4 = 1/4 + 3/4 = 1 - the power is evaluated before the addition, and the power applies to the bracketed 1/2 as a whole.",
  selfExplanation: {
    prompt: "Why do we multiply before adding in -1/2 + 3/4 x 2?",
    choices: [
      "It is a shared convention giving every expression exactly one value; without it, different readers would get different answers",
      "Multiplication is more important than addition",
      "Because addition is always done last in every expression, even inside brackets",
    ],
    answer: "It is a shared convention giving every expression exactly one value; without it, different readers would get different answers",
  },
  paired: "(2/5)^2 + 1/10 -> power first: 4/25 + 1/10 = 8/50 + 5/50 = 13/50",
  faded:
    "\"4 - 3/2 / 1/2: division before subtraction - 3/2 / 1/2 = 3, so 4 - 3 = ___.\" -> 1",
};

export const G8U01L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/2 + 1/3 x 3/4 = ___",
    answer: "3/4",
    hints: [
      "Which operation does the convention do first here - the addition on the left or the multiplication?",
      "Evaluate the product first: 1/3 x 3/4 = 3/12 = 1/4; the expression becomes 1/2 + 1/4.",
      "In quarters on the bar: 2/4 + 1/4 - finish the count.",
    ],
    wrongFeedback:
      "Multiplication before addition: 1/3 x 3/4 = 1/4 first, then 1/2 + 1/4 = 3/4. Adding first invents brackets that are not in the expression.",
  },
  {
    n: 2, type: "short",
    question: "(2/3)^2 - 1/6 = ___",
    answer: "5/18",
    hints: [
      "The power applies to the whole bracket - what is (2/3)^2 as a multiplication?",
      "4/9 - 1/6 in eighteenths on the line: 8/18 and 3/18.",
      "8/18 - 3/18 - write the difference.",
    ],
    wrongFeedback:
      "Powers before subtraction: (2/3)^2 = 4/9. Then 4/9 - 1/6 = 8/18 - 3/18 = 5/18. Squaring only the numerator breaks what the power means.",
  },
  {
    n: 3, type: "mc",
    question: "-4 + 6 / (-2) = ?",
    choices: ["-1", "-7", "1", "-5"], answer: "-7",
    hints: [
      "Division before addition - what is 6 / (-2) by itself (L4: different signs)?",
      "The expression becomes -4 + (-3): same signs on the number line - which direction from -4?",
      "Magnitudes 4 + 3 with the negative sign - choose.",
    ],
    wrongFeedback:
      "Division first: 6 / (-2) = -3 (different signs). Then -4 + (-3) = -7 - same signs add their magnitudes. Adding -4 + 6 first breaks the order of operations.",
  },
  {
    n: 4, type: "short",
    question: "(3/4 - 1/2) / 2 = ___",
    answer: "1/8",
    hints: [
      "What do the brackets force you to do first?",
      "Inside: 3/4 - 1/2 = 1/4 on the bar; now divide 1/4 by 2 - sharing a quarter between 2.",
      "(1/4) x 1/2 - multiply it out.",
    ],
    wrongFeedback:
      "Brackets first: 3/4 - 1/2 = 1/4. Then divide by 2 - sharing a quarter between 2 gives half of it: 1/4 x 1/2 = 1/8.",
  },
  {
    n: 5, type: "short",
    question: "A rope 9.8 m long is cut into pieces of 2.1 m each. (a) Estimate the number of pieces using benchmarks. (b) How many FULL 2.1 m pieces will there actually be?",
    answer: "Estimate about 5; 4 full pieces", accept: ["About 5 (benchmark: 10 / 2 = 5); 4 full pieces (exact 9.8 / 2.1 is about 4.67, so the fourth piece ends at 8.4 m and 1.4 m is left over)", "5; 4"],
    hints: [
      "Which operation answers \"how many pieces fit\"? Estimate before you divide exactly.",
      "Benchmarks: 9.8 is about 10 and 2.1 is about 2 - divide the benchmarks for part (a).",
      "Exact division gives about 4.67 - a count of full pieces cannot be a fraction, so part (b) is the whole number below 4.67.",
    ],
    wrongFeedback:
      "Two different questions, two answers. (a) Benchmarks: 10 / 2 = 5, so the estimate is about 5. (b) Exact division gives about 4.67, and a count of FULL pieces cannot be a fraction - only 4 full 2.1 m pieces fit, with 1.4 m left over.",
  },
  {
    n: 6, type: "short",
    question: "2.5 - 1/2 x (-4) = ___",
    answer: "4.5",
    hints: [
      "Multiplication before subtraction - what is 1/2 x (-4)?",
      "The expression becomes 2.5 - (-2): subtracting a negative moves which way on the line?",
      "2.5 + 2 - finish.",
    ],
    wrongFeedback:
      "Multiply first: 1/2 x (-4) = -2. Then 2.5 - (-2) - subtracting a negative moves right on the line: 2.5 + 2 = 4.5.",
  },
  {
    n: 7, type: "short",
    question: "Estimate 11/12 + 4/5 using benchmarks. Give your estimate and the exact sum.",
    answer: "Estimate about 2; exact 103/60 = 1 43/60", accept: ["Estimate about 2 (benchmarks 1 + 1); exact 1 43/60", "About 2; 103/60"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "11/12", parts: 12, shaded: 11, tone: "a" },
        { label: "4/5", parts: 5, shaded: 4, tone: "a" },
      ],
      caption:
        "Benchmark both bars: 11/12 is one part short of a whole, and 4/5 is one part short of a whole. Each benchmarks to 1 — so the estimate is about 2, and the exact sum must fall a little short of it.",
    },
    hints: [
      "Benchmark each fraction: 11/12 is close to which easy value? And 4/5?",
      "Add the benchmarks for the estimate.",
      "Exact: LCD 60 - 55/60 + 48/60 - finish and compare with your estimate: is the estimate's direction (high) explained by the rounding?",
    ],
    wrongFeedback:
      "Benchmarks first: 11/12 is about 1 and 4/5 is about 1, so the estimate is about 2. Exactly, in sixtieths: 55/60 + 48/60 = 103/60 = 1 43/60 - close to 2, as the estimate promised.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya evaluates 2/3 + 1/6 x 2 by adding first: (2/3 + 1/6) x 2 = 5/6 x 2 = 5/3. Find Priya's mistake and write the correct value.",
    answer: "1 - multiplication first (1/6 x 2 = 1/3)", accept: ["Priya added before multiplying - the convention multiplies first (the brackets she inserted do not exist in the expression). Correct: 1/6 x 2 = 1/3, then 2/3 + 1/3 = 1."],
    hints: [
      "In the original expression, are there brackets around 2/3 + 1/6? What did Priya silently add?",
      "Cover the addition: evaluate the multiplication alone first - what does the expression become?",
      "Now the remaining addition is thirds: 2/3 plus your product from rung 2 - finish.",
    ],
    wrongFeedback:
      "An expression is not read like a sentence. The convention - brackets, powers, then multiplication and division, then addition and subtraction - gives it one value. If you add first when no brackets say to, you have silently rewritten the expression into a different one.",
  },
  {
    n: 9, type: "short",
    question: "-3/4 x (2/3 - 1) = ___",
    answer: "1/4",
    hints: [
      "Brackets first: what is 2/3 - 1 (a fraction minus a whole)?",
      "The bracket's value is -1/3; now multiply: sign of (-3/4) x (-1/3)?",
      "(3 x 1)/(4 x 3) with that sign - simplify.",
    ],
    wrongFeedback:
      "Brackets first: 2/3 - 1 = -1/3. Then (-3/4) x (-1/3): same signs give a positive product, (3 x 1)/(4 x 3) = 3/12 = 1/4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Dev computes 3/8 x 16 = 48. Use estimation to show his answer is unreasonable, then give the correct product.",
    answer: "Unreasonable - 3/8 of 16 must be less than 8; correct product 6", accept: ["Unreasonable; 6", "Unreasonable - under 8; 6"],
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/8",
          parts: 8,
          shaded: 3,
          tone: "a",
          benchmark: {
            at: { n: 1, d: 2 },
            label: "1/2",
          },
        },
      ],
      caption:
        "The gold rule marks 1/2 — and 3/8 stops short of it. So 3/8 of 16 must be LESS than 1/2 of 16 = 8: an answer of 48 is impossible.",
    },
    hints: [
      "Benchmark 3/8 against 1/2: is 3/8 of something bigger or smaller than half of it?",
      "Half of 16 is 8 - so the true product is trapped under 8. Compare 48 with that trap.",
      "Now compute exactly: 16 divides by the denominator 8 first (16 / 8 = 2), then x 3.",
    ],
    wrongFeedback:
      "Estimate before you compute: 3/8 is less than 1/2, so 3/8 of 16 must be less than half of 16, which is 8 - 48 is impossible. Exactly: 3/8 x 16 = 6.",
  },
];

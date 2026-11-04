// Lesson G8U01 L6 - transcribed from curriculum/content/G8U01-rational-operations.md (Lesson L6)
import type { PracticeItem } from "../u04";

export const G8U01L6_GOAL =
  "I can evaluate expressions involving rational numbers, brackets and powers in the conventional order, and I can estimate a result first so I can judge whether an exact answer is reasonable.";

export const G8U01L6_VOCAB = [
  { term: "Order of operations", def: "the convention: brackets first, then powers, then multiplication and division (left to right), then addition and subtraction (left to right). It exists so an expression has ONE value, agreed by everyone." },
  { term: "Power", def: "a number multiplied by itself: (2/3)^2 = 2/3 x 2/3 = 4/9. Powers apply to the number (or bracket) they sit on - including a negative sign inside the bracket." },
  { term: "Estimate", def: "a deliberate approximation made BEFORE or INSTEAD of exact work, to predict size or to judge an answer." },
  { term: "Benchmark", def: "a nearby easy value used for estimating: 7/8 is benchmarked to 1, -19.6 to -20." },
];

export const G8U01L6_TEACHING = {
  workedExample:
    "-1/2 + 3/4 x 2. Step 1: Scan for brackets and powers - none. Multiplication/division before addition: 3/4 x 2 = 3/2. Step 2: Now the addition: -1/2 + 3/2 = 1. So -1/2 + 3/4 x 2 = 1. (Adding first would give (-1/2 + 3/4) x 2 = 1/2 - a different value; the convention exists precisely to forbid that ambiguity.) Second example, with a power: (1/2)^2 + 3/4 = 1/4 + 3/4 = 1 - the power is evaluated before the addition, and the power applies to the bracketed 1/2 as a whole.",
  selfExplanation: {
    prompt: "Why do we multiply before adding in -1/2 + 3/4 x 2?",
    choices: [
      "The order of operations is a shared convention that gives every expression exactly one value - without it, the same symbols would produce different answers for different readers",
      "Multiplication is more important than addition",
    ],
    answer: "The order of operations is a shared convention that gives every expression exactly one value - without it, the same symbols would produce different answers for different readers",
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
  },
  {
    n: 5, type: "short",
    question: "A rope 9.8 m long is cut into pieces of about 2.1 m each. About how many pieces will there be? Estimate with benchmarks, then say whether 4 or 5 pieces is the reasonable count.",
    answer: "About 5 pieces", accept: ["About 5 (benchmark: 10 / 2 = 5; exact 9.8 / 2.1 is about 4.67, so 4 full pieces with rope left over - the estimate 5 is the reasonable round count)", "5"],
    hints: [
      "Which operation answers \"how many pieces fit\"? Estimate before you divide exactly.",
      "Benchmarks: 9.8 is about 10 and 2.1 is about 2 - divide the benchmarks.",
      "Exact division gives about 4.67 - reconcile that with your estimate: full pieces vs the rounded estimate.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "Estimate 11/12 + 4/5 using benchmarks. Give your estimate and the exact sum.",
    answer: "Estimate about 2; exact 103/60 = 1 43/60", accept: ["Estimate about 2 (benchmarks 1 + 1); exact 1 43/60", "About 2; 103/60"],
    hints: [
      "Benchmark each fraction: 11/12 is close to which easy value? And 4/5?",
      "Add the benchmarks for the estimate.",
      "Exact: LCD 60 - 55/60 + 48/60 - finish and compare with your estimate: is the estimate's direction (high) explained by the rounding?",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya evaluates 2/3 + 1/6 x 2 by adding first: (2/3 + 1/6) x 2 = 5/6 x 2 = 5/3. Find Priya's mistake and write the correct value.",
    answer: "1", accept: ["Priya added before multiplying - the convention multiplies first (the brackets she inserted do not exist in the expression). Correct: 1/6 x 2 = 1/3, then 2/3 + 1/3 = 1."],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Dev computes 3/8 x 16 = 48. Use estimation to show his answer is unreasonable, then give the correct product.",
    answer: "6", accept: ["Unreasonable: 3/8 < 1/2, so 3/8 of 16 must be LESS than 1/2 of 16 = 8 - an answer of 48 is impossible (Dev multiplied 3 x 16 and forgot the denominator). Correct: 3/8 x 16 = 48/8 = 6."],
    hints: [
      "Benchmark 3/8 against 1/2: is 3/8 of something bigger or smaller than half of it?",
      "Half of 16 is 8 - so the true product is trapped under 8. Compare 48 with that trap.",
      "Now compute exactly: 16 divides by the denominator 8 first (16 / 8 = 2), then x 3.",
    ],
  },
];

// Lesson ONMPMU02 L3 - ON MPM2D A3.5: express y = ax^2 + bx + c in the
// form y = a(x - h)^2 + k by completing the square (no fractions).
import type { PracticeItem } from "../u04";
import type { ONMPMU02LessonData } from "./index";

export const ONMPMU02L3_GOAL =
  "I can rewrite y = ax^2 + bx + c in vertex form y = a(x - h)^2 + k by completing the square, in cases with no fractions.";

export const ONMPMU02L3_VOCAB = [
  { term: "Completing the square", def: "rewriting x^2 + bx by adding (b/2)^2 to make a perfect-square bracket (x + b/2)^2, then adjusting the constant so the value does not change." },
  { term: "Perfect square", def: "an expression that is a square of a bracket, like (x + 3)^2 = x^2 + 6x + 9. The constant is the square of half the x-coefficient." },
  { term: "Balancing the constant", def: "when (x + b/2)^2 is written down it brings its own constant (b/2)^2; subtract that amount (times a, if factored out) so the new form equals the old one." },
];

export const ONMPMU02L3_TEACHING: ONMPMU02LessonData["teaching"] = {
  workedExample:
    "Write y = x^2 + 6x + 5 in vertex form. Step 1: Halve the x-coefficient: 6/2 = 3, so the bracket will be (x + 3)^2. Step 2: Expand mentally: (x + 3)^2 = x^2 + 6x + 9. The bracket brings a constant of 9, but the original constant is 5, so subtract the extra 4: y = (x + 3)^2 - 9 + 5 = (x + 3)^2 - 4. Step 3: Check by expanding: (x + 3)^2 - 4 = x^2 + 6x + 9 - 4 = x^2 + 6x + 5. Correct. The vertex is (-3, -4). The method works because the bracket captures the x^2 and x terms exactly, and the adjusted constant keeps the two forms equal for every x.",
  selfExplanation: {
    prompt: "In the worked example, why is 9 subtracted before the + 5 is kept?",
    choices: [
      "The bracket (x + 3)^2 already contains + 9, so 9 must be taken back out to keep the expression equal to the original",
      "Vertex form always ends with a subtraction, so any extra constant from the bracket has to be written as a negative term",
      "Because 9 is larger than 5",
    ],
    answer: "The bracket (x + 3)^2 already contains + 9, so 9 must be taken back out to keep the expression equal to the original",
  },
  paired:
    "y = x^2 - 4x + 1: halve -4 to get -2, bracket (x - 2)^2 = x^2 - 4x + 4, so y = (x - 2)^2 - 4 + 1 = (x - 2)^2 - 3 -> y = (x - 2)^2 - 3, vertex (2, -3)",
  faded:
    "y = x^2 + 8x + 3: halve 8 to get 4, bracket (x + 4)^2 brings the constant 16, so y = (x + 4)^2 - 16 + 3 = (x + 4)^2 - ___ -> 13",
};

export const ONMPMU02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What constant completes the square for x^2 + 10x + ___ ?",
    answer: "25", accept: ["25"],
    hints: [
      "Halve the x-coefficient, then square it.",
      "Half of 10 is 5.",
      "5^2 = 25, giving (x + 5)^2.",
    ],
    wrongFeedback:
      "Halve 10 to get 5, then square: 5^2 = 25. So x^2 + 10x + 25 = (x + 5)^2.",
  },
  {
    n: 2, type: "short",
    question: "Write y = x^2 + 2x - 3 in vertex form y = (x - h)^2 + k.",
    answer: "y = (x + 1)^2 - 4", accept: ["y=(x+1)^2-4", "(x + 1)^2 - 4"],
    hints: [
      "Halve 2 to get 1: the bracket is (x + 1)^2, which brings a constant of 1.",
      "y = (x + 1)^2 - 1 - 3.",
      "y = (x + 1)^2 - 4.",
    ],
    wrongFeedback:
      "(x + 1)^2 = x^2 + 2x + 1, so subtract the extra 1 along with the -3: y = (x + 1)^2 - 1 - 3 = (x + 1)^2 - 4. Check: expanding returns x^2 + 2x - 3.",
  },
  {
    n: 3, type: "short",
    question: "Find the vertex of y = x^2 - 10x + 30 by completing the square. Give the coordinates.",
    answer: "(5, 5)", accept: ["(5,5)", "5, 5"],
    hints: [
      "Halve -10 to get -5: the bracket is (x - 5)^2, bringing a constant of 25.",
      "y = (x - 5)^2 - 25 + 30 = (x - 5)^2 + 5.",
      "Vertex form (x - 5)^2 + 5 has vertex (5, 5).",
    ],
    wrongFeedback:
      "Completing the square: y = (x - 5)^2 - 25 + 30 = (x - 5)^2 + 5. The vertex of y = (x - h)^2 + k is (h, k) = (5, 5).",
  },
  {
    n: 4, type: "mc",
    question: "What constant completes the square for x^2 - 12x + ___ ?",
    choices: ["36", "144", "24"],
    answer: "36",
    hints: [
      "Halve the x-coefficient first - the sign does not matter once you square.",
      "Half of -12 is -6.",
      "(-6)^2 = 36.",
    ],
    wrongFeedback:
      "Halve -12 to get -6, then square it: (-6)^2 = 36. (Squaring 12 itself, or doubling it, skips the halving step.)",
  },
  {
    n: 5, type: "short",
    question: "Write y = 2x^2 + 8x + 6 in vertex form by completing the square.",
    answer: "y = 2(x + 2)^2 - 2", accept: ["y=2(x+2)^2-2", "2(x + 2)^2 - 2"],
    hints: [
      "First factor 2 out of the x-terms: y = 2(x^2 + 4x) + 6.",
      "Inside the bracket, (x + 2)^2 brings a constant of 4: y = 2[(x + 2)^2 - 4] + 6.",
      "y = 2(x + 2)^2 - 8 + 6 = 2(x + 2)^2 - 2.",
    ],
    wrongFeedback:
      "Factor out the 2 first: y = 2(x^2 + 4x) + 6. Complete the square inside: (x + 2)^2 - 4. Then y = 2(x + 2)^2 - 8 + 6 = 2(x + 2)^2 - 2. The -4 is multiplied by 2 - that step is the usual slip.",
  },
  {
    n: 6, type: "short",
    question: "What is the minimum value of y = x^2 + 4x + 7?",
    answer: "3", accept: ["3", "min = 3"],
    hints: [
      "Complete the square to find the vertex.",
      "(x + 2)^2 brings a constant of 4: y = (x + 2)^2 - 4 + 7.",
      "y = (x + 2)^2 + 3, so the vertex is (-2, 3) and the minimum value is 3.",
    ],
    wrongFeedback:
      "Completing the square gives y = (x + 2)^2 + 3. The parabola opens upward, so its minimum value is the vertex's y-value, 3.",
  },
  {
    n: 7, type: "mc",
    question: "Which is the vertex form of y = x^2 - 6x + 4?",
    choices: ["y = (x - 3)^2 - 5", "y = (x - 3)^2 + 4", "y = (x + 3)^2 - 5"],
    answer: "y = (x - 3)^2 - 5",
    hints: [
      "Halve -6 to get -3, so the bracket is (x - 3)^2.",
      "(x - 3)^2 brings a constant of 9; adjust: -9 + 4.",
      "y = (x - 3)^2 - 5. Expand it to check.",
    ],
    wrongFeedback:
      "(x - 3)^2 = x^2 - 6x + 9, so y = (x - 3)^2 - 9 + 4 = (x - 3)^2 - 5. The other choices fail the expansion check.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write y = x^2 + 14x + 40 in vertex form by completing the square.",
    answer: "y = (x + 7)^2 - 9", accept: ["y=(x+7)^2-9", "(x + 7)^2 - 9"],
    hints: [
      "Halve 14 to get 7: the bracket is (x + 7)^2.",
      "(x + 7)^2 brings a constant of 49.",
      "y = (x + 7)^2 - 49 + 40 = (x + 7)^2 - 9.",
    ],
    wrongFeedback:
      "(x + 7)^2 = x^2 + 14x + 49, so subtract the extra 49 and keep the 40: y = (x + 7)^2 - 49 + 40 = (x + 7)^2 - 9.",
  },
  {
    n: 9, type: "short",
    question: "Solve x^2 + 6x + 5 = 0 by completing the square. Give both solutions.",
    answer: "-1 and -5", accept: ["-1, -5", "-5 and -1", "x = -1 and x = -5"],
    hints: [
      "Complete the square: (x + 3)^2 - 9 + 5 = 0, so (x + 3)^2 = 4.",
      "Take square roots: x + 3 = 2 or x + 3 = -2.",
      "x = -1 or x = -5.",
    ],
    wrongFeedback:
      "Completing the square: (x + 3)^2 = 4, so x + 3 = 2 or -2, giving x = -1 and x = -5. (These are also the zeros of (x + 1)(x + 5).)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = x^2 - 8x + 20: (a) Write the equation in vertex form. (b) What is the minimum value?",
    answer: "(a) y = (x - 4)^2 + 4 (b) 4",
    accept: ["y = (x - 4)^2 + 4; 4", "(a) (x - 4)^2 + 4 (b) 4", "(x - 4)^2 + 4 and 4"],
    hints: [
      "Halve -8 to get -4: the bracket (x - 4)^2 brings a constant of 16.",
      "(a) y = (x - 4)^2 - 16 + 20.",
      "(a) y = (x - 4)^2 + 4. (b) The minimum value is k = 4.",
    ],
    wrongFeedback:
      "(a) (x - 4)^2 = x^2 - 8x + 16, so y = (x - 4)^2 - 16 + 20 = (x - 4)^2 + 4. (b) The vertex is (4, 4) and the parabola opens upward, so the minimum value is 4.",
  },
];

// Lesson USALG1U02 L2 - Algebra I HSA-SSE.B.3b, HSF-IF.C.8a (completing the square, vertex form)
import type { PracticeItem } from "../u04";
import type { USALG1U02LessonData } from "./index";

export const USALG1U02L2_GOAL =
  "I can rewrite x^2 + bx + c in vertex form by completing the square, and I can read the maximum or minimum value of the function from the vertex form.";

export const USALG1U02L2_VOCAB = [
  { term: "Completing the square", def: "the method of turning x^2 + bx into a perfect square by adding (b / 2)^2, so the expression can be written as (x + b / 2)^2 plus a constant." },
  { term: "Vertex form", def: "a quadratic written as y = (x - h)^2 + k (or with a coefficient in front), where the vertex is (h, k) and k is the maximum or minimum value." },
  { term: "Perfect square trinomial", def: "an expression like x^2 + 6x + 9 that factors as a squared binomial, (x + 3)^2, because the constant is (b / 2)^2." },
  { term: "Minimum value", def: "the smallest output of an upward-opening parabola: the y-coordinate of its vertex, reached at the vertex's x-value." },
];

export const USALG1U02L2_TEACHING: USALG1U02LessonData["teaching"] = {
  workedExample:
    "Rewrite x^2 + 6x + 5 in vertex form by completing the square. Step 1 (the number to add): take half of b = 6, which is 3, and square it: 3^2 = 9. Step 2 (build the perfect square): x^2 + 6x + 9 factors as (x + 3)^2. Step 3 (balance the constant): the original constant was 5, not 9, and 5 = 9 - 4, so x^2 + 6x + 5 = (x + 3)^2 - 4. Check by expanding: (x + 3)^2 - 4 = x^2 + 6x + 9 - 4 = x^2 + 6x + 5. Correct. Step 4 (read the vertex): the vertex form (x + 3)^2 - 4 has vertex (-3, -4), so the function has a MINIMUM value of -4, reached at x = -3. The squared part is never negative, so the output can never drop below -4.",
  selfExplanation: {
    prompt: "The minimum value of y = (x + 3)^2 - 4 is -4 because...",
    choices: [
      "The constant at the end is always the minimum",
      "The squared part is 0 or more, so the smallest output is 0 - 4 = -4",
      "Completing the square on any quadratic whatsoever always produces a minimum value of exactly negative four at the end",
    ],
    answer: "The squared part is 0 or more, so the smallest output is 0 - 4 = -4",
  },
  paired:
    "Rewrite x^2 + 8x + 10 in vertex form and state the minimum value. -> Half of 8 is 4, and 4^2 = 16, so x^2 + 8x + 16 = (x + 4)^2. Since 10 = 16 - 6, the vertex form is (x + 4)^2 - 6, and the minimum value is -6 at x = -4.",
  faded:
    "\"x^2 - 4x + 7: half of -4 is -2, and (-2)^2 = 4, so the vertex form is (x - 2)^2 + ___\" -> 3",
};

export const USALG1U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the expression x^2 + 10x, what number must be added to complete the square? (Compute (b / 2)^2.)",
    answer: "25", accept: ["25"],
    hints: [
      "Take half of the x coefficient, b = 10.",
      "Half of 10 is 5.",
      "Now square that half: 5^2.",
    ],
    wrongFeedback:
      "Half of b = 10 is 5, and 5^2 = 25, so 25 completes the square: x^2 + 10x + 25 = (x + 5)^2. Adding b itself (10) or b^2 (100) skips the halving step that defines the method.",
  },
  {
    n: 2, type: "mc",
    question: "What constant completes the square for x^2 + 8x + ___?",
    choices: ["64", "4", "16", "8"], answer: "16",
    hints: [
      "The constant is (b / 2)^2, with b = 8.",
      "Half of 8 is 4.",
      "Square the half: 4^2.",
    ],
    wrongFeedback:
      "Half of 8 is 4, and 4^2 = 16, so x^2 + 8x + 16 = (x + 4)^2. The answer 64 is 8^2 - it forgets to halve b first - and 4 is the half itself, not squared.",
  },
  {
    n: 3, type: "short",
    question: "Rewrite x^2 + 4x + 3 in vertex form.",
    answer: "(x + 2)^2 - 1", accept: ["(x+2)^2-1", "(x + 2)^2 - 1"],
    hints: [
      "Half of 4 is 2, and 2^2 = 4, so x^2 + 4x + 4 = (x + 2)^2.",
      "The original constant is 3, which is 4 - 1.",
      "Write the squared binomial, then adjust by the difference: -1.",
    ],
    wrongFeedback:
      "Completing the square: (x + 2)^2 uses the constant 4, but the original constant is 3, so subtract the extra 1: (x + 2)^2 - 1. Expanding checks it: x^2 + 4x + 4 - 1 = x^2 + 4x + 3. Forgetting the -1 adjustment is the classic error here.",
  },
  {
    n: 4, type: "short",
    question: "What is the minimum value of y = (x - 5)^2 + 2?",
    answer: "2", accept: ["2"],
    hints: [
      "The squared part (x - 5)^2 is always 0 or greater.",
      "The output is smallest when the squared part equals 0.",
      "At that point the output is just the constant added at the end.",
    ],
    wrongFeedback:
      "The minimum occurs when (x - 5)^2 = 0 (at x = 5), giving y = 0 + 2 = 2. The minimum value is the constant k = 2 - the 5 locates WHERE the minimum happens (x = 5), not what its value is.",
  },
  {
    n: 5, type: "short",
    question: "At what x-value does y = (x - 7)^2 + 1 reach its minimum?",
    answer: "7", accept: ["7", "x = 7"],
    hints: [
      "The minimum is where the squared part equals 0.",
      "Set the inside of the square to 0: x - 7 = 0.",
      "Solve for x.",
    ],
    wrongFeedback:
      "The squared part is 0 when x - 7 = 0, i.e. at x = 7, and that is where the minimum value 1 occurs. In vertex form (x - h)^2 + k, the vertex is (h, k) - the sign inside the parentheses flips, so h = 7, not -7.",
  },
  {
    n: 6, type: "mc",
    question: "What is the vertex form of x^2 - 6x + 10?",
    choices: ["(x - 3)^2 - 1", "(x - 3)^2 + 1", "(x + 3)^2 + 1", "(x - 6)^2 + 10"], answer: "(x - 3)^2 + 1",
    hints: [
      "Half of -6 is -3, and (-3)^2 = 9, so x^2 - 6x + 9 = (x - 3)^2.",
      "The original constant 10 is 9 + 1.",
      "Pick the form whose expansion gives back x^2 - 6x + 10.",
    ],
    wrongFeedback:
      "x^2 - 6x + 10 = (x - 3)^2 + 1: expanding gives x^2 - 6x + 9 + 1 = x^2 - 6x + 10. The form (x - 3)^2 - 1 expands to a constant of 8, and (x + 3)^2 flips the sign of the middle term - always check by expanding.",
  },
  {
    n: 7, type: "short",
    question: "What constant completes the square for x^2 - 12x + ___?",
    answer: "36", accept: ["36"],
    hints: [
      "The constant is (b / 2)^2, with b = -12.",
      "Half of -12 is -6.",
      "Square it: (-6)^2 - a square is positive.",
    ],
    wrongFeedback:
      "Half of -12 is -6, and (-6)^2 = 36, so x^2 - 12x + 36 = (x - 6)^2. The constant is positive even though b is negative, because it is a square.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo writes: \"x^2 + 10x + 9 = (x + 5)^2 + 9.\" Find Leo's mistake: what is the correct vertex form?",
    answer: "(x + 5)^2 - 16", accept: ["(x+5)^2-16", "(x + 5)^2 - 16"],
    hints: [
      "Expand Leo's version: (x + 5)^2 + 9 = x^2 + 10x + 25 + 9 - compare constants.",
      "The squared binomial already brings a constant of 25.",
      "The target constant is 9, so the adjustment is 9 - 25.",
    ],
    wrongFeedback:
      "Leo kept the original constant 9 without adjusting for the 25 inside (x + 5)^2: his version expands to x^2 + 10x + 34. The correct form is (x + 5)^2 - 16, since 25 - 16 = 9. Completing the square always changes the constant - it must be rebalanced.",
  },
  {
    n: 9, type: "mc",
    question: "For y = (x - 2)^2 + 7, which statement is correct?",
    choices: ["It has a maximum value of 7", "It has a minimum value of 7", "It has a minimum value of 2", "It has a maximum value of 2"], answer: "It has a minimum value of 7",
    hints: [
      "There is no negative sign in front of the square, so the parabola opens upward.",
      "An upward-opening parabola has a minimum, at its vertex (2, 7).",
      "The minimum VALUE is the y-coordinate of the vertex.",
    ],
    wrongFeedback:
      "The parabola opens upward (the squared term is positive), so the vertex (2, 7) is a lowest point: a minimum value of 7. The 2 is the x-coordinate of the vertex - where the minimum occurs - not the minimum value itself.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Rewrite x^2 + 2x + 5 in vertex form. (b) What is its minimum value?",
    answer: "(a) (x + 1)^2 + 4 (b) 4", accept: ["(x + 1)^2 + 4; 4", "(x+1)^2+4 and 4", "Vertex form (x + 1)^2 + 4, minimum value 4"],
    hints: [
      "For (a): half of 2 is 1, and 1^2 = 1, so the square is (x + 1)^2. Adjust the constant: 5 = 1 + 4.",
      "For (b): in vertex form (x - h)^2 + k, the minimum value is k.",
      "Your vertex form ends in + 4 - that constant is the minimum value.",
    ],
    wrongFeedback:
      "Part (a): x^2 + 2x + 5 = (x + 1)^2 + 4, because (x + 1)^2 = x^2 + 2x + 1 and 1 + 4 = 5. Part (b): the squared part is never negative, so the smallest output is the constant 4, the minimum value.",
  },
];

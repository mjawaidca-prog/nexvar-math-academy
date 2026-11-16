// Lesson ONMPMU02 L2 - ON MPM2D A3.3 + A3.4: the connection between the
// factors of a quadratic expression and the x-intercepts (zeros) of the
// graph, y = a(x - r)(x - s); interpreting real and non-real roots.
import type { PracticeItem } from "../u04";
import type { ONMPMU02LessonData } from "./index";

export const ONMPMU02L2_GOAL =
  "I can move between the factored form y = a(x - r)(x - s) and the zeros of a parabola, and I can tell whether a quadratic equation has two real roots, one repeated real root, or non-real roots.";

export const ONMPMU02L2_VOCAB = [
  { term: "Factored form", def: "a quadratic written as y = a(x - r)(x - s). The numbers r and s are exactly the zeros of the relation." },
  { term: "Root of an equation", def: "a value of x that makes the equation true. For y = ax^2 + bx + c, the roots of ax^2 + bx + c = 0 are the zeros of the relation - the x-intercepts of its graph." },
  { term: "Non-real roots", def: "when the parabola never crosses the x-axis, the equation has no real roots (its roots are non-real). The graph and the algebra agree: no crossing, no real solution." },
  { term: "Repeated root", def: "when the parabola just touches the x-axis at its vertex, the equation has one real root counted twice, e.g. (x - 2)^2 = 0 has the repeated root x = 2." },
];

export const ONMPMU02L2_TEACHING: ONMPMU02LessonData["teaching"] = {
  workedExample:
    "Connect factors to zeros with y = x^2 - x - 6. Factor: y = (x - 3)(x + 2). A product is zero exactly when one of its factors is zero, so set each factor to 0: x - 3 = 0 gives x = 3, and x + 2 = 0 gives x = -2. So the zeros are 3 and -2, and the graph crosses the x-axis at (3, 0) and (-2, 0). In the form y = a(x - r)(x - s), the zeros r and s are read straight off - with the sign flipped from how they appear inside the brackets. The reverse also holds: knowing the zeros rebuilds the factors. Contrast: y = x^2 + 4 has vertex (0, 4) and opens upward, so it never reaches the x-axis - the equation x^2 + 4 = 0 has non-real roots. The method works because 'y = 0 on the graph' and 'the product of the factors is 0' are the same statement.",
  selfExplanation: {
    prompt: "Why do the zeros of y = (x - 3)(x + 2) come from setting each factor equal to zero separately?",
    choices: [
      "Because factors are always set to zero one at a time by convention, as a standard rule of algebra",
      "A product equals zero exactly when at least one factor is zero, and y = 0 is exactly where the graph meets the x-axis",
      "Because 3 and -2 are the only numbers that make brackets",
    ],
    answer: "A product equals zero exactly when at least one factor is zero, and y = 0 is exactly where the graph meets the x-axis",
  },
  paired:
    "y = (x + 5)(x - 2) is already factored: the zeros are -5 and 2, since x + 5 = 0 gives x = -5 and x - 2 = 0 gives x = 2 -> zeros -5 and 2",
  faded:
    "The zeros of y = (x - 7)(x + 3) are ___ and ___ -> 7; -3",
};

export const ONMPMU02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What are the zeros of y = (x - 8)(x + 1)? Give both values.",
    answer: "8 and -1", accept: ["8, -1", "-1 and 8", "x = 8 and x = -1"],
    hints: [
      "Set each factor equal to zero.",
      "x - 8 = 0 gives one zero; x + 1 = 0 gives the other.",
      "The zeros are 8 and -1.",
    ],
    wrongFeedback:
      "x - 8 = 0 gives x = 8 and x + 1 = 0 gives x = -1. In y = a(x - r)(x - s) the zeros are r and s with signs flipped from the brackets: 8 and -1.",
  },
  {
    n: 2, type: "mc",
    question: "If x = 4 is a zero of a quadratic, which factor must appear in its factored form?",
    choices: ["(x - 4)", "(x + 4)", "(x - 0)"],
    answer: "(x - 4)",
    hints: [
      "A zero r corresponds to the factor (x - r).",
      "Substitute r = 4.",
      "The factor is (x - 4), since it equals zero at x = 4.",
    ],
    wrongFeedback:
      "Each zero r gives a factor (x - r), because that factor is zero exactly when x = r. For r = 4 the factor is (x - 4). (x + 4) would give the zero -4.",
  },
  {
    n: 3, type: "short",
    question: "A quadratic with a = 1 has zeros -3 and 5. Write its equation in factored form.",
    answer: "y = (x + 3)(x - 5)", accept: ["y=(x+3)(x-5)", "(x + 3)(x - 5)", "y = (x - 5)(x + 3)"],
    hints: [
      "Each zero r gives a factor (x - r).",
      "Zero -3 gives (x + 3); zero 5 gives (x - 5).",
      "y = (x + 3)(x - 5).",
    ],
    wrongFeedback:
      "Zero -3 gives the factor (x - (-3)) = (x + 3), and zero 5 gives (x - 5). With a = 1: y = (x + 3)(x - 5).",
  },
  {
    n: 4, type: "short",
    question: "Expand (x - 2)(x - 6) into standard form y = ax^2 + bx + c.",
    answer: "y = x^2 - 8x + 12", accept: ["x^2 - 8x + 12", "y=x^2-8x+12"],
    hints: [
      "Multiply out: x(x - 6) - 2(x - 6).",
      "The x-terms combine to -6x - 2x = -8x, and (-2)(-6) = 12.",
      "y = x^2 - 8x + 12.",
    ],
    wrongFeedback:
      "Expanding: (x - 2)(x - 6) = x^2 - 6x - 2x + 12 = x^2 - 8x + 12. Note the zeros 2 and 6 sum to 8 and multiply to 12 - a useful check.",
  },
  {
    n: 5, type: "mc",
    question: "The parabola y = x^2 + 2x + 5 has vertex (-1, 4) and opens upward. How many x-intercepts does it have?",
    choices: ["None - it never reaches the x-axis", "One - it touches at (-1, 0)", "Two - it crosses on both sides of the vertex"],
    answer: "None - it never reaches the x-axis",
    hints: [
      "The vertex is the lowest point of an upward parabola.",
      "The lowest point has y = 4, which is above the x-axis.",
      "If the lowest point is above the axis, the graph never crosses it.",
    ],
    wrongFeedback:
      "An upward parabola's lowest point is its vertex, (-1, 4). Since even the lowest point is above the x-axis, the graph has no x-intercepts and x^2 + 2x + 5 = 0 has non-real roots.",
  },
  {
    n: 6, type: "short",
    question: "Solve x^2 - 9 = 0. Give both solutions.",
    answer: "3 and -3", accept: ["3, -3", "-3 and 3", "x = 3 and x = -3"],
    hints: [
      "Factor as a difference of squares: (x - 3)(x + 3) = 0.",
      "Set each factor to zero.",
      "x = 3 or x = -3.",
    ],
    wrongFeedback:
      "x^2 - 9 = (x - 3)(x + 3) = 0, so x = 3 or x = -3. Both are needed: the parabola crosses the x-axis at two points.",
  },
  {
    n: 7, type: "mc",
    question: "An equation has non-real roots. What does that tell you about the graph of the corresponding relation?",
    choices: [
      "The parabola does not cross or touch the x-axis",
      "The parabola crosses the x-axis twice",
      "The parabola is a straight line",
    ],
    answer: "The parabola does not cross or touch the x-axis",
    hints: [
      "Roots of the equation are the x-intercepts of the graph.",
      "Non-real roots means there are no real x-values where y = 0.",
      "So the graph never meets the x-axis.",
    ],
    wrongFeedback:
      "Roots and x-intercepts are the same thing viewed algebraically and graphically. Non-real roots means y is never 0 for real x - the parabola stays entirely above or below the x-axis.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = (x + 6)(x + 2): (a) What are the zeros? (b) What is the y-intercept?",
    answer: "(a) -6 and -2 (b) 12",
    accept: ["-6 and -2; 12", "(a) -6, -2 (b) 12", "-6 and -2 and 12"],
    hints: [
      "(a) Set each factor to zero. (b) Set x = 0 and multiply the constants.",
      "(a) x = -6 and x = -2. (b) (0 + 6)(0 + 2) = 6 x 2.",
      "(a) -6 and -2. (b) 12.",
    ],
    wrongFeedback:
      "(a) x + 6 = 0 gives -6 and x + 2 = 0 gives -2. (b) At x = 0, y = (6)(2) = 12, so the y-intercept is 12.",
  },
  {
    n: 9, type: "short",
    question: "Factor x^2 + 7x + 12 into two brackets.",
    answer: "(x + 3)(x + 4)", accept: ["(x+3)(x+4)", "(x + 4)(x + 3)"],
    hints: [
      "Find two numbers that multiply to 12 and add to 7.",
      "The pair is 3 and 4: 3 x 4 = 12 and 3 + 4 = 7.",
      "(x + 3)(x + 4).",
    ],
    wrongFeedback:
      "You need two numbers with product 12 and sum 7: 3 and 4. So x^2 + 7x + 12 = (x + 3)(x + 4), and the zeros are -3 and -4.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Tia says: 'x^2 - 4x + 4 = 0 has two different real roots, because it is a quadratic.' Is she right?",
    choices: [
      "No - x^2 - 4x + 4 = (x - 2)^2, so there is one repeated real root, x = 2",
      "Yes - every quadratic equation has two different real roots",
      "No - the equation has no roots at all",
    ],
    answer: "No - x^2 - 4x + 4 = (x - 2)^2, so there is one repeated real root, x = 2",
    hints: [
      "Try factoring x^2 - 4x + 4 first.",
      "It is a perfect square: (x - 2)^2.",
      "A squared factor set to zero gives the same root twice - the graph touches the axis at its vertex.",
    ],
    wrongFeedback:
      "Quadratics can have two real roots, one repeated root, or non-real roots. Here x^2 - 4x + 4 = (x - 2)^2, so the only root is x = 2, counted twice - the parabola touches the x-axis at its vertex.",
  },
];

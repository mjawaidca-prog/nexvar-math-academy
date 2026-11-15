// Lesson USALG1U02 L1 - Algebra I HSF-IF.C.7a (graphing quadratic functions)
import type { PracticeItem } from "../u04";
import type { USALG1U02LessonData } from "./index";

export const USALG1U02L1_GOAL =
  "I can graph a parabola from a table or an equation, and I can identify its vertex, axis of symmetry, intercepts, and maximum or minimum value.";

export const USALG1U02L1_VOCAB = [
  { term: "Parabola", def: "the U-shaped graph of a quadratic function; it opens upward when the x^2 coefficient is positive and downward when it is negative." },
  { term: "Vertex", def: "the turning point of a parabola: the lowest point if it opens upward, the highest point if it opens downward." },
  { term: "Axis of symmetry", def: "the vertical line through the vertex that splits the parabola into two mirror halves; for f(x) = x^2 + bx + c it is the line x = -b / 2." },
  { term: "x-intercept", def: "a point where the graph crosses the x-axis, found by solving f(x) = 0; a parabola can have 0, 1 or 2 x-intercepts." },
];

export const USALG1U02L1_TEACHING: USALG1U02LessonData["teaching"] = {
  workedExample:
    "Graph f(x) = x^2 - 4x + 3 from a table. x = 0, 1, 2, 3, 4 gives f(x) = 3, 0, -1, 0, 3. Plot the points and join them with a smooth U-shaped curve - a parabola. Read the features off the graph: the lowest point is the VERTEX (2, -1), so the minimum value is -1. The vertical line through the vertex, x = 2, is the AXIS OF SYMMETRY - note the table is symmetric around it (f(0) = f(4) = 3 and f(1) = f(3) = 0). The graph crosses the x-axis at x = 1 and x = 3, so the X-INTERCEPTS are 1 and 3, and it crosses the y-axis at 3. The axis can also be found from the equation: x = -b / 2 = -(-4) / 2 = 2.",
  selfExplanation: {
    prompt: "In the table for f(x) = x^2 - 4x + 3, f(0) and f(4) are both 3 because...",
    choices: [
      "Tables always repeat their first value at the end",
      "x = 0 and x = 4 sit the same distance from the axis of symmetry x = 2",
      "The function was carefully designed so that the two outside values of every possible table would always come out exactly equal to each other",
    ],
    answer: "x = 0 and x = 4 sit the same distance from the axis of symmetry x = 2",
  },
  paired:
    "For g(x) = x^2 - 2x, build values at x = 0, 1, 2 and name the vertex. -> g(0) = 0, g(1) = -1, g(2) = 0. The lowest point is the vertex (1, -1), and the axis of symmetry is x = 1.",
  faded:
    "\"For h(x) = x^2 - 6x + 5, the axis of symmetry is x = -b / 2 = -(-6) / 2 = ___\" -> 3",
};

export const USALG1U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the y-intercept of f(x) = x^2 - 4x + 3? (Evaluate f(0).)",
    answer: "3", accept: ["3", "(0, 3)"],
    hints: [
      "The y-intercept is the value of the function at x = 0.",
      "Substitute x = 0: every term with x in it becomes 0.",
      "Only the constant term survives: f(0) = 3.",
    ],
    wrongFeedback:
      "f(0) = 0 - 0 + 3 = 3, so the y-intercept is 3. Setting x = 0 removes the x^2 and x terms entirely - the constant term alone gives the y-intercept of any quadratic in this form.",
  },
  {
    n: 2, type: "mc",
    question: "What is the vertex of the parabola y = x^2?",
    choices: ["(1, 1)", "(0, 0)", "(0, 1)", "(2, 4)"], answer: "(0, 0)",
    hints: [
      "The vertex is the turning point - the lowest point of this upward-opening parabola.",
      "x^2 is never negative, and it equals 0 only at x = 0.",
      "The smallest possible output is 0, reached at x = 0.",
    ],
    wrongFeedback:
      "y = x^2 has its smallest value, 0, at x = 0, so the vertex is (0, 0). Points like (1, 1) and (2, 4) lie on the parabola but are not its turning point.",
  },
  {
    n: 3, type: "short",
    question: "What is the equation of the axis of symmetry of f(x) = x^2 - 6x + 5?",
    answer: "x = 3", accept: ["x=3", "3"],
    hints: [
      "Use x = -b / 2, where b is the coefficient of x.",
      "Here b = -6, so -b = 6.",
      "Compute: 6 / 2.",
    ],
    wrongFeedback:
      "The axis is x = -b / 2 = -(-6) / 2 = 3. Dropping the negative sign on b gives x = -3, which is the mirror-image line - the sign of b is the most common slip in this formula.",
  },
  {
    n: 4, type: "short",
    question: "What is f(5) for f(x) = x^2 - 4x + 3?",
    answer: "8", accept: ["8"],
    hints: [
      "Substitute x = 5 into each term.",
      "25 - 20 + 3: compute the square first, then the product 4 x 5.",
      "Add the three results: 25 - 20 + 3.",
    ],
    wrongFeedback:
      "f(5) = 25 - 20 + 3 = 8. Squaring only part of the expression, or computing 4 x 5 as 9, breaks the evaluation - work term by term: x^2 = 25, -4x = -20, constant 3.",
  },
  {
    n: 5, type: "mc",
    question: "Does the parabola y = x^2 - 4x + 3 have a maximum value or a minimum value?",
    choices: ["A maximum, because the vertex is below the x-axis", "A minimum, because it opens upward", "A maximum, because it opens upward", "Neither, because parabolas have neither"], answer: "A minimum, because it opens upward",
    hints: [
      "Look at the sign of the x^2 coefficient: positive means the parabola opens upward.",
      "An upward-opening parabola has a lowest point, not a highest point.",
      "The vertex is that lowest point.",
    ],
    wrongFeedback:
      "The x^2 coefficient is +1 (positive), so the parabola opens upward and its vertex is a lowest point - a minimum. Opening direction, not the vertex's position relative to the x-axis, decides maximum versus minimum.",
  },
  {
    n: 6, type: "short",
    question: "What is the vertex of y = x^2 - 2x + 1? Give it as (x, y).",
    answer: "(1, 0)", accept: ["(1,0)", "1, 0"],
    hints: [
      "First find the axis: x = -b / 2 with b = -2.",
      "The axis is x = 1. Now evaluate the function at x = 1.",
      "Compute: 1 - 2 + 1.",
    ],
    wrongFeedback:
      "The axis is x = -(-2) / 2 = 1, and y = 1 - 2 + 1 = 0 at x = 1, so the vertex is (1, 0). The vertex needs BOTH coordinates: the axis gives x, and evaluating the function gives y.",
  },
  {
    n: 7, type: "mc",
    question: "What are the x-intercepts of y = x^2 - 5x + 6?",
    choices: ["-2 and -3", "2 and 3", "5 and 6", "0 and 6"], answer: "2 and 3",
    hints: [
      "x-intercepts are where y = 0: solve x^2 - 5x + 6 = 0.",
      "Factor: find two numbers that multiply to 6 and add to -5.",
      "The factors are (x - 2)(x - 3), so set each factor to 0.",
    ],
    wrongFeedback:
      "x^2 - 5x + 6 = (x - 2)(x - 3) = 0 gives x = 2 and x = 3. The pair -2 and -3 would come from (x + 2)(x + 3), which expands to x^2 + 5x + 6 - the signs of the middle term must match.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"The vertex of y = x^2 + 4x + 3 is (2, -1).\" Find Priya's mistake: what is the correct x-coordinate of the vertex?",
    answer: "-2", accept: ["-2", "x = -2", "Priya dropped the sign. The axis is x = -(4) / 2 = -2, so the vertex x-coordinate is -2."],
    hints: [
      "Check the axis formula with b = +4 this time.",
      "x = -b / 2 = -(4) / 2.",
      "The negative sign in the formula applies to the whole b.",
    ],
    wrongFeedback:
      "Priya computed b / 2 instead of -b / 2. With b = +4, the axis is x = -4 / 2 = -2, so the vertex has x-coordinate -2 (and indeed (-2)^2 + 4(-2) + 3 = -1, so the vertex is (-2, -1)). The leading negative sign in -b / 2 cannot be skipped.",
  },
  {
    n: 9, type: "short",
    question: "What is f(-1) for f(x) = x^2 - 4x + 3?",
    answer: "8", accept: ["8"],
    hints: [
      "Substitute x = -1 carefully - watch the signs.",
      "(-1)^2 = 1 and -4 x (-1) = +4.",
      "Add: 1 + 4 + 3.",
    ],
    wrongFeedback:
      "f(-1) = (-1)^2 - 4(-1) + 3 = 1 + 4 + 3 = 8. The trap is the middle term: -4 times -1 is +4, not -4, and (-1)^2 is +1, not -1.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For y = x^2 + 6x + 8: (a) What is the equation of the axis of symmetry? (b) What is the y-coordinate of the vertex (the minimum value)?",
    answer: "(a) x = -3 (b) -1", accept: ["x = -3; -1", "(a) x=-3 (b) -1", "Axis x = -3 and minimum value -1"],
    hints: [
      "For (a): x = -b / 2 with b = 6. For (b): evaluate the function at that x.",
      "(a) -6 / 2 = -3. (b) Substitute x = -3: 9 - 18 + 8.",
      "Compute 9 - 18 + 8 for the vertex's y-coordinate.",
    ],
    wrongFeedback:
      "Part (a): the axis is x = -6 / 2 = -3. Part (b): at x = -3, y = 9 - 18 + 8 = -1, so the minimum value is -1. Both parts are needed: the axis locates the vertex horizontally, and evaluating gives its height.",
  },
];

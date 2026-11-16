// Lesson ONMPMU01 L5 - ON MPM2D A2.2: explain the roles of a, h, and k in
// y = a(x - h)^2 + k, identify the vertex and the axis of symmetry.
import type { PracticeItem } from "../u04";
import type { ONMPMU01LessonData } from "./index";

export const ONMPMU01L5_GOAL =
  "I can explain the roles of a, h, and k in y = a(x - h)^2 + k, and I can state the vertex and the equation of the axis of symmetry from the equation.";

export const ONMPMU01L5_VOCAB = [
  { term: "Vertex form", def: "a quadratic written as y = a(x - h)^2 + k. It displays the vertex (h, k) and the axis of symmetry x = h directly." },
  { term: "Role of a", def: "a decides the opening direction (a > 0 up, a < 0 down) and the width (|a| > 1 narrower, 0 < |a| < 1 wider than y = x^2)." },
  { term: "Roles of h and k", def: "h shifts the graph horizontally (vertex at x = h) and k shifts it vertically (vertex at y = k). Together they place the vertex at (h, k)." },
  { term: "Maximum / minimum value", def: "the y-value of the vertex, k: a minimum when the parabola opens upward, a maximum when it opens downward." },
];

export const ONMPMU01L5_TEACHING: ONMPMU01LessonData["teaching"] = {
  workedExample:
    "Describe y = 2(x - 3)^2 - 5 completely. Read the parameters: a = 2, h = 3, k = -5. Role of a: a = 2 > 0, so the parabola opens UPWARD, and since |a| > 1 it is NARROWER than y = x^2 (a vertical stretch by 2). Role of h: the graph of y = x^2 shifts RIGHT 3. Role of k: it shifts DOWN 5. Vertex: (h, k) = (3, -5). Axis of symmetry: x = h = 3. Because it opens upward, the vertex is the lowest point, so the MINIMUM value is -5. This reading always works because vertex form is built from y = x^2 by exactly these three moves - stretch/flip by a, shift by h, shift by k - so the equation is a complete description of the graph.",
  selfExplanation: {
    prompt: "In y = 2(x - 3)^2 - 5, why is the vertex (3, -5) and not (-3, -5)?",
    choices: [
      "The form is (x - h), so h = 3 makes the squared part zero at x = 3 - the vertex sits at positive 3",
      "The vertex always uses the opposite sign of every number that appears anywhere in the equation",
      "Because k is negative, h must be read as positive",
    ],
    answer: "The form is (x - h), so h = 3 makes the squared part zero at x = 3 - the vertex sits at positive 3",
  },
  paired:
    "Describe y = -(x + 1)^2 + 4 -> a = -1: opens downward, same width as y = x^2, reflected in the x-axis. h = -1: shift left 1. k = 4: shift up 4. Vertex (-1, 4), axis x = -1, maximum value 4",
  faded:
    "For y = (1/2)(x - 2)^2 + 3: the vertex is ___ and the equation of the axis of symmetry is ___ -> (2, 3); x = 2",
};

export const ONMPMU01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the vertex of y = 3(x - 5)^2 + 2? Give the coordinates.",
    answer: "(5, 2)", accept: ["(5,2)", "5, 2"],
    hints: [
      "In y = a(x - h)^2 + k, the vertex is (h, k).",
      "Here h = 5 and k = 2.",
      "The vertex is (5, 2).",
    ],
    wrongFeedback:
      "Vertex form shows the vertex directly as (h, k). With h = 5 and k = 2, the vertex is (5, 2). The value of a does not move the vertex.",
  },
  {
    n: 2, type: "short",
    question: "What is the equation of the axis of symmetry of y = -(x + 4)^2 - 1?",
    answer: "x = -4", accept: ["x=-4", "-4"],
    hints: [
      "The axis is x = h.",
      "(x + 4) is (x - (-4)), so h = -4.",
      "The axis of symmetry is x = -4.",
    ],
    wrongFeedback:
      "The axis of symmetry is the vertical line through the vertex, x = h. Since (x + 4) = (x - (-4)), h = -4 and the axis is x = -4.",
  },
  {
    n: 3, type: "mc",
    question: "In y = a(x - h)^2 + k, what does the parameter k do to the graph of y = x^2?",
    choices: [
      "Shifts it vertically: up if k > 0, down if k < 0",
      "Shifts it horizontally: right if k > 0, left if k < 0",
      "Reflects it in the x-axis",
    ],
    answer: "Shifts it vertically: up if k > 0, down if k < 0",
    hints: [
      "k is added to the whole squared expression, so it adds to every y-value.",
      "Adding to y-values moves points up or down.",
      "k is the vertical shift - it is also the y-coordinate of the vertex.",
    ],
    wrongFeedback:
      "k is added after squaring, so it raises or lowers every point: a vertical shift. The horizontal shift is h's job, and reflection is the sign of a.",
  },
  {
    n: 4, type: "short",
    question: "What is the maximum value of y = -2(x - 1)^2 + 9?",
    answer: "9", accept: ["9", "max = 9"],
    hints: [
      "a = -2 is negative, so the parabola opens downward and the vertex is the top.",
      "The maximum value is the y-coordinate of the vertex, which is k.",
      "k = 9, so the maximum value is 9.",
    ],
    wrongFeedback:
      "The vertex is (1, 9) and the parabola opens downward, so 9 is the largest y-value the relation reaches: the maximum value is 9.",
  },
  {
    n: 5, type: "short",
    question: "Write the equation, in vertex form with a = 1, of a parabola with vertex (2, -3) that opens upward.",
    answer: "y = (x - 2)^2 - 3", accept: ["y=(x-2)^2-3", "(x - 2)^2 - 3"],
    hints: [
      "Use y = a(x - h)^2 + k with the vertex as (h, k).",
      "h = 2, k = -3, a = 1.",
      "y = (x - 2)^2 - 3.",
    ],
    wrongFeedback:
      "Substitute the vertex (h, k) = (2, -3) and a = 1 into y = a(x - h)^2 + k: y = (x - 2)^2 - 3. Note k = -3 is written as - 3 at the end.",
  },
  {
    n: 6, type: "mc",
    question: "What is the vertex of y = (x + 6)^2 - 2?",
    choices: ["(-6, -2)", "(6, -2)", "(-6, 2)"],
    answer: "(-6, -2)",
    hints: [
      "The vertex is (h, k), and (x + 6) means h = -6.",
      "k is the number added at the end: -2.",
      "The vertex is (-6, -2).",
    ],
    wrongFeedback:
      "(x + 6) = (x - (-6)), so h = -6, and k = -2. The vertex is (h, k) = (-6, -2).",
  },
  {
    n: 7, type: "short",
    question: "For y = -3(x - 2)^2 + 1: (a) Does the parabola open upward or downward? (b) Is it narrower or wider than y = x^2?",
    answer: "(a) Downward (b) Narrower",
    accept: ["Downward; narrower", "downward and narrower", "(a) downward (b) narrower"],
    hints: [
      "(a) The sign of a = -3 decides the opening. (b) Compare |a| with 1.",
      "(a) Negative a opens downward. (b) |a| = 3 > 1.",
      "(a) Downward. (b) Narrower - a vertical stretch.",
    ],
    wrongFeedback:
      "(a) a = -3 < 0, so the parabola opens downward. (b) |a| = 3 > 1 stretches the graph vertically, making it narrower than y = x^2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = 4(x + 2)^2 - 7: (a) What is the vertex? (b) What is the equation of the axis of symmetry?",
    answer: "(a) (-2, -7) (b) x = -2",
    accept: ["(-2, -7); x = -2", "(a) (-2,-7) (b) x=-2", "-2, -7 and x = -2"],
    hints: [
      "The vertex is (h, k) and the axis is x = h.",
      "(x + 2) means h = -2; k = -7.",
      "(a) (-2, -7). (b) x = -2.",
    ],
    wrongFeedback:
      "(x + 2) = (x - (-2)), so h = -2 and k = -7. (a) The vertex is (-2, -7). (b) The axis of symmetry is x = -2.",
  },
  {
    n: 9, type: "short",
    question: "Find the value of y = 2(x - 1)^2 + 3 when x = 3.",
    answer: "11", accept: ["11", "y = 11"],
    hints: [
      "Substitute x = 3: first compute (3 - 1)^2.",
      "(3 - 1)^2 = 4, then 2 x 4 + 3.",
      "2 x 4 + 3 = 11.",
    ],
    wrongFeedback:
      "Substituting x = 3: y = 2(3 - 1)^2 + 3 = 2(4) + 3 = 11.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which equation gives a parabola with vertex (-1, 5) that opens downward?",
    choices: [
      "y = -(x + 1)^2 + 5",
      "y = -(x - 1)^2 + 5",
      "y = (x + 1)^2 + 5",
    ],
    answer: "y = -(x + 1)^2 + 5",
    hints: [
      "Opening downward needs a negative a.",
      "Vertex (-1, 5) needs h = -1, which is written as (x + 1).",
      "Only the first choice has both a < 0 and (x + 1).",
    ],
    wrongFeedback:
      "The vertex (-1, 5) requires (x - (-1)) = (x + 1) and + 5, and opening downward requires a negative a. Only y = -(x + 1)^2 + 5 has all three.",
  },
];

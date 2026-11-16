// Lesson ONMPMU02 L1 - ON MPM2D A2.3 + A2.4: sketch, by hand, the graph
// of y = a(x - h)^2 + k by applying transformations to y = x^2, and
// determine the vertex-form equation of a given parabola.
import type { PracticeItem } from "../u04";
import type { ONMPMU02LessonData } from "./index";

export const ONMPMU02L1_GOAL =
  "I can sketch the graph of y = a(x - h)^2 + k by transforming y = x^2, and I can write the vertex-form equation of a parabola from its vertex, opening, and a point it passes through.";

export const ONMPMU02L1_VOCAB = [
  { term: "Sketch", def: "a hand-drawn graph that shows the key features accurately - vertex, axis of symmetry, intercepts, opening direction and shape - without plotting every point." },
  { term: "Key points from y = x^2", def: "the points (0, 0), (1, 1), (2, 4) and their mirrors (-1, 1), (-2, 4). Transforming these points sketches any vertex-form parabola quickly." },
  { term: "Determining a", def: "if the vertex (h, k) and one other point (x, y) are known, substitute the point into y = a(x - h)^2 + k and solve for a." },
];

export const ONMPMU02L1_TEACHING: ONMPMU02LessonData["teaching"] = {
  workedExample:
    "Sketch y = (x - 2)^2 - 3. Step 1: Vertex (2, -3) - plot it first; the axis of symmetry is x = 2. Step 2: a = 1, so the shape matches y = x^2: it opens upward with the same width. Step 3: Transform the key points of y = x^2 by shifting right 2 and down 3: (0, 0) goes to (2, -3) (the vertex), (1, 1) goes to (3, -2), (2, 4) goes to (4, 1), and by symmetry (-1, 1) goes to (1, -2) and (-2, 4) goes to (0, 1). Step 4: The y-intercept is 1 (the point (0, 1) is already on the list). Draw a smooth U through (0, 1), (1, -2), (2, -3), (3, -2), (4, 1). The method works because a vertex-form parabola is exactly y = x^2 moved and possibly stretched - so its points are the old points, moved the same way.",
  selfExplanation: {
    prompt: "When sketching y = (x - 2)^2 - 3, why is it enough to transform the points of y = x^2 instead of building a whole new table?",
    choices: [
      "Tables of values are not allowed in sketches, so every sketch has to be drawn from transformed points instead",
      "Because a = 0 in this equation",
      "Vertex form is y = x^2 after shifts and a stretch, so every point of the new graph is a point of y = x^2 moved by the same shift",
    ],
    answer: "Vertex form is y = x^2 after shifts and a stretch, so every point of the new graph is a point of y = x^2 moved by the same shift",
  },
  paired:
    "A parabola has vertex (-1, 4), opens downward, and has the same width as y = x^2. Write its equation -> a = -1, h = -1, k = 4, so y = -(x + 1)^2 + 4",
  faded:
    "To sketch y = -2(x + 3)^2 + 1: the vertex is ___ , the axis of symmetry is x = -3, and the parabola opens ___ -> (-3, 1); downward",
};

export const ONMPMU02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the y-intercept of y = (x - 1)^2 - 4?",
    answer: "-3", accept: ["-3", "y = -3"],
    hints: [
      "The y-intercept is the value at x = 0.",
      "y = (0 - 1)^2 - 4 = 1 - 4.",
      "The y-intercept is -3.",
    ],
    wrongFeedback:
      "Set x = 0: y = (0 - 1)^2 - 4 = 1 - 4 = -3. The y-intercept is -3.",
  },
  {
    n: 2, type: "short",
    question: "For y = (x - 2)^2 - 3, the point at x = 3 has y-value -2. By symmetry, what is the y-value at x = 1?",
    answer: "-2", accept: ["-2", "y = -2"],
    hints: [
      "The axis of symmetry is x = 2. Compare the distances of x = 3 and x = 1 from 2.",
      "Both are 1 unit from the axis, so they are mirror points.",
      "Mirror points have the same y-value: -2.",
    ],
    wrongFeedback:
      "x = 1 and x = 3 are both 1 unit from the axis x = 2, so they are mirror images and share the same y-value, -2. (Check: (1 - 2)^2 - 3 = -2.)",
  },
  {
    n: 3, type: "mc",
    question: "To sketch y = 3(x - 4)^2 + 2, which point should be plotted first?",
    choices: ["The vertex (4, 2)", "The y-intercept (0, 2)", "The point (3, 4)"],
    answer: "The vertex (4, 2)",
    hints: [
      "A sketch is anchored by the turning point.",
      "In vertex form the vertex is (h, k) = (4, 2).",
      "Plot the vertex first, then use the axis and key points.",
    ],
    wrongFeedback:
      "Every vertex-form sketch starts at the vertex (h, k) = (4, 2): it fixes the axis of symmetry x = 4 and the opening, and the rest of the points hang off it.",
  },
  {
    n: 4, type: "short",
    question: "A parabola has vertex (5, -1), opens upward, and is a vertical stretch of y = x^2 by a factor of 2. Write its equation in vertex form.",
    answer: "y = 2(x - 5)^2 - 1", accept: ["y=2(x-5)^2-1", "2(x - 5)^2 - 1"],
    hints: [
      "Use y = a(x - h)^2 + k with the vertex as (h, k).",
      "a = 2, h = 5, k = -1.",
      "y = 2(x - 5)^2 - 1.",
    ],
    wrongFeedback:
      "Substitute a = 2 and the vertex (h, k) = (5, -1): y = 2(x - 5)^2 - 1.",
  },
  {
    n: 5, type: "short",
    question: "A parabola has vertex (0, 3) and passes through (1, 5). Its equation is y = ax^2 + 3. Find a.",
    answer: "2", accept: ["2", "a = 2"],
    hints: [
      "The point (1, 5) must satisfy the equation - substitute it.",
      "5 = a(1)^2 + 3, so 5 = a + 3.",
      "a = 2.",
    ],
    wrongFeedback:
      "Substituting (1, 5): 5 = a(1) + 3, so a = 5 - 3 = 2. The equation is y = 2x^2 + 3.",
  },
  {
    n: 6, type: "mc",
    question: "A parabola is described as: opens upward, vertex (-2, -5), same width as y = x^2. Which equation matches?",
    choices: ["y = (x + 2)^2 - 5", "y = (x - 2)^2 - 5", "y = -(x + 2)^2 - 5"],
    answer: "y = (x + 2)^2 - 5",
    hints: [
      "Opens upward and same width means a = 1.",
      "Vertex (-2, -5) means h = -2, written as (x + 2), and k = -5.",
      "Only the first choice fits all three facts.",
    ],
    wrongFeedback:
      "a = 1 (upward, unstretched), h = -2 gives (x + 2), and k = -5. The matching equation is y = (x + 2)^2 - 5.",
  },
  {
    n: 7, type: "short",
    question: "What are the zeros of y = (x - 3)^2 - 9? Give both values.",
    answer: "0 and 6", accept: ["0, 6", "6 and 0", "x = 0 and x = 6"],
    hints: [
      "Set y = 0: (x - 3)^2 = 9.",
      "Take square roots: x - 3 = 3 or x - 3 = -3.",
      "x = 6 or x = 0.",
    ],
    wrongFeedback:
      "Setting y = 0 gives (x - 3)^2 = 9, so x - 3 = 3 or -3, giving x = 6 and x = 0. The zeros are 0 and 6 - symmetric about the axis x = 3, as they must be.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A parabola has vertex (1, 2) and passes through (3, 10). Its equation is y = a(x - 1)^2 + 2. Find a.",
    answer: "2", accept: ["2", "a = 2"],
    hints: [
      "Substitute the point (3, 10) into the equation.",
      "10 = a(3 - 1)^2 + 2, so 10 = 4a + 2.",
      "4a = 8, so a = 2.",
    ],
    wrongFeedback:
      "Substituting (3, 10): 10 = a(2)^2 + 2 = 4a + 2, so 4a = 8 and a = 2.",
  },
  {
    n: 9, type: "short",
    question: "What are the zeros of y = -(x + 4)^2 + 16? Give both values.",
    answer: "0 and -8", accept: ["0, -8", "-8 and 0", "x = 0 and x = -8"],
    hints: [
      "Set y = 0: (x + 4)^2 = 16.",
      "x + 4 = 4 or x + 4 = -4.",
      "x = 0 or x = -8.",
    ],
    wrongFeedback:
      "Setting y = 0: -(x + 4)^2 + 16 = 0 gives (x + 4)^2 = 16, so x + 4 = 4 or -4, and the zeros are 0 and -8.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which equation gives the parabola with vertex (-3, 7) that opens downward and is a vertical compression of y = x^2 by a factor of 1/2?",
    choices: [
      "y = -1/2(x + 3)^2 + 7",
      "y = -2(x + 3)^2 + 7",
      "y = 1/2(x - 3)^2 + 7",
    ],
    answer: "y = -1/2(x + 3)^2 + 7",
    hints: [
      "Opens downward: a is negative. Compression by 1/2: |a| = 1/2.",
      "Vertex (-3, 7): h = -3 is written (x + 3), k = 7.",
      "Only the first choice has a = -1/2 and the vertex (-3, 7).",
    ],
    wrongFeedback:
      "Downward with a compression factor of 1/2 means a = -1/2, and vertex (-3, 7) means (x + 3)^2 + 7. The equation is y = -1/2(x + 3)^2 + 7.",
  },
];

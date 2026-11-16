// Lesson ONMPMU01 L3 - ON MPM2D A1.3 + A1.4: key features of a parabola
// (axis of symmetry, vertex, y-intercept, zeros, max/min value), and
// comparing y = x^2 with y = 2^x, including zero and negative exponents.
import type { PracticeItem } from "../u04";
import type { ONMPMU01LessonData } from "./index";

export const ONMPMU01L3_GOAL =
  "I can identify the axis of symmetry, vertex, y-intercept, zeros, and maximum or minimum value of a parabola, and I can compare the growth of y = x^2 and y = 2^x, including what 2^0 and negative exponents mean.";

export const ONMPMU01L3_VOCAB = [
  { term: "Vertex", def: "the turning point of a parabola - its lowest point if it opens upward, its highest point if it opens downward." },
  { term: "Axis of symmetry", def: "the vertical line x = h through the vertex that splits the parabola into two mirror halves. It passes midway between the zeros." },
  { term: "Zeros", def: "the x-values where the parabola crosses the x-axis (y = 0). They are also called the x-intercepts or roots." },
  { term: "Negative exponent", def: "a negative exponent means a reciprocal: 2^-3 = 1/2^3 = 1/8. Also, any non-zero base to the power 0 equals 1, so 2^0 = 1." },
];

export const ONMPMU01L3_TEACHING: ONMPMU01LessonData["teaching"] = {
  workedExample:
    "Find every key feature of y = x^2 - 4x + 3. Factor: y = (x - 1)(x - 3), so the zeros are x = 1 and x = 3 (the parabola crosses the x-axis there). The axis of symmetry sits midway between the zeros: x = (1 + 3)/2 = 2. The vertex is on that line: at x = 2, y = 4 - 8 + 3 = -1, so the vertex is (2, -1). The y-intercept is the value at x = 0, which is c = 3. Since a = 1 > 0 the parabola opens upward, so the vertex gives a MINIMUM value of -1. Side note on growth: at x = 3, x^2 = 9 while 2^x = 8 - close; but exponential growth eventually outruns quadratic growth (at x = 10, x^2 = 100 while 2^x = 1024). The method works because each feature comes from one reliable move: factor for zeros, average the zeros for the axis, substitute for the vertex and y-intercept.",
  selfExplanation: {
    prompt: "Why is the axis of symmetry exactly halfway between the two zeros?",
    choices: [
      "Because the y-intercept is always halfway between the zeros, and the axis must pass through the y-intercept at exactly that same halfway point",
      "Because axes are always drawn at x = 2",
      "The parabola is a mirror image of itself across that line, and the two zeros are mirror images of each other, so the line must sit midway between them",
    ],
    answer: "The parabola is a mirror image of itself across that line, and the two zeros are mirror images of each other, so the line must sit midway between them",
  },
  paired:
    "y = x^2 - 2x - 8 = (x - 4)(x + 2): zeros 4 and -2; axis x = (4 + (-2))/2 = 1; vertex at x = 1 gives y = 1 - 2 - 8 = -9, so vertex (1, -9); y-intercept -8; minimum value -9 -> zeros 4 and -2, vertex (1, -9), y-intercept -8",
  faded:
    "y = x^2 + 6x + 5 = (x + 1)(x + 5): zeros -1 and -5; axis x = -3; the vertex is (-3, ___) and the y-intercept is ___ -> -4; 5",
};

export const ONMPMU01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the y-intercept of y = x^2 + 3x - 7?",
    answer: "-7", accept: ["-7", "y = -7"],
    hints: [
      "The y-intercept is the value of y when x = 0.",
      "Setting x = 0 leaves only the constant term c.",
      "The y-intercept is -7.",
    ],
    wrongFeedback:
      "At x = 0, y = 0 + 0 - 7 = -7. The y-intercept of y = ax^2 + bx + c is always c.",
  },
  {
    n: 2, type: "short",
    question: "What are the zeros of y = (x - 2)(x - 5)? Give both values.",
    answer: "2 and 5", accept: ["2, 5", "x = 2 and x = 5", "5 and 2"],
    hints: [
      "Zeros are where y = 0, so set each factor equal to 0.",
      "x - 2 = 0 gives one zero; x - 5 = 0 gives the other.",
      "The zeros are 2 and 5.",
    ],
    wrongFeedback:
      "Set each factor to zero: x - 2 = 0 gives x = 2, and x - 5 = 0 gives x = 5. The zeros are 2 and 5.",
  },
  {
    n: 3, type: "short",
    question: "What is the equation of the axis of symmetry of y = x^2 - 6x + 5?",
    answer: "x = 3", accept: ["x=3", "3"],
    hints: [
      "The axis is x = -b/(2a).",
      "Here a = 1 and b = -6, so x = 6/2.",
      "The axis is x = 3.",
    ],
    wrongFeedback:
      "The axis of symmetry is x = -b/(2a) = -(-6)/(2 x 1) = 3. (Equivalently, it is midway between the zeros 1 and 5.)",
  },
  {
    n: 4, type: "short",
    question: "What is the vertex of y = (x - 4)^2 + 1? Give the coordinates.",
    answer: "(4, 1)", accept: ["(4,1)", "4, 1", "x = 4, y = 1"],
    hints: [
      "In y = (x - h)^2 + k, the vertex is (h, k).",
      "Here h = 4 and k = 1 - watch the sign of h.",
      "The vertex is (4, 1).",
    ],
    wrongFeedback:
      "Vertex form y = (x - h)^2 + k has vertex (h, k). With h = 4 and k = 1, the vertex is (4, 1).",
  },
  {
    n: 5, type: "mc",
    question: "What is the value of 2^0?",
    choices: ["0", "1", "2"],
    answer: "1",
    hints: [
      "Follow the pattern: 2^3 = 8, 2^2 = 4, 2^1 = 2 - each step divides by 2.",
      "One more step down from 2^1 = 2 gives 2 divided by 2.",
      "2^0 = 1. Any non-zero base to the power 0 is 1.",
    ],
    wrongFeedback:
      "The powers of 2 halve as the exponent drops: 8, 4, 2, so 2^0 = 1. Zero as an exponent never makes the value 0.",
  },
  {
    n: 6, type: "short",
    question: "Write 2^-3 as a fraction in lowest terms.",
    answer: "1/8", accept: ["1/8"],
    hints: [
      "A negative exponent means take the reciprocal.",
      "2^-3 = 1/2^3.",
      "2^3 = 8, so the value is 1/8.",
    ],
    wrongFeedback:
      "A negative exponent means a reciprocal, not a negative value: 2^-3 = 1/2^3 = 1/8.",
  },
  {
    n: 7, type: "mc",
    question: "At x = 5, which relation has the greater value?",
    choices: ["y = x^2, with value 25", "y = 2^x, with value 32", "They are equal at x = 5"],
    answer: "y = 2^x, with value 32",
    hints: [
      "Evaluate both at x = 5.",
      "x^2 = 25, while 2^5 = 2 x 2 x 2 x 2 x 2.",
      "2^5 = 32, which beats 25 - the exponential has pulled ahead.",
    ],
    wrongFeedback:
      "At x = 5: x^2 = 25 but 2^x = 32. The exponential y = 2^x is already larger, and its lead keeps growing.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = x^2 + 2x - 8 = (x + 4)(x - 2): (a) What are the zeros? (b) What is the equation of the axis of symmetry?",
    answer: "(a) -4 and 2 (b) x = -1",
    accept: ["-4 and 2; x = -1", "(a) -4, 2 (b) x=-1", "-4 and 2 and x = -1"],
    hints: [
      "(a) Set each factor to zero.",
      "(b) The axis is midway between the zeros: average -4 and 2.",
      "(a) -4 and 2. (b) (-4 + 2)/2 = -1, so x = -1.",
    ],
    wrongFeedback:
      "(a) x + 4 = 0 gives -4 and x - 2 = 0 gives 2. (b) The axis of symmetry is midway between the zeros: x = (-4 + 2)/2 = -1.",
  },
  {
    n: 9, type: "short",
    question: "What is the maximum value of y = -(x - 1)^2 + 7?",
    answer: "7", accept: ["7", "max = 7"],
    hints: [
      "The negative sign means the parabola opens downward, so the vertex is the highest point.",
      "In vertex form, k is the y-value of the vertex.",
      "Here k = 7, and that is the maximum value.",
    ],
    wrongFeedback:
      "The parabola opens downward (a = -1), so its vertex (1, 7) is the top. The maximum value is the vertex's y-value, 7.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Write 2^-2 as a fraction. (b) What is the value of 3^0?",
    answer: "(a) 1/4 (b) 1",
    accept: ["1/4; 1", "(a) 1/4 (b) 1", "1/4 and 1"],
    hints: [
      "(a) A negative exponent means a reciprocal: 1/2^2.",
      "(b) Any non-zero base to the power 0 equals the same special value.",
      "(a) 1/4. (b) 1.",
    ],
    wrongFeedback:
      "(a) 2^-2 = 1/2^2 = 1/4 - the answer is positive. (b) 3^0 = 1, since any non-zero base to the power 0 is 1.",
  },
];

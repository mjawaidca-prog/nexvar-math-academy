// Lesson ONMPMU02 L4 - ON MPM2D A3.6 + A3.7: sketch a quadratic given in
// standard form using intercepts, symmetry, or completing the square;
// explore the quadratic formula and use it to solve equations.
import type { PracticeItem } from "../u04";
import type { ONMPMU02LessonData } from "./index";

export const ONMPMU02L4_GOAL =
  "I can sketch a quadratic given in standard form y = ax^2 + bx + c using its intercepts and symmetry, and I can solve quadratic equations with the quadratic formula x = (-b +- sqrt(b^2 - 4ac)) / (2a).";

export const ONMPMU02L4_VOCAB = [
  { term: "Quadratic formula", def: "x = (-b +- sqrt(b^2 - 4ac)) / (2a), which solves ax^2 + bx + c = 0. It comes from completing the square on the general equation." },
  { term: "Discriminant", def: "the part under the square root, b^2 - 4ac. Positive: two real roots. Zero: one repeated real root. Negative: non-real roots." },
  { term: "Sketching from standard form", def: "find the zeros (factor or formula), the y-intercept c, and the vertex on the axis x = -b/(2a); then draw the parabola through those features." },
];

export const ONMPMU02L4_TEACHING: ONMPMU02LessonData["teaching"] = {
  workedExample:
    "Two skills, one example each. SKETCH: y = x^2 - 2x - 8. Factor: (x - 4)(x + 2), so the zeros are 4 and -2. The y-intercept is c = -8. The axis is midway between the zeros, x = 1, and the vertex there is (1, 1 - 2 - 8) = (1, -9). Draw the upward parabola through (-2, 0), (0, -8), (1, -9), (4, 0). FORMULA: solve x^2 - 5x + 6 = 0 with a = 1, b = -5, c = 6. Discriminant: b^2 - 4ac = 25 - 24 = 1. Then x = (5 +- sqrt(1)) / 2 = (5 +- 1)/2, giving x = 3 or x = 2. The formula is completing the square done once, in general - that is why it solves every quadratic, factorable or not, and why the discriminant (the part that gets square-rooted) decides how many real roots exist.",
  selfExplanation: {
    prompt: "Why does a negative discriminant mean the equation has no real roots?",
    choices: [
      "Because negative numbers are not allowed in answers",
      "Because the formula would need the square root of a negative number, which is not a real number - matching a graph that never crosses the x-axis",
      "Because the parabola opens downward whenever the discriminant is negative, and a downward parabola can never reach the x-axis at any point",
    ],
    answer: "Because the formula would need the square root of a negative number, which is not a real number - matching a graph that never crosses the x-axis",
  },
  paired:
    "Solve x^2 + 3x - 10 = 0 with the formula: a = 1, b = 3, c = -10; discriminant 9 - 4(1)(-10) = 49; x = (-3 +- 7)/2, giving x = 2 or x = -5 -> 2 and -5",
  faded:
    "Solve x^2 - 7x + 12 = 0 with the formula: discriminant = 49 - 48 = 1, so x = (7 +- 1)/2, giving x = ___ and x = ___ -> 4; 3",
};

export const ONMPMU02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the discriminant of x^2 + 4x + 4 = 0?",
    answer: "0", accept: ["0"],
    hints: [
      "The discriminant is b^2 - 4ac, with a = 1, b = 4, c = 4.",
      "16 - 4(1)(4).",
      "16 - 16 = 0 - so this equation has one repeated root.",
    ],
    wrongFeedback:
      "b^2 - 4ac = 4^2 - 4(1)(4) = 16 - 16 = 0. A discriminant of zero means one repeated real root (here x = -2).",
  },
  {
    n: 2, type: "short",
    question: "Solve x^2 - 8x + 15 = 0 using the quadratic formula. Give both solutions.",
    answer: "5 and 3", accept: ["5, 3", "3 and 5", "x = 5 and x = 3"],
    hints: [
      "a = 1, b = -8, c = 15. Discriminant: 64 - 60 = 4.",
      "x = (8 +- sqrt(4)) / 2 = (8 +- 2)/2.",
      "x = 10/2 = 5 or x = 6/2 = 3.",
    ],
    wrongFeedback:
      "Discriminant = (-8)^2 - 4(1)(15) = 4, so x = (8 +- 2)/2, giving x = 5 and x = 3.",
  },
  {
    n: 3, type: "short",
    question: "To sketch y = x^2 + x - 12, find its zeros. Give both values.",
    answer: "3 and -4", accept: ["3, -4", "-4 and 3", "x = 3 and x = -4"],
    hints: [
      "Factor: find two numbers with product -12 and sum 1.",
      "The pair is 4 and -3: (x + 4)(x - 3).",
      "Zeros: x = 3 and x = -4.",
    ],
    wrongFeedback:
      "x^2 + x - 12 = (x + 4)(x - 3), so the zeros are 3 and -4. Together with the y-intercept -12 and the axis midway between the zeros, these fix the sketch.",
  },
  {
    n: 4, type: "mc",
    question: "Which is the quadratic formula for solving ax^2 + bx + c = 0?",
    choices: [
      "x = (-b +- sqrt(b^2 - 4ac)) / (2a)",
      "x = (-b +- sqrt(b^2 + 4ac)) / (2a)",
      "x = (b +- sqrt(b^2 - 4ac)) / (2a)",
    ],
    answer: "x = (-b +- sqrt(b^2 - 4ac)) / (2a)",
    hints: [
      "Two details matter: the sign in front of b, and the sign inside the root.",
      "It is -b on top, and b^2 MINUS 4ac under the root.",
      "The first choice has both details right.",
    ],
    wrongFeedback:
      "The formula is x = (-b +- sqrt(b^2 - 4ac)) / (2a): negative b on top, and the discriminant b^2 - 4ac under the square root, all over 2a.",
  },
  {
    n: 5, type: "short",
    question: "Solve 2x^2 - 7x + 3 = 0 using the quadratic formula. Give both solutions.",
    answer: "3 and 1/2", accept: ["3, 1/2", "1/2 and 3", "x = 3 and x = 1/2", "3 and 0.5"],
    hints: [
      "a = 2, b = -7, c = 3. Discriminant: 49 - 24 = 25.",
      "x = (7 +- 5) / 4.",
      "x = 12/4 = 3 or x = 2/4 = 1/2.",
    ],
    wrongFeedback:
      "Discriminant = (-7)^2 - 4(2)(3) = 49 - 24 = 25, so x = (7 +- 5)/(2 x 2) = (7 +- 5)/4, giving x = 3 and x = 1/2.",
  },
  {
    n: 6, type: "mc",
    question: "A quadratic equation has discriminant -7. How many real roots does it have?",
    choices: ["None - the roots are non-real", "One repeated real root", "Two different real roots"],
    answer: "None - the roots are non-real",
    hints: [
      "The discriminant is the part under the square root in the formula.",
      "A negative under a square root has no real value.",
      "So there are no real roots - the graph never crosses the x-axis.",
    ],
    wrongFeedback:
      "The formula needs sqrt(-7), which is not a real number. A negative discriminant means non-real roots and a parabola that never meets the x-axis.",
  },
  {
    n: 7, type: "short",
    question: "What is the x-coordinate of the vertex of y = x^2 + 10x + 9?",
    answer: "-5", accept: ["-5", "x = -5"],
    hints: [
      "The vertex sits on the axis of symmetry, x = -b/(2a).",
      "Here a = 1 and b = 10, so x = -10/2.",
      "The x-coordinate is -5.",
    ],
    wrongFeedback:
      "The axis of symmetry is x = -b/(2a) = -10/(2) = -5, and the vertex lies on it, so the vertex's x-coordinate is -5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Solve x^2 + 2x - 24 = 0 using the quadratic formula. Give both solutions.",
    answer: "4 and -6", accept: ["4, -6", "-6 and 4", "x = 4 and x = -6"],
    hints: [
      "a = 1, b = 2, c = -24. Discriminant: 4 - 4(1)(-24) = 4 + 96.",
      "Discriminant is 100, and sqrt(100) = 10.",
      "x = (-2 +- 10)/2, giving x = 4 or x = -6.",
    ],
    wrongFeedback:
      "Discriminant = 2^2 - 4(1)(-24) = 100, so x = (-2 +- 10)/2 = 4 or -6. Watch the sign: -4ac with c = -24 ADDS 96.",
  },
  {
    n: 9, type: "short",
    question: "To sketch y = -x^2 + 2x + 3, find its zeros. Give both values.",
    answer: "3 and -1", accept: ["3, -1", "-1 and 3", "x = 3 and x = -1"],
    hints: [
      "Set -x^2 + 2x + 3 = 0 and multiply by -1: x^2 - 2x - 3 = 0.",
      "Factor: (x - 3)(x + 1) = 0.",
      "Zeros: x = 3 and x = -1.",
    ],
    wrongFeedback:
      "Multiplying -x^2 + 2x + 3 = 0 by -1 gives x^2 - 2x - 3 = (x - 3)(x + 1) = 0, so the zeros are 3 and -1. The sketch opens downward through these points and the y-intercept 3.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For 2x^2 + 5x - 3 = 0: (a) What is the discriminant? (b) Give both solutions.",
    answer: "(a) 49 (b) 1/2 and -3",
    accept: ["49; 1/2 and -3", "(a) 49 (b) 1/2, -3", "49 and 1/2 and -3"],
    hints: [
      "(a) b^2 - 4ac with a = 2, b = 5, c = -3: 25 - 4(2)(-3).",
      "(a) 25 + 24 = 49. (b) x = (-5 +- 7)/4.",
      "(a) 49. (b) x = 2/4 = 1/2 or x = -12/4 = -3.",
    ],
    wrongFeedback:
      "(a) Discriminant = 25 - 4(2)(-3) = 25 + 24 = 49. (b) x = (-5 +- sqrt(49))/4 = (-5 +- 7)/4, giving x = 1/2 and x = -3.",
  },
];

// Lesson ONMPMU01 L2 - ON MPM2D A1.2: a quadratic relation
// y = ax^2 + bx + c (a not 0) graphs as a parabola, and its table of
// values yields a constant second difference.
import type { PracticeItem } from "../u04";
import type { ONMPMU01LessonData } from "./index";

export const ONMPMU01L2_GOAL =
  "I can explain why y = ax^2 + bx + c (a not equal to 0) graphs as a parabola, and show that its table of values has a constant second difference equal to 2a.";

export const ONMPMU01L2_VOCAB = [
  { term: "Standard form", def: "a quadratic written as y = ax^2 + bx + c, where a is not 0. The value of a controls the opening direction and width." },
  { term: "First difference", def: "the change in y between consecutive equally spaced x-values in a table." },
  { term: "Constant second difference", def: "for y = ax^2 + bx + c with x stepping by 1, the second differences are all equal to 2a." },
  { term: "Opens upward / downward", def: "a parabola opens upward when a > 0 (a U shape) and downward when a < 0 (an upside-down U)." },
];

export const ONMPMU01L2_TEACHING: ONMPMU01LessonData["teaching"] = {
  workedExample:
    "Take y = 2x^2 - 4x + 3. Build a table for x = 0, 1, 2, 3, 4: y = 3, 1, 3, 9, 19. (Check x = 3: 2(9) - 4(3) + 3 = 18 - 12 + 3 = 9.) First differences: 1 - 3 = -2, 3 - 1 = 2, 9 - 3 = 6, 19 - 9 = 10. Second differences: 2 - (-2) = 4, 6 - 2 = 4, 10 - 6 = 4 - constant. Note that 2a = 2(2) = 4, exactly the constant second difference. Plotted, the points lie on a parabola opening upward (a = 2 > 0), dipping then rising. This always works: the x^2 term makes the first differences themselves grow by the steady amount 2a, which is why the graph bends at a steady rate instead of running straight.",
  selfExplanation: {
    prompt: "For y = 2x^2 - 4x + 3, why is the constant second difference 4 and not 2?",
    choices: [
      "The second difference equals 2a, and here a = 2, so 2a = 4",
      "The second difference always equals the constant term c",
      "The second difference equals b, and b happens to be 4 here",
    ],
    answer: "The second difference equals 2a, and here a = 2, so 2a = 4",
  },
  paired:
    "For y = x^2 + 1, the table x = 0, 1, 2, 3 gives y = 1, 2, 5, 10. First differences: 1, 3, 5. Second differences: 2, 2 - constant, and 2a = 2(1) = 2 -> second difference 2, parabola opening upward",
  faded:
    "For y = 3x^2, the table x = 0, 1, 2, 3 gives y = 0, 3, 12, 27. First differences: 3, 9, 15. The constant second difference is ___ , which matches 2a = ___ -> 6; 6",
};

export const ONMPMU01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The graph of y = ax^2 + bx + c, with a not equal to 0, is called a...",
    choices: ["Parabola", "Straight line", "Circle"],
    answer: "Parabola",
    hints: [
      "The x^2 term makes the graph bend.",
      "It is the U-shaped curve from Lesson 1.",
      "That curve is a parabola.",
    ],
    wrongFeedback:
      "Any quadratic y = ax^2 + bx + c with a not 0 graphs as a parabola - a U shape when a > 0 and an upside-down U when a < 0.",
  },
  {
    n: 2, type: "short",
    question: "For y = x^2 - 3x + 2, find the value of y when x = 4.",
    answer: "6", accept: ["6", "y = 6"],
    hints: [
      "Substitute x = 4 into every x in the equation.",
      "y = 16 - 12 + 2.",
      "16 - 12 + 2 = 6.",
    ],
    wrongFeedback:
      "Substituting x = 4: y = 4^2 - 3(4) + 2 = 16 - 12 + 2 = 6.",
  },
  {
    n: 3, type: "short",
    question: "For y = x^2, a table for x = 0, 1, 2, 3, 4 gives y = 0, 1, 4, 9, 16. What is the constant second difference?",
    answer: "2", accept: ["2"],
    hints: [
      "First differences: 1, 3, 5, 7.",
      "Now difference the first differences.",
      "3 - 1 = 2, 5 - 3 = 2, 7 - 5 = 2.",
    ],
    wrongFeedback:
      "First differences are 1, 3, 5, 7, so the second differences are all 2. This matches 2a with a = 1.",
  },
  {
    n: 4, type: "mc",
    question: "The parabola y = 5x^2 - 2x + 1 opens...",
    choices: ["Upward, because a = 5 is positive", "Downward, because a = 5 is positive", "Sideways, because b is negative"],
    answer: "Upward, because a = 5 is positive",
    hints: [
      "Only the sign of a decides the opening direction.",
      "Here a = 5, which is greater than 0.",
      "Positive a means the parabola opens upward.",
    ],
    wrongFeedback:
      "The opening direction depends only on the sign of a. Since a = 5 > 0, the parabola opens upward. The value of b does not decide this.",
  },
  {
    n: 5, type: "short",
    question: "For y = -x^2 + 4, a table for x = 0, 1, 2 gives y = 4, 3, 0. What is the second difference?",
    answer: "-2", accept: ["-2"],
    hints: [
      "First differences: 3 - 4 and 0 - 3.",
      "First differences are -1 and -3.",
      "-3 - (-1) = -2, which is also 2a with a = -1.",
    ],
    wrongFeedback:
      "First differences are -1, -3, so the second difference is -3 - (-1) = -2. It is negative because a = -1 makes the parabola open downward.",
  },
  {
    n: 6, type: "mc",
    question: "Which relation is quadratic?",
    choices: ["y = 4x - 7", "y = x^2 - 5x + 1", "y = 2^x"],
    answer: "y = x^2 - 5x + 1",
    hints: [
      "A quadratic has an x^2 term and no higher or exponential terms.",
      "The first is linear (degree 1); the third is exponential (x is in the exponent).",
      "Only the middle one has the form ax^2 + bx + c.",
    ],
    wrongFeedback:
      "y = 4x - 7 is linear and y = 2^x is exponential. A quadratic must have an x^2 term with a not 0, as in y = x^2 - 5x + 1.",
  },
  {
    n: 7, type: "short",
    question: "For y = 5x^2 - 2x + 1, what is the constant second difference in a table with x stepping by 1?",
    answer: "10", accept: ["10"],
    hints: [
      "The constant second difference equals 2a.",
      "Here a = 5.",
      "2a = 2 x 5 = 10.",
    ],
    wrongFeedback:
      "The constant second difference is 2a. With a = 5, that is 2 x 5 = 10 - you do not need to build the whole table.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A table shows x: 0, 1, 2, 3, 4 and y: 2, 2, 4, 8, 14. (a) Is the relation quadratic? Answer yes or no. (b) What is the second difference?",
    answer: "(a) Yes (b) 2",
    accept: ["Yes; 2", "(a) Yes (b) 2", "yes - 2"],
    hints: [
      "First differences: 0, 2, 4, 6.",
      "Difference them again: 2, 2, 2.",
      "Constant second differences mean quadratic: (a) Yes (b) 2.",
    ],
    wrongFeedback:
      "First differences are 0, 2, 4, 6 and second differences are 2, 2, 2 - constant. So (a) Yes, it is quadratic, and (b) the second difference is 2.",
  },
  {
    n: 9, type: "short",
    question: "Does the parabola y = -3x^2 + x - 4 open upward or downward? Answer with one word.",
    answer: "Downward", accept: ["downward", "Down"],
    hints: [
      "Look only at the sign of a.",
      "Here a = -3.",
      "A negative a flips the parabola to open downward.",
    ],
    wrongFeedback:
      "The sign of a = -3 is negative, so the parabola opens downward (an upside-down U). The other coefficients do not affect the opening direction.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "For y = 4x^2 + 2x - 1: (a) What is the value of a? (b) What is the constant second difference for x stepping by 1?",
    answer: "(a) 4 (b) 8",
    accept: ["4; 8", "(a) 4 (b) 8", "a = 4 and 8"],
    hints: [
      "(a) a is the coefficient of x^2.",
      "(b) The second difference is 2a.",
      "(a) a = 4. (b) 2 x 4 = 8.",
    ],
    wrongFeedback:
      "(a) a is the number multiplying x^2, so a = 4. (b) The constant second difference is 2a = 2 x 4 = 8.",
  },
];

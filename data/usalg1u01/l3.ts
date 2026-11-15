// Lesson USALG1U01 L3 - Algebra I HSF-IF.C.7e, HSF-LE.A.3 (graphing exponential functions)
import type { PracticeItem } from "../u04";
import type { USALG1U01LessonData } from "./index";

export const USALG1U01L3_GOAL =
  "I can graph y = 2^x and y = (1/2)^x from a table of values, state the domain, range and horizontal asymptote, and show from a table that exponential growth eventually grows faster than linear and quadratic growth.";

export const USALG1U01L3_VOCAB = [
  { term: "Horizontal asymptote", def: "a horizontal line that a graph gets closer and closer to without ever reaching it; for y = 2^x the asymptote is the line y = 0." },
  { term: "Domain", def: "the set of all input (x) values a function accepts; for y = 2^x the domain is all real numbers." },
  { term: "Range", def: "the set of all output (y) values a function produces; for y = 2^x the range is all values greater than 0." },
  { term: "Exponential growth", def: "growth by a constant ratio greater than 1, which eventually outruns any linear or quadratic growth." },
];

export const USALG1U01L3_TEACHING: USALG1U01LessonData["teaching"] = {
  workedExample:
    "Graph y = 2^x from a table. x = -2, -1, 0, 1, 2, 3 gives y = 1/4, 1/2, 1, 2, 4, 8. Plot the points and join them with a smooth curve rising to the right. To the left, the outputs 1/2, 1/4, 1/8 get closer and closer to 0 but never reach it, so the line y = 0 is the HORIZONTAL ASYMPTOTE. The domain is all real numbers (any x works), and the range is y > 0 (every output is positive). The graph of y = (1/2)^x uses the same numbers in reverse: x = -2, -1, 0, 1, 2, 3 gives y = 4, 2, 1, 1/2, 1/4, 1/8 - it falls toward the same asymptote y = 0. Finally, compare growth at x = 6 in a table: linear 3x gives 18, quadratic x^2 gives 36, and exponential 2^x gives 64. The exponential is already ahead, and its lead keeps growing - exponential growth eventually exceeds linear and quadratic growth.",
  selfExplanation: {
    prompt: "The line y = 0 is the horizontal asymptote of y = 2^x because...",
    choices: [
      "The graph crosses y = 0 at x = 0",
      "As x decreases, 2^x gets closer and closer to 0 without ever reaching it",
      "Every exponential graph is drawn together with a long horizontal line underneath it purely as a decoration for the axes",
    ],
    answer: "As x decreases, 2^x gets closer and closer to 0 without ever reaching it",
  },
  paired:
    "Build a table for y = 3^x at x = 0, 1, 2, 3, and state the value at x = 3. -> x = 0: 1, x = 1: 3, x = 2: 9, x = 3: 27. The value at x = 3 is 27.",
  faded:
    "\"For y = 2^x, the value at x = -1 is 2^(-1) = 1 / 2^1 = ___\" -> 1/2",
};

export const USALG1U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is the value of y = 2^x when x = 4?",
    answer: "16", accept: ["16"],
    hints: [
      "2^x means 2 multiplied by itself x times.",
      "2^4 = 2 x 2 x 2 x 2.",
      "Multiply in pairs: 2 x 2 = 4, then 4 x 2 = 8, then once more.",
    ],
    wrongFeedback:
      "2^4 = 2 x 2 x 2 x 2 = 16. The answer 8 comes from computing 2 x 4 - an exponent means repeated multiplication, not one multiplication by the exponent.",
  },
  {
    n: 2, type: "short",
    question: "What is the value of y = (1/2)^x when x = 3?",
    answer: "1/8", accept: ["0.125", "(1/8)"],
    hints: [
      "Multiply 1/2 by itself 3 times.",
      "(1/2) x (1/2) = 1/4. Multiply by 1/2 once more.",
      "The numerator stays 1; the denominator is 2^3 = 8.",
    ],
    wrongFeedback:
      "(1/2)^3 = (1/2) x (1/2) x (1/2) = 1/8. Each multiplication by 1/2 halves the value - it does not subtract 1/2, which would wrongly give a negative answer by the third step.",
  },
  {
    n: 3, type: "mc",
    question: "What is the range of y = 2^x?",
    choices: ["All real numbers", "All values greater than 0", "All values less than 0", "Only the whole numbers 1, 2, 4, 8"], answer: "All values greater than 0",
    hints: [
      "Powers of 2 are always positive, even for negative exponents like 2^(-1) = 1/2.",
      "Can 2^x ever equal 0 or a negative number? Check a few values.",
      "The outputs stay positive and get close to 0 without reaching it.",
    ],
    wrongFeedback:
      "Every power of 2 is positive: 2^0 = 1, 2^(-3) = 1/8, and so on, so the range is all values greater than 0. The range is not all real numbers, because 2^x never equals 0 or a negative value.",
  },
  {
    n: 4, type: "short",
    question: "What is the equation of the horizontal asymptote of y = 3^x?",
    answer: "y = 0", accept: ["y=0", "0"],
    hints: [
      "As x gets more negative, 3^x gets closer to one particular value.",
      "3^(-1) = 1/3, 3^(-2) = 1/9, 3^(-3) = 1/27 - approaching what?",
      "The outputs approach 0, so the asymptote is the horizontal line at height 0.",
    ],
    wrongFeedback:
      "As x decreases, 3^x takes values 1/3, 1/9, 1/27, ... - always positive and shrinking toward 0, so the horizontal asymptote is y = 0. The asymptote is a y-value the outputs approach, not an x-value.",
  },
  {
    n: 5, type: "mc",
    question: "Which point lies on the graph of y = 2^x?",
    choices: ["(2, 4)", "(3, 6)", "(0, 0)", "(-1, -2)"], answer: "(2, 4)",
    hints: [
      "Test each point: does y equal 2 raised to the x power?",
      "2^3 = 8, not 6, and 2^0 = 1, not 0.",
      "Check the point where x = 2: 2^2 = 4.",
    ],
    wrongFeedback:
      "The point (2, 4) is on the graph because 2^2 = 4. The others fail: 2^3 = 8 (not 6), 2^0 = 1 (not 0), and 2^(-1) = 1/2 (not -2, since powers of 2 are never negative).",
  },
  {
    n: 6, type: "short",
    question: "What is the value of 2^x when x = 6?",
    answer: "64", accept: ["64"],
    hints: [
      "Build up by doubling: 2^1 = 2, 2^2 = 4, 2^3 = 8.",
      "Keep doubling: 2^4 = 16, 2^5 = 32.",
      "Double once more for 2^6.",
    ],
    wrongFeedback:
      "Doubling six times: 2, 4, 8, 16, 32, 64 - so 2^6 = 64. The answer 12 comes from 2 x 6, but the exponent counts multiplications of 2 by itself, not a single multiplication by 6.",
  },
  {
    n: 7, type: "mc",
    question: "As x increases, what does the graph of y = (1/2)^x do?",
    choices: ["It rises steeply upward", "It stays constant at 1", "It decreases toward 0", "It decreases below 0"], answer: "It decreases toward 0",
    hints: [
      "Compute a few values: x = 0, 1, 2, 3 give 1, 1/2, 1/4, 1/8.",
      "The values shrink by half each step but stay positive.",
      "Shrinking positive values approach one limit.",
    ],
    wrongFeedback:
      "The values 1, 1/2, 1/4, 1/8 decrease and approach 0 without ever reaching or passing it, so the graph decreases toward 0. A base between 0 and 1 gives decay, the mirror image of growth.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The range of y = 2^x includes 0 and negative numbers, because the graph goes down on the left side.\" State the correct range.",
    answer: "y > 0", accept: ["All values greater than 0", "y>0", "The range is all positive values - 2^x is never 0 or negative"],
    hints: [
      "Going down on the left is not the same as reaching 0 - compute 2^(-1), 2^(-2), 2^(-3).",
      "Those values are 1/2, 1/4, 1/8 - all positive.",
      "The outputs approach 0 but stay above it, so every output is greater than what number?",
    ],
    wrongFeedback:
      "Sam confused approaching 0 with reaching it. Powers of 2 are always positive (2^(-3) = 1/8, and so on), so the range is y > 0. The graph has the asymptote y = 0 precisely because it never touches 0.",
  },
  {
    n: 9, type: "mc",
    question: "At x = 5, which function has the greatest value?",
    choices: ["y = 5x", "y = x^2", "y = 2^x", "All three are equal"], answer: "y = 2^x",
    hints: [
      "Compute all three values at x = 5.",
      "5x = 25 and x^2 = 25 at x = 5.",
      "Now compute 2^5 = 2 x 2 x 2 x 2 x 2 and compare.",
    ],
    wrongFeedback:
      "At x = 5: 5x = 25, x^2 = 25, but 2^5 = 32, so y = 2^x is greatest. Exponential growth pulls ahead of both linear and quadratic growth - and the gap only widens as x grows.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) What is 2^7? (b) What is 7^2?",
    answer: "(a) 128 (b) 49", accept: ["128; 49", "(a) 128 (b) 49", "128 and 49"],
    hints: [
      "For (a): keep doubling from 2^6 = 64. For (b): 7^2 means 7 x 7.",
      "(a) Double 64 once more. (b) 7 x 7.",
      "The exponential with the smaller base can still win - compare your two answers.",
    ],
    wrongFeedback:
      "Part (a): 2^7 = 128 (double 2^6 = 64). Part (b): 7^2 = 7 x 7 = 49. Even with the larger base, the quadratic value 49 is well below the exponential value 128 - the exponent position matters more than the base size.",
  },
];

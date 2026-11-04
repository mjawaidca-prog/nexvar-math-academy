// Lesson G8U10 L3 - transcribed from curriculum/content/G8U10-linear-functions.md
import type { PracticeItem } from "../u04";

export const G8U10L3_GOAL =
  "I can write a linear function in slope-intercept form y = mx + b, read the slope and the y-intercept straight from the equation, find the x-intercept, and state both intercepts as ordered pairs. I can also write y = b for a horizontal line and x = a for a vertical line.";

export const G8U10L3_VOCAB = [
  { term: "Slope-intercept form", def: "the equation y = mx + b, where m is the slope and b is the y-intercept." },
  { term: "y-intercept", def: "where the graph crosses the y-axis; as an ordered pair it is (0, b)." },
  { term: "x-intercept", def: "where the graph crosses the x-axis; it is the x-value where y = 0, written as an ordered pair (x, 0)." },
  { term: "Constant (b)", def: "the starting value of the function: the output when the input is 0." },
];

export const G8U10L3_TEACHING = {
  workedExample:
    "A graph is described: the line crosses the y-axis at (0, -2) and passes through (3, 4). Step 1: The y-intercept is b = -2, so the equation will end in \"- 2\". Step 2: Slope from the two points: rise = 4 - (-2) = 6, run = 3 - 0 = 3, m = 6/3 = 2. Step 3: The equation is y = 2x - 2. Step 4: Find the x-intercept by setting y = 0: 0 = 2x - 2, so 2x = 2 and x = 1. The x-intercept, as an ordered pair, is (1, 0). Say it plainly: m tells you how the line climbs; b tells you where it starts on the y-axis. Two facts, and the whole line is fixed.",
  selfExplanation: {
    prompt: "In y = 2x - 2, the -2 at the end is the y-intercept because...",
    choices: [
      "It is the value of y when x = 0: 2(0) - 2 = -2",
      "It is the last number written in the equation",
    ],
    answer: "It is the value of y when x = 0: 2(0) - 2 = -2",
  },
  paired: "A line crosses the y-axis at (0, 1) and passes through (2, 5). Write its equation. -> Slope (5 - 1)/(2 - 0) = 2, b = 1: y = 2x + 1.",
  faded:
    "\"The line y = 3x + b passes through (1, 7). Substituting gives 7 = 3(1) + b, so b = ___\" -> 4",
};

export const G8U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For y = 4x - 3, state the slope and the y-intercept as an ordered pair.",
    answer: "Slope 4; y-intercept (0, -3).", accept: ["4; (0, -3)", "m = 4, (0, -3)"],
    hints: [
      "In y = mx + b, which position holds the slope?",
      "The coefficient of x here is 4; the constant is -3, and the intercept point sits on the y-axis where x = 0.",
      "Name the coefficient for m, and write the constant as the second coordinate of a point whose first coordinate is 0.",
    ],
    wrongFeedback:
      "m is the coefficient of x; b is the constant - and the y-intercept is a POINT: it needs its x-coordinate, which is always 0 on the y-axis.",
  },
  {
    n: 2, type: "short",
    question: "Write the equation of the line with slope -2 and y-intercept 5.",
    answer: "y = -2x + 5", accept: ["y=-2x+5"],
    hints: [
      "Use the template y = mx + b and drop each given number into its slot.",
      "The slope multiplies x: -2 goes in front of x.",
      "The intercept 5 becomes the constant added at the end.",
    ],
    wrongFeedback:
      "Place the slope with x and the intercept as the constant: y = (slope)x + (intercept).",
  },
  {
    n: 3, type: "mc",
    question: "Which equation describes a line with slope 3 that crosses the y-axis at (0, 2)?",
    choices: ["y = 2x + 3", "y = 3x + 2", "y = 3x - 2", "y = -3x + 2"], answer: "y = 3x + 2",
    hints: [
      "Check the two numbers separately: coefficient of x, then constant.",
      "Slope 3 means the x-term is 3x; crossing at (0, 2) means the constant is +2.",
      "Only one option has 3 as the coefficient AND +2 as the constant.",
    ],
    wrongFeedback:
      "Option A swaps m and b - the most common slip in this lesson. The coefficient of x is the slope; the constant is where the line crosses the y-axis.",
  },
  {
    n: 4, type: "short",
    question: "Find the x-intercept of y = 2x - 6 and state it as an ordered pair.",
    answer: "(3, 0)", accept: ["(3,0)"],
    hints: [
      "On the x-axis, what is y always equal to?",
      "Replace y with 0: 0 = 2x - 6.",
      "Solve 2x = 6 for x, then write the point with 0 as its second coordinate.",
    ],
    wrongFeedback:
      "An x-intercept sits ON the x-axis, so its y-coordinate is 0. Set y = 0 in the equation and solve for x.",
  },
  {
    n: 5, type: "short",
    question: "A phone plan costs C = 0.5g + 15 dollars for g gigabytes of data. What is the bill for 12 GB?",
    answer: "$21", accept: ["21", "$21.00", "21 dollars"],
    hints: [
      "g is the input - replace it with 12.",
      "Data charge: 0.5 x 12 = 6 dollars, plus the flat fee.",
      "Add the $6 data charge to the $15 fee.",
    ],
    wrongFeedback:
      "Substitute g = 12: the data charge is 0.5 x 12 and the $15 fee is added once.",
  },
  {
    n: 6, type: "mc",
    question: "The line y = -3x + 6 crosses the x-axis at:",
    choices: ["(0, 6)", "(6, 0)", "(2, 0)", "(-2, 0)"], answer: "(2, 0)",
    hints: [
      "Crossing the x-axis means y = 0. Which option has 0 as its SECOND coordinate?",
      "That leaves B and C. Now substitute: 0 = -3x + 6.",
      "Solve for x: -3x = -6, and pick the option whose first coordinate matches.",
    ],
    wrongFeedback:
      "(0, 6) is the y-intercept - don't trade the axes. Set y = 0: 0 = -3x + 6, so 3x = 6.",
  },
  {
    n: 7, type: "short",
    question: "A graph is described: it crosses the y-axis at (0, -1) and passes through (4, 7). Write the equation in slope-intercept form.",
    answer: "y = 2x - 1", accept: ["y=2x-1"],
    hints: [
      "One number is free: the y-axis crossing IS b.",
      "b = -1. Slope: rise = 7 - (-1) = 8 over run = 4.",
      "Divide 8 by 4 for m, then assemble y = mx + b with b = -1.",
    ],
    wrongFeedback:
      "b comes from the y-axis crossing. The slope comes from the two points: rise 7 - (-1) over run 4 - 0.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom writes the equation of the line through (0, 4) and (2, 10) as y = 4x + 3. Find his error and write the correct equation.",
    answer: "y = 3x + 4", accept: ["Error: Tom swapped m and b. The slope is (10 - 4)/(2 - 0) = 3 and b = 4, so the correct equation is y = 3x + 4."],
    hints: [
      "Test Tom's equation at x = 0 and at x = 2 against the given points.",
      "At x = 0 his equation gives 3, but the line must pass through (0, 4). At x = 2 it gives 11, not 10. BOTH numbers are misplaced.",
      "Compute the slope properly - (10 - 4) / (2 - 0) - and take b from the point where x = 0.",
    ],
    wrongFeedback:
      "Check Tom's equation at the given points: at x = 0 it gives 3, not 4 - so one of his two numbers is in the wrong job. Which one?",
  },
  {
    n: 9, type: "short",
    question: "Write the equation of (a) the horizontal line through (2, -5) and (b) the vertical line through (2, -5).",
    answer: "(a) y = -5 (b) x = 2", accept: ["y = -5; x = 2", "(a) y=-5 (b) x=2"],
    hints: [
      "(a) Along a horizontal line, which coordinate never changes? (b) Along a vertical line?",
      "(a) Every point has y = -5. (b) Every point has x = 2.",
      "Each equation is just \"coordinate = its constant value\" - write both in that form.",
    ],
    wrongFeedback:
      "A horizontal line keeps y constant - its equation names the y-value. A vertical line keeps x constant - its equation names the x-value.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A candle is 18 cm tall and burns down steadily by 2 cm per hour. (a) Write the equation for height h after t hours. (b) State both intercepts as ordered pairs.",
    answer: "(a) h = -2t + 18 (b) (0, 18) and (9, 0)", accept: ["h = -2t + 18; (0, 18), (9, 0)", "(a) h=-2t+18 (b) (0,18) and (9,0)"],
    hints: [
      "(a) Starting value and rate, with a sign for the rate. (b) One intercept is the start; the other is where the height reaches 0.",
      "(a) b = 18 and the height drops, so m is negative 2. (b) Set h = 0 and solve -2t + 18 = 0.",
      "(b) t = 18 / 2 - write it as the second ordered pair with h = 0.",
    ],
    wrongFeedback:
      "(a) The starting height is b; burning DOWN means the slope is negative. (b) The t-intercept answers \"when is h = 0?\" - 18 cm at 2 cm per hour.",
  },
];

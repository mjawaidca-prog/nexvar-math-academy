// Lesson G8U10 L5 - transcribed from curriculum/content/G8U10-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G8U10LessonData } from "./index";

export const G8U10L5_GOAL =
  "I can run the full linear-function workup on any example - check linearity, find the slope, write y = mx + b, give both intercepts as ordered pairs, and compare lines - and I can recognize the slope of a line through the origin as the constant of proportionality k from G8U03.";

export const G8U10L5_VOCAB = [
  { term: "Slope", def: "rise over run; the rate of change; in a proportional relationship through the origin, the same number is called the constant of proportionality k." },
  { term: "y-intercept (0, b)", def: "the starting value, where the graph meets the y-axis." },
  { term: "x-intercept (x, 0)", def: "where the graph meets the x-axis; found by setting y = 0." },
  { term: "Constant of proportionality (k)", def: "the multiplier in a proportional relationship y = kx; on the graph it is the slope of a line through the origin." },
];

export const G8U10L5_TEACHING: G8U10LessonData["teaching"] = {
  workedExample:
    "A rental shop charges for snowboard rentals. The table shows hours h and total cost C in dollars: (0, 20), (1, 28), (2, 36), (3, 44). Step 1 - Linearity: differences are 28 - 20 = 8, 36 - 28 = 8, 44 - 36 = 8. Constant: linear. Step 2 - Slope: the constant difference IS the slope between consecutive points, and any two points agree: (44 - 20)/(3 - 0) = 24/3 = 8. Slope 8 means $8 per hour. Step 3 - Equation: b is the cost at h = 0, which is 20. So C = 8h + 20. Step 4 - Intercepts as ordered pairs: C-intercept (0, 20): the $20 flat fee before a single hour is rented. h-intercept: 0 = 8h + 20 gives h = -2.5 - negative, so this intercept has no meaning in the situation (the model starts at h = 0); it exists on the extended line but not in the story. Step 5 - Use it: at h = 6, C = 8(6) + 20 = $68. Now the contrast. A second shop has no fee: its graph passes through (0, 0) and (2, 24). Slope = 24/2 = 12, equation C = 12h. This line passes through the origin, so the relationship is proportional and the slope 12 IS the constant of proportionality k = 12 dollars per hour - the G8U03 name for the very same number.",
  selfExplanation: {
    prompt: "The second shop's slope can also be called k because...",
    choices: [
      "Its line passes through the origin, so cost is proportional to hours and the slope is the constant multiplier",
      "Any slope can be renamed k at any time",
      "Because k stands for the y-intercept of a proportional relationship",
    ],
    answer: "Its line passes through the origin, so cost is proportional to hours and the slope is the constant multiplier",
  },
  paired: "A third shop's graph passes through (0, 10) and (4, 42). Write its equation. -> Slope (42 - 10)/(4 - 0) = 8, b = 10: C = 8h + 10.",
  faded:
    "\"For C = 8h + 20, the cost at h = 9 is 8(9) + 20 = ___\" -> 92",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 48],
      xStep: 1,
      yStep: 8,
      axisLabels: { x: "hours (h)", y: "cost C ($)" },
      lines: [
        { p1: [0, 20], p2: [3, 44], tone: "a", label: "C = 8h + 20" },
        { p1: [0, 0], p2: [2, 24], tone: "b", label: "C = 12h" },
      ],
      points: [
        { at: [0, 20], label: "(0, 20)" },
        { at: [3, 44], label: "(3, 44)" },
        { at: [0, 0], label: "(0, 0)" },
        { at: [2, 24], label: "(2, 24)" },
      ],
      caption: "Both shops on one grid. Shop 1 (tone a): the differences are a constant 8, so C = 8h + 20 — the marked (0, 20) is the $20 flat fee; its h-intercept (−2.5) lies off this chart, on the extended line, with no meaning in the story. Shop 2 (tone b) passes through the ORIGIN, so its slope 12 is also the constant of proportionality: C = 12h, k = 12 dollars per hour.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 45],
      xStep: 1,
      yStep: 5,
      axisLabels: { x: "hours (h)", y: "cost C ($)" },
      lines: [{ p1: [0, 10], p2: [4, 42], tone: "a", label: "C = 8h + 10" }],
      points: [{ at: [0, 10], label: "(0, 10)" }, { at: [4, 42], label: "(4, 42)" }],
      caption: "The third shop's line through (0, 10) and (4, 42). Slope: (42 − 10) / (4 − 0) = 8; b is the cost at h = 0, which is 10. Assembled: C = 8h + 10.",
    },
  },
};

export const G8U10L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A table shows (0, 4), (1, 7), (2, 10), (3, 13). Is the function linear, and if so, what is its equation?",
    answer: "Yes, linear; y = 3x + 4.", accept: ["Yes; y = 3x + 4", "y = 3x + 4"],
    hints: [
      "Differences first, verdict second.",
      "The differences are 3, 3, 3; the output at x = 0 is 4.",
      "m is the repeated difference and b is the x = 0 output - assemble y = mx + b.",
    ],
    wrongFeedback:
      "Differences first: they are all +3, which hands you m. The output at x = 0 hands you b.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 14],
      xStep: 1,
      yStep: 1,
      points: [{ at: [0, 4] }, { at: [1, 7] }, { at: [2, 10] }, { at: [3, 13] }],
      caption: "The table's four points, plotted without a line. Differences first, verdict second: if the three differences agree, their value is m, and the output at x = 0 is b — assemble y = mx + b.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the slope of the line through (-2, 3) and (4, -9).",
    answer: "-2",
    hints: [
      "Same-order subtraction, second point minus first.",
      "Rise = -9 - 3 = -12; run = 4 - (-2) = 6.",
      "Divide -12 by 6.",
    ],
    wrongFeedback:
      "Rise = -9 - 3 = -12; run = 4 - (-2) = 6. Watch both negative signs: subtracting a negative adds.",
    visual: {
      kind: "graph",
      xRange: [-3, 5],
      yRange: [-10, 4],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [-2, 3], p2: [4, -9], tone: "a" }],
      points: [{ at: [-2, 3], label: "(−2, 3)" }, { at: [4, -9], label: "(4, −9)" }],
      caption: "The line through (−2, 3) and (4, −9). Same-order subtraction, second point minus first: rise = −9 − 3, run = 4 − (−2). Watch both negative signs — subtracting a negative adds.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The x-intercept of y = (1/2)x - 3 is:",
    choices: ["(0, -3)", "(6, 0)", "(-6, 0)", "(3, 0)"], answer: "(6, 0)",
    hints: [
      "X-intercept means y = 0 - substitute and solve.",
      "0 = (1/2)x - 3 gives (1/2)x = 3.",
      "Multiply both sides by 2 to free x, then match the ordered pair.",
    ],
    wrongFeedback:
      "Set y = 0: (1/2)x = 3. Doubling both sides gives x = 6 - don't halve a second time. (0, -3) is the y-intercept.",
  },
  {
    n: 4, type: "short",
    question: "Write the equation of the line with slope -1 and y-intercept 6.",
    answer: "y = -x + 6", accept: ["y=-x+6"],
    hints: [
      "Template: y = mx + b, two slots to fill.",
      "The slope -1 multiplies x (written -x); the intercept 6 is the constant.",
      "Write the slope term first, then add the constant.",
    ],
    wrongFeedback:
      "A slope of -1 is written as -x (the 1 is understood). The constant is the intercept, +6.",
  },
  {
    n: 5, type: "short",
    question: "A sunflower's height is proportional to the number of days since sprouting. Its graph passes through (0 days, 0 cm) and (10 days, 25 cm). (a) Find the constant of proportionality k. (b) Predict the height at 14 days.",
    answer: "(a) k = 2.5 cm per day (b) 35 cm", accept: ["(a) 2.5 (b) 35 cm", "k = 2.5 cm/day; 35 cm"],
    hints: [
      "(a) Through the origin, k = the slope of the line. Compute it from the two points. (b) Height = k x days.",
      "(a) Rise 25 over run 10. (b) Use your k with 14 days.",
      "(a) Divide 25 by 10. (b) Multiply that rate by 14.",
    ],
    wrongFeedback:
      "(a) Through the origin, k is the slope: height change over day change. (b) Height = k x days.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 30],
      xStep: 2,
      yStep: 5,
      axisLabels: { x: "days", y: "height (cm)" },
      lines: [{ p1: [0, 0], p2: [10, 25], tone: "a" }],
      points: [{ at: [0, 0], label: "(0, 0)" }, { at: [10, 25], label: "(10, 25)" }],
      caption: "The sunflower's line through the origin, (0, 0), and (10, 25). Through the origin, k IS the slope: rise 25 over run 10. The chart stops at 12 days — the height at 14 days is off the chart, so compute it as k × 14.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which pair of lines is perpendicular?",
    choices: [
      "y = 4x + 1 and y = 4x - 3",
      "y = 2x + 5 and y = -(1/2)x + 5",
      "y = 3x and y = -3x",
      "y = x + 2 and y = 2x + 2",
    ], answer: "y = 2x + 5 and y = -(1/2)x + 5",
    hints: [
      "Compute the product of each pair's slopes; perpendicular means the product is -1.",
      "A: 4 x 4 = 16. C: 3 x (-3) = -9. D: 1 x 2 = 2.",
      "One pair multiplies to -1: check the pair whose slopes are negative reciprocals, 2 and -1/2.",
    ],
    wrongFeedback:
      "A is parallel (equal slopes). C is the classic trap: opposite signs but not reciprocals. Perpendicular needs the product of the slopes to be -1.",
  },
  {
    n: 7, type: "short",
    question: "A line passes through (0, -4) and (5, 6). Write its equation in slope-intercept form.",
    answer: "y = 2x - 4", accept: ["y=2x-4"],
    hints: [
      "Grab the free number first: which point sits on the y-axis?",
      "b = -4. Slope: rise = 6 - (-4) = 10 over run 5.",
      "Divide 10 by 5 for m, then assemble the equation with b = -4.",
    ],
    wrongFeedback:
      "One point is on the y-axis, so b is free. The slope is the rise (6 - (-4)) over the run (5 - 0).",
    visual: {
      kind: "graph",
      xRange: [-1, 6],
      yRange: [-5, 7],
      xStep: 1,
      yStep: 1,
      points: [{ at: [0, -4], label: "(0, −4)" }, { at: [5, 6], label: "(5, 6)" }],
      caption: "The two given points, no line drawn — assembling it is your work. Grab the free number first: one point sits on the y-axis, so b is handed to you. The slope is rise 6 − (−4) over run 5.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student writes: \"The slope of the line through (1, 2) and (3, 10) is (3 - 1)/(10 - 2) = 2/8 = 1/4.\" Find the error and give the correct slope.",
    answer: "4", accept: ["Error: rise and run are swapped - the student divided the run by the rise. Correct slope: (10 - 2)/(3 - 1) = 8/2 = 4."],
    hints: [
      "In slope = rise/run, which change belongs in the numerator?",
      "The student put the x-change (3 - 1) on top and the y-change (10 - 2) underneath.",
      "Swap the two changes into their proper places and divide: the y-change over the x-change.",
    ],
    wrongFeedback:
      "Slope is rise OVER run: the y-change belongs on top. Check the size: the line climbs 8 while crossing only 2, so a slope under 1 should smell wrong.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 11],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [1, 2], p2: [3, 10], tone: "a" }],
      points: [{ at: [1, 2], label: "(1, 2)" }, { at: [3, 10], label: "(3, 10)" }],
      caption: "The line through (1, 2) and (3, 10) — it climbs 8 while crossing only 2, so a slope under 1 should smell wrong. The student divided the RUN by the RISE. Slope is rise OVER run: put the y-change back on top and divide.",
    },
  },
  {
    n: 9, type: "short",
    question: "Two phone plans. Plan A: C = 10 + 2g dollars for g gigabytes. Plan B: C = 25 + g dollars. At g = 10, which plan is cheaper, and by how much?",
    answer: "Plan A is cheaper by $5 (A costs $30; B costs $35).", accept: ["Plan A, by $5", "Plan A cheaper by 5 dollars"],
    hints: [
      "Substitute g = 10 into both cost equations.",
      "Plan A: 10 + 2(10) = 30. Plan B: 25 + 10 = 35.",
      "Compare the two totals and subtract the smaller from the larger for the difference.",
    ],
    wrongFeedback:
      "Evaluate BOTH plans at g = 10 - never judge a plan by its fee or its rate alone.",
    visual: {
      kind: "graph",
      xRange: [0, 8],
      yRange: [0, 35],
      xStep: 1,
      yStep: 5,
      axisLabels: { x: "data (g GB)", y: "cost C ($)" },
      lines: [
        { p1: [0, 10], p2: [8, 26], tone: "a", label: "Plan A: C = 10 + 2g" },
        { p1: [0, 25], p2: [8, 33], tone: "b", label: "Plan B: C = 25 + g" },
      ],
      caption: "Both plans graphed — Plan A (tone a) starts cheaper but climbs faster; Plan B (tone b) starts with the bigger fee. The chart stops at 8 GB on purpose: at g = 10, substitute into BOTH equations — never judge a plan by its fee or its rate alone — then compare the two totals.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A 500 L tank drains at a constant rate. Its graph passes through (0 min, 500 L) and (20 min, 300 L). (a) Find the rate of change. (b) Write the equation for volume V after t minutes. (c) State the t-intercept as an ordered pair and say what it means.",
    answer: "(a) -10 L/min (b) V = -10t + 500 (c) (50, 0)", accept: ["(a) -10 L per minute (b) V = -10t + 500 (c) (50, 0) - the tank is empty after 50 minutes.", "-10; V = -10t + 500; (50, 0)"],
    hints: [
      "(a) Change in volume over change in time. (b) b is the starting volume. (c) The t-intercept is where V = 0.",
      "(a) Change = 300 - 500 = -200 over 20 minutes. (b) The slope is your rate; the constant is 500. (c) Solve 0 = (your equation) for t.",
      "(a) Divide -200 by 20. (c) The time is 500 divided by the draining rate's size; write it as (t, 0).",
    ],
    wrongFeedback:
      "(a) Volume change over time change: the change is negative. (c) Set V = 0 and solve; then translate the point back into the story.",
    visual: {
      kind: "graph",
      xRange: [0, 25],
      yRange: [200, 550],
      xStep: 5,
      yStep: 50,
      axisLabels: { x: "time (min)", y: "volume (L)" },
      lines: [{ p1: [0, 500], p2: [20, 300], tone: "a" }],
      points: [{ at: [0, 500], label: "(0, 500)" }, { at: [20, 300], label: "(20, 300)" }],
      caption: "The draining tank's line through (0, 500) and (20, 300). The rate is the volume change, −200 L, over 20 minutes; b is the starting volume. The t-intercept — where V reaches 0 — lies beyond this chart: set V = 0 in your equation and solve, then say what the point means.",
    },
  },
];

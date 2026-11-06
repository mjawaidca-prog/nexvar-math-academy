// Lesson G7U05 L4 - transcribed from curriculum/content/G7U05-L4-graphing-tables-of-values.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U05L4_GOAL =
  "I can graph a table of values as points on a coordinate grid, recognize that a linear relation's points lie on a straight line, and use the line to predict values I didn't calculate.";

export const G7U05L4_VOCAB = [
  { term: "Ordered pair", def: "a point's address, written (x, y): across first (input), then up (output)." },
  { term: "Plot", def: "to place a point on the grid at its ordered pair." },
  { term: "Linear graph", def: "the points of a linear relation, which always line up in one straight line." },
  { term: "Starting value", def: "the output when the input is 0; on the graph it is the point where the line meets the y-axis." },
];

export const G7U05L4_TEACHING = {
  workedExample:
    "Table for y = 2x + 1: x = 0, 1, 2, 3 with y = 1, 3, 5, 7. Step 1: Turn each row into an ordered pair: (0, 1), (1, 3), (2, 5), (3, 7). Step 2: Plot them on a grid with x across (0 to 4) and y up (0 to 8): from the origin, go across 0 and up 1 for the first point; across 1, up 3 for the second; across 2, up 5; across 3, up 7. Step 3: Look at the four points: they lie exactly on one straight line. That is not a coincidence - it is what \"linear\" looks like. The constant difference in the table (+2 per step) becomes the steady climb of the line. Step 4: Use the line: extend it to x = 4 and read off y = 9 - the same value the relation gives (2(4) + 1 = 9), found without a calculation. Say it plainly: table, graph and relation are three views of one pattern. The graph is the fastest view for predicting.",
  selfExplanation: {
    prompt: "Why do the points of a linear relation always line up straight?",
    choices: [
      "Because the output grows by the same amount for every equal step in the input, so the climb never changes",
      "Because we connect them with a ruler",
      "Because the points are plotted in order, from the smallest x to the largest",
    ],
    answer: "Because the output grows by the same amount for every equal step in the input, so the climb never changes",
  },
  paired: "The table for y = x + 4 at x = 1, 2, 3 gives y = 5, 6, 7. Write the ordered pairs and say whether they lie on a straight line. -> (1, 5), (2, 6), (3, 7) - yes, they lie on a straight line (constant difference 1).",
  faded:
    "\"Points (0, 0), (1, 4), (2, ___) lie on one straight line with constant difference 4. The missing output is\" -> 8",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 8],
      xStep: 1, yStep: 2,
      axisLabels: { x: "x", y: "y" },
      lines: [
      { p1: [0, 1], p2: [3, 7], tone: "a" }
      ],
      points: [
      { at: [0, 1], label: "(0, 1)" },
      { at: [1, 3], label: "(1, 3)" },
      { at: [2, 5], label: "(2, 5)" },
      { at: [3, 7], label: "(3, 7)" }
      ],
      caption:
      "Each table row plotted as an ordered pair — across first, then up: (0, 1), (1, 3), (2, 5), (3, 7). The four points lie exactly on one straight line: the table's constant difference, +2, is the line's steady climb.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 8],
      xStep: 1, yStep: 2,
      axisLabels: { x: "x", y: "y" },
      lines: [
      { p1: [1, 5], p2: [3, 7], tone: "a" }
      ],
      points: [
      { at: [1, 5], label: "(1, 5)" },
      { at: [2, 6], label: "(2, 6)" },
      { at: [3, 7], label: "(3, 7)" }
      ],
      caption:
      "The pairs (1, 5), (2, 6), (3, 7) plotted: yes, they lie on a straight line — the outputs climb by the constant difference 1 at every step across.",
    } satisfies VisualSpec,
  },
};

export const G7U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A table gives the points (0, 2), (1, 4), (2, 6), (3, 8). Do these points lie on a straight line? Explain using the outputs.",
    answer: "Yes - each step in x adds exactly 2 to y, so the points lie on one straight line",
    accept: ["Yes - constant difference 2", "Yes, the outputs grow by 2 each step"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 8],
      xStep: 1, yStep: 2,
      axisLabels: { x: "x", y: "y" },
      points: [
      { at: [0, 2] },
      { at: [1, 4] },
      { at: [2, 6] },
      { at: [3, 8] }
      ],
      caption:
      "The table's four points, plotted without labels — read each height off the y-axis. Judge the climb from point to point: is it the same climb every step?",
    },
    hints: [
      "Check the gaps between consecutive outputs.",
      "4 - 2 = 2, 6 - 4 = 2, 8 - 6 = 2: constant difference.",
      "Constant difference means a steady climb - a straight line.",
    ],
    wrongFeedback:
      "Check the output gaps: 4 - 2 = 2, 6 - 4 = 2, 8 - 6 = 2. A constant difference means the climb is steady, so yes - the points lie on one straight line.",
  },
  {
    n: 2, type: "short",
    question: "A graph shows the points (1, 3), (2, 6), (3, 9) on a straight line through the origin. Use the line to find y when x = 5.",
    answer: "15",
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 15],
      xStep: 1, yStep: 5,
      axisLabels: { x: "x", y: "y" },
      lines: [
      { p1: [0, 0], p2: [3, 9], tone: "a" }
      ],
      points: [
      { at: [1, 3] },
      { at: [2, 6] },
      { at: [3, 9] }
      ],
      caption:
      "The graphed line through the origin and its three given points, unlabelled — read their heights off the axis. The line is drawn only as far as the given points; extending its steady climb to x = 5 is your work.",
    },
    hints: [
      "What is the constant difference in the outputs?",
      "The outputs grow by 3 per step: at x = 4, y = 12; at x = 5, y = 15.",
      "y = 15 (the relation is y = 3x: 3(5) = 15).",
    ],
    wrongFeedback:
      "The outputs grow by 3 per step: at x = 4, y = 12, and at x = 5, y = 15. The relation is y = 3x.",
  },
  {
    n: 3, type: "mc",
    question: "Which set of points lies on a straight line?",
    choices: [
      "(0, 0), (1, 2), (2, 5)",
      "(0, 1), (1, 3), (2, 5), (3, 7)",
      "(1, 2), (2, 4), (3, 7)",
      "(0, 3), (1, 5), (2, 6)",
    ],
    answer: "(0, 1), (1, 3), (2, 5), (3, 7)",
    hints: [
      "Compute the output gaps in each set.",
      "A: gaps 2, 3. C: gaps 2, 3. D: gaps 2, 1. Only B has equal gaps: 2, 2, 2.",
      "B - constant difference means a straight line.",
    ],
    wrongFeedback:
      "Compute the output gaps in each set: A has gaps 2, 3; C has gaps 2, 3; D has gaps 2, 1. Only (0, 1), (1, 3), (2, 5), (3, 7) has equal gaps - 2, 2, 2 - so only it lies on a straight line.",
  },
  {
    n: 4, type: "short",
    question: "A cost graph for muffins passes through (0, 0), (2, 6) and (4, 12), where x is the number of muffins and y is the cost in dollars. What does 1 muffin cost?",
    answer: "$3", accept: ["3", "$3 per muffin"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 12],
      xStep: 1, yStep: 2,
      axisLabels: { x: "muffins", y: "cost ($)" },
      points: [
      { at: [0, 0] },
      { at: [2, 6] },
      { at: [4, 12] }
      ],
      caption:
      "The cost graph's three given points, unlabelled — read each cost off the y-axis. The middle point prices 2 muffins; the price of 1 is half of that point's height.",
    },
    hints: [
      "The line is straight and starts at the origin, so cost per muffin is the same everywhere. Use the (2, 6) point.",
      "2 muffins cost $6, so each muffin costs 6 / 2.",
      "$3 per muffin (check: 4 x 3 = 12).",
    ],
    wrongFeedback:
      "The line passes through the origin, so the price per muffin is the same at every point: 2 muffins cost $6, so 1 muffin costs 6 / 2 = $3.",
  },
  {
    n: 5, type: "short",
    question: "A graph shows water filling a tank: points (0 min, 20 L), (5 min, 35 L), (10 min, 50 L). At what rate is the tank filling?",
    answer: "3 L per minute", accept: ["3", "3 litres per minute"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 50],
      xStep: 5, yStep: 10,
      axisLabels: { x: "time (min)", y: "water (L)" },
      points: [
      { at: [0, 20] },
      { at: [5, 35] },
      { at: [10, 50] }
      ],
      caption:
      "The tank's three graphed points, unlabelled — read the litres off the y-axis at 0, 5 and 10 minutes. The rate is the total gain in litres divided by the minutes it took.",
    },
    hints: [
      "Rate means: how much does the output grow per 1 unit of input? Compare the first and last points.",
      "In 10 minutes the water grows from 20 L to 50 L - a gain of 30 L.",
      "30 L / 10 min = 3 L per minute.",
    ],
    wrongFeedback:
      "Compare the first and last points: in 10 minutes the water grows from 20 L to 50 L, a gain of 30 L. Rate: 30 / 10 = 3 L per minute.",
  },
  {
    n: 6, type: "mc",
    question: "A graph's points are (0, 4), (1, 6), (2, 8). What is the starting value of this relation?",
    choices: ["2", "4", "6", "0"], answer: "4",
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 8],
      xStep: 1, yStep: 2,
      axisLabels: { x: "x", y: "y" },
      points: [
      { at: [0, 4] },
      { at: [1, 6] },
      { at: [2, 8] }
      ],
      caption:
      "The graph's three points, unlabelled. The starting value is a reading, not a calculation: find the point whose across value is 0 and read its height.",
    },
    hints: [
      "The starting value is the output when the input is 0. Which point has x = 0?",
      "The point (0, 4): across 0, up 4.",
      "Starting value = 4 (it is the constant in y = 2x + 4).",
    ],
    wrongFeedback:
      "The starting value is the output when the input is 0. The point (0, 4) has x = 0, so the starting value is 4.",
  },
  {
    n: 7, type: "short",
    question: "An earnings graph is a straight line through (1, 12), (2, 24), (3, 36), where x is hours worked and y is dollars earned. How much is earned in 7 hours?",
    answer: "$84", accept: ["84", "84 dollars"],
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 36],
      xStep: 1, yStep: 12,
      axisLabels: { x: "hours", y: "earnings ($)" },
      lines: [
      { p1: [1, 12], p2: [3, 36], tone: "a" }
      ],
      points: [
      { at: [1, 12] },
      { at: [2, 24] },
      { at: [3, 36] }
      ],
      caption:
      "The earnings line and its three given points, unlabelled — read the dollars off the y-axis. One hour's pay is the climb from one point to the next; 7 hours is that climb seven times.",
    },
    hints: [
      "Find the pay for 1 hour from the graph, then scale up.",
      "Each hour adds $12 (constant difference 12), so the relation is y = 12x.",
      "y = 12(7) = $84.",
    ],
    wrongFeedback:
      "Each hour adds $12, so the relation is y = 12x. In 7 hours: 12(7) = $84.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana's table is x: 1, 2, 3 with y: 2, 4, 6. She plots the points (2, 1), (4, 2), (6, 3) and is puzzled that her line looks wrong. Find Ana's mistake and give the correct points.",
    answer: "(1, 2), (2, 4), (3, 6)",
    accept: ["(1,2), (2,4), (3,6)", "She swapped the coordinates; correct points: (1, 2), (2, 4), (3, 6)", "Ana swapped the coordinates - she plotted (y, x) instead of (x, y). The correct points are (1, 2), (2, 4), (3, 6)"],
    hints: [
      "In an ordered pair, which value is written first, and what does it control - across or up?",
      "Compare Ana's first point with the table's first row: the row is x = 1, y = 2, but she plotted across 2, up 1.",
      "Swap them back: (1, 2), (2, 4), (3, 6) - these climb steadily on a straight line.",
    ],
    wrongFeedback:
      "An ordered pair is (across, up) - input first, output second. (2, 4) and (4, 2) are different points; the table's row order decides.",
  },
  {
    n: 9, type: "short",
    question: "A temperature graph starts at (0 h, 4°C) and climbs steadily by 2°C per hour, passing through (1, 6) and (2, 8). What temperature does the graph show at 3 hours?",
    answer: "10°C", accept: ["10", "10 degrees C"],
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 10],
      xStep: 1, yStep: 2,
      axisLabels: { x: "time (h)", y: "temperature (°C)" },
      lines: [
      { p1: [0, 4], p2: [2, 8], tone: "a" }
      ],
      points: [
      { at: [0, 4] },
      { at: [1, 6] },
      { at: [2, 8] }
      ],
      caption:
      "The temperature graph as given, ending at hour 2 — read the three heights off the axis. Hour 3 is one more steady step of the same climb past the last point.",
    },
    hints: [
      "Extend the pattern of the points one more step.",
      "Outputs: 4, 6, 8, ... growing by 2 - the next is 10.",
      "At 3 hours the graph shows 10°C.",
    ],
    wrongFeedback:
      "Extend the points one more step: the outputs run 4, 6, 8, growing by 2 each hour, so at 3 hours the graph shows 10°C.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - comparing two lines",
    question: "Line A passes through (0, 0) and (4, 20). Line B passes through (0, 10) and (4, 20). At x = 2, which line has the greater y-value, and what are both values?",
    answer: "Line B; A = 10, B = 15",
    accept: ["Line B; A = 10, B = 15", "B - 15 vs 10", "Line B, with 15; Line A has 10", "Line B is greater at x = 2: Line A is at 10, Line B is at 15"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 20],
      xStep: 1, yStep: 5,
      axisLabels: { x: "x", y: "y" },
      lines: [
      { p1: [0, 0], p2: [4, 20], tone: "a", label: "Line A" },
      { p1: [0, 10], p2: [4, 20], tone: "b", label: "Line B" }
      ],
      points: [
      { at: [0, 0] },
      { at: [4, 20] },
      { at: [0, 10] }
      ],
      caption:
      "Both lines drawn between their given endpoints only, their meeting point shared at the right. At x = 2 — halfway across — read each line's height off the y-axis and compare: the lines only agree at x = 4.",
    },
    hints: [
      "Find each line's value at x = 2 - halfway between the given points in x.",
      "Line A climbs 20 over 4 steps: 5 per step, so at x = 2 it is at 10. Line B climbs from 10 to 20 over 4 steps: 2.5 per step, so at x = 2 it is at 10 + 5 = 15.",
      "B (15) > A (10) at x = 2 - they only meet at x = 4.",
    ],
    wrongFeedback:
      "Find each line's rate first. Line A climbs 20 in 4 steps - 5 per step - so at x = 2 it is at 10. Line B climbs from 10 to 20 - 2.5 per step - so at x = 2 it is at 10 + 2(2.5) = 15. Line B is greater there; the lines meet only at x = 4.",
  },
];

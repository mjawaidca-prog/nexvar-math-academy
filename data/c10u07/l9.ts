// Lesson C10U07 L9 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L9_GOAL =
  "I can write the equation of a linear relation given a graph description, a point and the slope, two points, or a point and a parallel/perpendicular line - by hand, explaining my reasoning - and solve problems with the equation.";

export const C10U07L9_VOCAB = [
  { term: "Slope formula", def: "m = (y2 - y1) / (x2 - x1), the same-order subtraction of two points' coordinates." },
  { term: "Substitution", def: "replacing a variable by a known value (e.g. putting a point's coordinates into y = mx + b) to solve for the one remaining unknown." },
  { term: "Two strategies for the equation", def: "substitute into slope-point form directly, or substitute into y = mx + b to find b; both are acceptable, and checking with the second point is mandatory." },
];

export const C10U07L9_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "Graph first: a line is described by its intercepts: it crosses the y-axis at (0, -1) and passes through (3, 5). From the description, b = -1 immediately. Slope = (5 - (-1)) / (3 - 0) = 6 / 3 = 2. Equation: y = 2x - 1. Two points: through (2, 3) and (5, 12): slope = (12 - 3) / (5 - 2) = 9 / 3 = 3. Now substitute one point into y = mx + b: 3 = 3(2) + b -> b = -3. Equation: y = 3x - 3. MANDATORY check with the other point: 3(5) - 3 = 12 - the check is what catches inverted slopes. (The same answer comes from slope-point: y - 3 = 3(x - 2) expands to y = 3x - 3.)",
  selfExplanation: {
    prompt: "After finding an equation from two points, checking with the SECOND point matters because...",
    choices: [
      "The first point was used to build the equation, so it fits automatically; only the unused point can expose an error",
      "It is a formality with no purpose",
      "Because a line that fits one of its points must fit the other one too",
    ],
    answer: "The first point was used to build the equation, so it fits automatically; only the unused point can expose an error",
  },
  paired:
    "Write the equation of the line through (1, 4) and (3, 10). -> Slope = 6 / 2 = 3; 4 = 3(1) + b -> b = 1; y = 3x + 1. Check: 3(3) + 1 = 10",
  faded:
    "\"Through (0, 2) and (4, 6): slope = ___; b = ___; equation y = ___.\" -> slope 1; b = 2; y = x + 2",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-2, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, -1],
          p2: [3, 5],
          tone: "a",
          label: "y = 2x − 1",
        },
      ],
      points: [
        {
          at: [0, -1],
          label: "(0, −1)",
        },
        {
          at: [3, 5],
          label: "(3, 5)",
        },
      ],
      caption: "The graph-first build: the line crosses the y-axis at (0, −1), so b = −1 comes free, and through (3, 5) its slope is (5 − (−1)) / (3 − 0) = 2 — assembled, y = 2x − 1.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 11],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [1, 4],
          p2: [3, 10],
          tone: "a",
          label: "y = 3x + 1",
        },
      ],
      points: [
        {
          at: [1, 4],
          label: "(1, 4)",
        },
        {
          at: [3, 10],
          label: "(3, 10)",
        },
      ],
      caption: "The line through (1, 4) and (3, 10): slope = 6 / 2 = 3, then 4 = 3(1) + b gives b = 1, so y = 3x + 1. The second point was not used in the build, which is what makes it a real check: 3(3) + 1 = 10.",
    },
  },
};

export const C10U07L9_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line is described as passing through (0, 3) and (4, 11). Write its equation in slope-intercept form.",
    answer: "y = 2x + 3",
    accept: ["y = 2x + 3"],
    hints: [
      "The point (0, 3) hands you b directly. Slope comes from the two points.",
      "Slope = (11 - 3) / (4 - 0) = 2; b = 3.",
      "y = 2x + 3 (check at x = 4: 8 + 3 = 11).",
    ],
    wrongFeedback: "Two points give slope first: (11 - 3)/(4 - 0) = 2, and (0, 3) hands you b = 3 directly: y = 2x + 3. Check at (4, 11): 8 + 3 = 11.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 12],
      xStep: 1,
      yStep: 2,
      points: [
        {
          at: [0, 3],
          label: "(0, 3)",
        },
        {
          at: [4, 11],
          label: "(4, 11)",
        },
      ],
      caption: "The two given points, (0, 3) and (4, 11), with no line drawn — assembling the line is the work. One of the points sits on the y-axis, so one number of y = mx + b is handed to you; the slope comes from the change between the points.",
    },
  },
  {
    n: 2, type: "short",
    question: "Write the equation of the line with slope 3 through (2, 7), in slope-intercept form.",
    answer: "y = 3x + 1",
    accept: ["y = 3x + 1"],
    hints: [
      "Substitute the point into y = mx + b to find b.",
      "7 = 3(2) + b -> b = 1. (Or slope-point: y - 7 = 3(x - 2) -> y = 3x + 1.)",
      "y = 3x + 1.",
    ],
    wrongFeedback: "Use the point to solve for b: 7 = 3(2) + b gives b = 1: y = 3x + 1. The point is not decoration - it determines the intercept.",
  },
  {
    n: 3, type: "mc",
    question: "The line through (0, -4) with slope -1/2 has equation:",
    choices: ["y = -1/2 x - 4", "y = -1/2 x + 4", "y = -2x - 4", "y = 1/2 x - 4"],
    answer: "y = -1/2 x - 4",
    hints: [
      "The point (0, -4) is the y-intercept - b = -4, so only options with b = -4 survive (the first and third).",
      "Now the slope must be -1/2: the first option has m = -1/2; the third has m = -2.",
      "y = -1/2 x - 4.",
    ],
    wrongFeedback: "The line crosses at (0, -4), so b = -4, and the slope is -1/2: y = -1/2 x - 4. Slope -2 is the reciprocal slip; +4 puts the crossing on the wrong side.",
  },
  {
    n: 4, type: "short",
    question: "Write the equation of the line through (1, 1) and (4, 10).",
    answer: "y = 3x - 2",
    accept: ["y = 3x - 2"],
    hints: [
      "Slope first: (10 - 1) / (4 - 1).",
      "Slope = 9 / 3 = 3. Substitute (1, 1): 1 = 3 + b -> b = -2.",
      "y = 3x - 2 (check at (4, 10): 12 - 2 = 10).",
    ],
    wrongFeedback: "Slope = (10 - 1)/(4 - 1) = 3; then 1 = 3(1) + b gives b = -2: y = 3x - 2. Verify at BOTH points - the second-point check is this unit's habit.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 11],
      xStep: 1,
      yStep: 2,
      points: [
        {
          at: [1, 1],
          label: "(1, 1)",
        },
        {
          at: [4, 10],
          label: "(4, 10)",
        },
      ],
      caption: "The two given points, (1, 1) and (4, 10), and no line — the line is the product. Slope first, from the change between the points; then substitute one point to find b, and keep the other point back as your check.",
    },
  },
  {
    n: 5, type: "short",
    question: "Write the equation of the line through (-1, 4) and (2, -5).",
    answer: "y = -3x + 1",
    accept: ["y = -3x + 1"],
    hints: [
      "Slope = (-5 - 4) / (2 - (-1)) - note the run is 3, not 1.",
      "Slope = -9 / 3 = -3. Substitute (-1, 4): 4 = -3(-1) + b -> b = 1.",
      "y = -3x + 1 (check at (2, -5): -6 + 1 = -5).",
    ],
    wrongFeedback: "Slope = (-5 - 4)/(2 - (-1)) = -9/3 = -3; then 4 = -3(-1) + b gives b = 1: y = -3x + 1. Mind the double negatives in both differences.",
    visual: {
      kind: "graph",
      xRange: [-2, 3],
      yRange: [-6, 5],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [-1, 4],
          label: "(−1, 4)",
        },
        {
          at: [2, -5],
          label: "(2, −5)",
        },
      ],
      caption: "The two given points, (−1, 4) and (2, −5), with no line drawn. The second point sits lower than the first, so expect a negative slope — and mind the run: from x = −1 to x = 2 is a change of 3, because subtracting a negative adds.",
    },
  },
  {
    n: 6, type: "mc",
    question: "The line through (3, 8) parallel to y = 4x - 1 has equation:",
    choices: ["y = 4x - 4", "y = 4x + 8", "y = -1/4 x + 8", "y = 4x + 20"],
    answer: "y = 4x - 4",
    hints: [
      "Parallel -> keep slope 4; the -1/4 option is the perpendicular decoy. Find b from the point.",
      "8 = 4(3) + b -> b = -4.",
      "y = 4x - 4.",
    ],
    wrongFeedback: "Parallel keeps the slope 4: the line is y = 4x + b through (3, 8): 8 = 12 + b gives b = -4: y = 4x - 4. A perpendicular slope (-1/4) answers a different question.",
  },
  {
    n: 7, type: "short",
    question: "Banquet data (exact, from a hall's price list): 10 guests cost $350; 30 guests cost $550. Write the equation relating total cost C to guests g, and state a reasonable domain restriction.",
    answer: "C = 10g + 250; domain: g a whole number, g >= 0 (further capped by the hall's capacity in practice).",
    accept: ["C = 10g + 250; g >= 0, whole numbers"],
    hints: [
      "Treat the data as two points (10, 350) and (30, 550) and find the slope - dollars per guest.",
      "Slope = (550 - 350) / (30 - 10) = 200 / 20 = 10. Then 350 = 10(10) + b -> b = 250.",
      "C = 10g + 250 (check: 10(30) + 250 = 550); g counts whole people, g >= 0.",
    ],
    wrongFeedback: "Slope from the two price points: (550 - 350)/(30 - 10) = 10 dollars per guest; then 350 = 10(10) + b gives b = 250: C = 10g + 250. The equation alone is incomplete - the stem also demands the domain (whole numbers of guests, g >= 0).",
    visual: {
      kind: "graph",
      xRange: [0, 35],
      yRange: [300, 600],
      xStep: 5,
      yStep: 50,
      axisLabels: {
        x: "guests (g)",
        y: "total cost C ($)",
      },
      points: [
        {
          at: [10, 350],
          label: "(10, 350)",
        },
        {
          at: [30, 550],
          label: "(30, 550)",
        },
      ],
      caption: "The hall's two price points: (10 guests, $350) and (30 guests, $550). Treat them as two points on one line — the slope between them is the dollars charged per guest, and the chart deliberately starts at $300, so the starting fee cannot be read off: it has to come from substituting a point into C = mg + b.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben finds the equation through (1, 2) and (4, 14) as follows: slope = (4 - 1) / (14 - 2) = 3/12 = 1/4; then from (1, 2): 2 = 1/4 + b, so b = 7/4 and y = (1/4)x + 7/4. His equation fits (1, 2) - so why is it wrong? Find the error and the correct equation.",
    answer: "y = 4x - 2",
    accept: ["He inverted the slope; correct equation y = 4x - 2", "Ben inverted the slope (run over rise, the L3 error). Correct slope = (14 - 2) / (4 - 1) = 12 / 3 = 4; then 2 = 4(1) + b -> b = -2; y = 4x - 2. His line passes through (1, 2) because he forced it to, but fails the second point: (1/4)(4) + 7/4 = 11/4, not 14 - which is why the second-point check is mandatory."],
    hints: [
      "Test Ben's equation at the UNUSED point (4, 14) - what does it give?",
      "(1/4)(4) + 7/4 = 1 + 1.75 = 2.75, not 14. Now find where the build went wrong: compare his slope fraction with (change in y) / (change in x).",
      "He divided change in x by change in y. Correct: slope 4, y = 4x - 2, verified at both points.",
    ],
    wrongFeedback: "Slope is rise ÷ run: (14 - 2)/(4 - 1) = 4, not 1/4 - Ben inverted it (the L3 error). Then 2 = 4(1) + b gives b = -2: y = 4x - 2. A line forced through the first point always 'fits' it; only the second point can expose the error.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 15],
      xStep: 1,
      yStep: 3,
      points: [
        {
          at: [1, 2],
          label: "(1, 2)",
        },
        {
          at: [4, 14],
          label: "(4, 14)",
        },
      ],
      caption: "Ben's two points, (1, 2) and (4, 14), with no line drawn — neither Ben's line nor the correct one. His equation was forced through the first point, so test it where it was never forced: at the second point. Then rebuild the slope as change in y over change in x.",
    },
  },
  {
    n: 9, type: "short",
    question: "Write the equation of the line through (5, -2) perpendicular to y = (1/3)x + 2.",
    answer: "y = -3x + 13",
    accept: ["y = -3x + 13"],
    hints: [
      "Perpendicular slope: flip 1/3 and change the sign -> -3.",
      "Substitute (5, -2): -2 = -3(5) + b -> -2 = -15 + b -> b = 13.",
      "y = -3x + 13 (check: -3(5) + 13 = -2).",
    ],
    wrongFeedback: "Perpendicular slope to 1/3 is -3; then -2 = -3(5) + b gives b = 13: y = -3x + 13. Check at (5, -2): -15 + 13 = -2.",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [-3, 5],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 2],
          p2: [3, 3],
          tone: "a",
          label: "y = (1/3)x + 2",
        },
      ],
      points: [
        {
          at: [5, -2],
          label: "(5, −2)",
        },
      ],
      caption: "The given line, y = (1/3)x + 2 (tone a), and the marked point (5, −2) that the new line must pass through. The new line is NOT drawn — perpendicular fixes only its slope: flip 1/3 and change its sign, then substitute the marked point to find b.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line is described from its graph: it crosses the y-axis at -3 and passes through (6, 9). (a) Write its equation in slope-intercept form. (b) Write it in general form. (c) Verify the general form at (6, 9).",
    answer: "(a) y = 2x - 3 (b) 2x - y - 3 = 0",
    accept: ["y = 2x - 3; 2x - y - 3 = 0", "(a) Slope = (9 - (-3)) / (6 - 0) = 2, b = -3 -> y = 2x - 3. (b) 2x - y - 3 = 0. (c) 2(6) - 9 - 3 = 12 - 9 - 3 = 0."],
    hints: [
      "The y-axis crossing hands you b = -3; the second point gives the slope.",
      "Slope = 12 / 6 = 2 -> y = 2x - 3. General form: move terms left, keeping A positive.",
      "y = 2x - 3; 2x - y - 3 = 0, verified at (6, 9).",
    ],
    wrongFeedback: "Slope from the intercept and the point: (9 - (-3))/(6 - 0) = 2, with b = -3, so (a) y = 2x - 3. (b) Move everything left: 2x - y - 3 = 0. Verify at (6, 9): 12 - 9 - 3 = 0 ✓.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [-4, 10],
      xStep: 1,
      yStep: 2,
      points: [
        {
          at: [0, -3],
          label: "(0, −3)",
        },
        {
          at: [6, 9],
          label: "(6, 9)",
        },
      ],
      caption: "The graph description as two points: the y-axis crossing (0, −3) and the point (6, 9), with no line drawn. The crossing hands you b; the second point gives the slope. Part (b) then rewrites the same line in general form — and part (c) tests that form at (6, 9), the point the build did not spend on b.",
    },
  },
];

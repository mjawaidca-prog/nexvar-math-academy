// Lesson C10U07 L3 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L3_GOAL =
  "I can calculate the slope of a line or segment from any two points, explain the slopes of horizontal and vertical lines, find another point on a line from its slope, and interpret slope as a rate of change with units.";

export const C10U07L3_VOCAB = [
  { term: "Slope", def: "the number m = rise / run that measures a line's steepness and direction." },
  { term: "Rise", def: "the change in the output (vertical change) between two points: y2 - y1." },
  { term: "Run", def: "the change in the input (horizontal change) between two points: x2 - x1." },
  { term: "Rate of change", def: "slope in context, always stated with units (e.g. 60 dollars per hour)." },
];

export const C10U07L3_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "Find the slope of the line through (2, 3) and (6, 11). Step 1: Rise = change in y = 11 - 3 = 8. Run = change in x = 6 - 2 = 4. Step 2: Slope m = rise / run = 8 / 4 = 2. Step 3: Sanity check the sign - as x increases, y increases, so a positive slope is right. Each step of 1 in x adds 2 to y. Two special cases: through (1, 4) and (6, 4) the rise is 0, so the slope is 0 (a horizontal line). Through (3, 7) and (3, -2) the run is 0, and division by zero is impossible - the slope is undefined (a vertical line). Say it plainly: slope = (change in y) / (change in x), computed in the same order for both.",
  selfExplanation: {
    prompt: "The slope through (0, 5) and (5, 0) must be negative because...",
    choices: [
      "As x increases from 0 to 5, y decreases from 5 to 0 - the line falls",
      "Negative answers are always wrong, so it must be positive",
      "Because slope is run over rise when the line rises steeply",
    ],
    answer: "As x increases from 0 to 5, y decreases from 5 to 0 - the line falls",
  },
  paired:
    "Find the slope through (1, 6) and (4, 15). -> m = (15 - 6) / (4 - 1) = 9 / 3 = 3",
  faded:
    "\"The slope through (2, 1) and (6, 9): rise = ___, run = ___, slope = ___.\" -> rise 8, run 4, slope 2",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 12],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [2, 3],
          p2: [6, 11],
          tone: "a",
        },
      ],
      polygons: [
        {
          points: [[2, 3], [6, 3], [6, 11]],
          tone: "b",
        },
      ],
      points: [
        {
          at: [2, 3],
          label: "(2, 3)",
        },
        {
          at: [6, 11],
          label: "(6, 11)",
        },
      ],
      caption: "The line through (2, 3) and (6, 11), with its slope triangle drawn underneath: run 4 across (from x = 2 to x = 6), then rise 8 up (from y = 3 to y = 11). Slope m = rise / run = 8 / 4 = 2 — each step of 1 in x adds 2 to y.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 16],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [1, 6],
          p2: [4, 15],
          tone: "a",
        },
      ],
      polygons: [
        {
          points: [[1, 6], [4, 6], [4, 15]],
          tone: "b",
        },
      ],
      points: [
        {
          at: [1, 6],
          label: "(1, 6)",
        },
        {
          at: [4, 15],
          label: "(4, 15)",
        },
      ],
      caption: "The slope triangle for (1, 6) and (4, 15): run 3 across, rise 9 up. Slope = 9 / 3 = 3. Subtract in the same order for both legs — rise from the y-values, run from the x-values.",
    },
  },
};

export const C10U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the slope of the line through (1, 2) and (4, 8).",
    answer: "2",
    hints: [
      "Slope is rise / run - find the change in y and the change in x.",
      "Rise = 8 - 2 = 6; run = 4 - 1 = 3.",
      "m = 6 / 3 = 2.",
    ],
    wrongFeedback: "Slope is rise / run between the SAME two points: (8 - 2) / (4 - 1) = 6 / 3 = 2. Pair each y-difference with the x-difference from the same points, in the same order.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 9],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [1, 2],
          p2: [4, 8],
          tone: "a",
        },
      ],
      points: [
        {
          at: [1, 2],
          label: "(1, 2)",
        },
        {
          at: [4, 8],
          label: "(4, 8)",
        },
      ],
      caption: "The line through the two given points, (1, 2) and (4, 8). No triangle is drawn — the legs are yours: rise from the y-values, run from the x-values, then divide. Slope is rise OVER run.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the slope of the line through (0, 5) and (5, 0).",
    answer: "-1",
    hints: [
      "As x grows, y shrinks - expect a negative answer.",
      "Rise = 0 - 5 = -5; run = 5 - 0 = 5.",
      "m = -5 / 5 = -1.",
    ],
    wrongFeedback: "As x grows, y falls - the slope must be negative: (0 - 5) / (5 - 0) = -5 / 5 = -1. A falling line always carries a negative slope.",
    visual: {
      kind: "graph",
      xRange: [-1, 6],
      yRange: [-1, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 5],
          p2: [5, 0],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 5],
          label: "(0, 5)",
        },
        {
          at: [5, 0],
          label: "(5, 0)",
        },
      ],
      caption: "The line through (0, 5) and (5, 0) — it FALLS as x grows, so its slope must come out negative. Rise = 0 − 5, run = 5 − 0: keep that order and divide.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which line is the steepest?",
    choices: ["Slope 3", "Slope -4", "Slope 1/2", "Slope -2"],
    answer: "Slope -4",
    hints: [
      "Steepness is about size, not sign - compare absolute values.",
      "|3| = 3, |-4| = 4, |1/2| = 0.5, |-2| = 2.",
      "The largest is 4 -> slope -4 (it falls steeply, but steep is steep).",
    ],
    wrongFeedback: "Steepness is the ABSOLUTE value of the slope: |-4| = 4 beats 3, 2 and 1/2. The sign only says direction (falling), not steepness.",
  },
  {
    n: 4, type: "short",
    question: "Find the slope of the line through (3, 7) and (3, -2), or state that it is undefined.",
    answer: "Undefined - the two points share x = 3 (vertical line); run = 0 and division by zero is impossible.",
    accept: ["Undefined", "Slope is undefined"],
    hints: [
      "Compute the run first: 3 - 3.",
      "Run = 0, so rise / run would divide by zero.",
      "Vertical line -> slope undefined.",
    ],
    wrongFeedback: "Both points have x = 3, so the run is 0 and the slope would divide by zero: undefined. A vertical line has no slope - do not report 0, which belongs to horizontal lines.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [-3, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [3, 7],
          p2: [3, -2],
          tone: "a",
        },
      ],
      points: [
        {
          at: [3, 7],
          label: "(3, 7)",
        },
        {
          at: [3, -2],
          label: "(3, −2)",
        },
      ],
      caption: "Both points stand at x = 3, so the line is vertical. Compute the run before you divide — then ask what dividing the rise by that run would ask you to do. That impossibility has a name, and the name is the answer.",
    },
  },
  {
    n: 5, type: "short",
    question: "Find the slope of the line through (1, 4) and (6, 4).",
    answer: "0",
    hints: [
      "Both points have the same y-value - picture the line.",
      "Rise = 4 - 4 = 0; run = 5.",
      "m = 0 / 5 = 0 (horizontal line).",
    ],
    wrongFeedback: "The y-values are equal (4 and 4), so the rise is 0 and the slope is 0 / 5 = 0. A horizontal line has slope 0 - not undefined.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [1, 4],
          p2: [6, 4],
          tone: "a",
        },
      ],
      points: [
        {
          at: [1, 4],
          label: "(1, 4)",
        },
        {
          at: [6, 4],
          label: "(6, 4)",
        },
      ],
      caption: "The line through (1, 4) and (6, 4) runs dead level. What is the rise when the two y-values are equal? That rise, divided by the run of 5, is the slope of every horizontal line.",
    },
  },
  {
    n: 6, type: "short",
    question: "A plumber's cost graph passes through (0 h, $60) and (3 h, $240). Find the slope and explain what it means.",
    answer: "Slope = (240 - 60) / (3 - 0) = 60, i.e. $60 per hour - the labour rate. (The $60 at h = 0 is the call-out fee.)",
    accept: ["$60 per hour", "60 dollars per hour"],
    hints: [
      "Slope here is a rate: dollars divided by hours.",
      "Change in cost = 240 - 60 = 180 dollars over 3 hours.",
      "180 / 3 = $60 per hour.",
    ],
    wrongFeedback: "Slope with units: (240 - 60) dollars / (3 - 0) hours = 60 dollars per hour - the labour rate. A bare 60 drops the meaning the question asks for; the $60 at h = 0 is the separate call-out fee.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 300],
      xStep: 1,
      yStep: 50,
      axisLabels: {
        x: "time (h)",
        y: "cost ($)",
      },
      lines: [
        {
          p1: [0, 60],
          p2: [3, 240],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 60],
          label: "(0, 60)",
        },
        {
          at: [3, 240],
          label: "(3, 240)",
        },
      ],
      caption: "The plumber's cost line through (0, 60) and (3, 240). Slope here is a rate, so its units matter: change in cost, in dollars, divided by change in time, in hours. The point at h = 0 is the call-out fee — it is not part of the hourly rate.",
    },
  },
  {
    n: 7, type: "short",
    question: "A line has slope 3/2 and passes through (2, 1). Give another point on the line.",
    answer: "(4, 4)", accept: ["(4, 4)", "Any point (2 + 2k, 1 + 3k), e.g. (4, 4)", "(6, 7)", "(0, -2)"],
    hints: [
      "Slope 3/2 means: run 2, rise 3.",
      "Add run 2 to x: 2 + 2 = 4; add rise 3 to y: 1 + 3 = 4.",
      "(4, 4).",
    ],
    wrongFeedback: "Use the slope as a step: from (2, 1), run 2 and rise 3 lands on (4, 4). Any point (2 + 2k, 1 + 3k) works - but the two coordinates must move together in the 3:2 ratio.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam computes the slope through (2, 5) and (6, 17) as (6 - 2) / (17 - 5) = 4/12 = 1/3. Find his error and the correct slope.",
    answer: "3",
    accept: ["Sam inverted rise and run; the correct slope is 3", "Sam divided run by rise - he inverted the fraction. Slope is rise / run: (17 - 5) / (6 - 2) = 12 / 4 = 3."],
    hints: [
      "Check the numerator: slope's top number must be the change in which variable?",
      "Sam put the change in x = 4 on top and the change in y = 12 underneath; slope needs the change in y on top.",
      "Correct slope = 12 / 4 = 3.",
    ],
    wrongFeedback: "Slope is rise ÷ run, in that order: (17 - 5) / (6 - 2) = 12 / 4 = 3. Sam divided run by rise - the inverted fraction is the single most common slope error; pair each y-difference with the x-difference from the SAME two points.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 18],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [2, 5],
          p2: [6, 17],
          tone: "a",
        },
      ],
      points: [
        {
          at: [2, 5],
          label: "(2, 5)",
        },
        {
          at: [6, 17],
          label: "(6, 17)",
        },
      ],
      caption: "The line through Sam's two points — it climbs 12 while it crosses only 4, so a slope of 1/3, a gentle climb, already smells wrong. Check which change Sam put on top: slope's numerator is the change in y. Redo the division in the right order.",
    },
  },
  {
    n: 9, type: "short",
    question: "A road rises 45 m over a horizontal distance of 750 m. Find the slope as a percent (the road's \"grade\").",
    answer: "6%",
    hints: [
      "Grade = rise / run, then written as a percent.",
      "45 / 750 = 0.06.",
      "0.06 = 6% grade.",
    ],
    wrongFeedback: "Percent grade is slope x 100: 45 / 750 = 0.06 = 6%. Rise and run must be in the same units (both metres here) before dividing.",
    visual: {
      kind: "graph",
      xRange: [0, 800],
      yRange: [0, 50],
      xStep: 100,
      yStep: 10,
      axisLabels: {
        x: "horizontal distance (m)",
        y: "rise (m)",
      },
      lines: [
        {
          p1: [0, 0],
          p2: [750, 45],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 0],
          label: "(0, 0)",
        },
        {
          at: [750, 45],
          label: "(750, 45)",
        },
      ],
      caption: "The road's profile as a line: 45 metres of rise spread over 750 metres of horizontal distance. Grade is rise / run as a percent — divide first, then rewrite the decimal as a percent.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Explain why ANY two points on a line give the same slope. Use the line through (0, 1), (2, 5) and (4, 9): compute the slope from the first pair and from the outer pair.",
    answer: "Slope 2 from both pairs",
    accept: ["Both pairs give slope 2 - rise and run scale together on a straight line", "2 and 2 - the ratio is constant", "From (0, 1) and (2, 5): (5 - 1) / (2 - 0) = 4 / 2 = 2. From (0, 1) and (4, 9): (9 - 1) / (4 - 0) = 8 / 4 = 2. The slopes agree because a line climbs at a constant rate - doubling the run doubles the rise, so the ratio rise / run never changes."],
    hints: [
      "Compute both slopes first, then look for why they match.",
      "Pair 1: 4 / 2 = 2. Outer pair: 8 / 4 = 2.",
      "Rise and run scale together on a straight line, so their ratio is constant - any two points give slope 2.",
    ],
    wrongFeedback: "Both pairs give slope 2: (5 - 1)/(2 - 0) = 2 and (9 - 1)/(4 - 0) = 2. On a straight line, doubling the run doubles the rise, so the ratio never changes - that is what 'constant rate' means.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 10],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [0, 1],
          p2: [4, 9],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 1],
          label: "(0, 1)",
        },
        {
          at: [2, 5],
          label: "(2, 5)",
        },
        {
          at: [4, 9],
          label: "(4, 9)",
        },
      ],
      caption: "All three given points on one line: (0, 1), (2, 5) and (4, 9). Compute the slope from the first pair, then from the outer pair — the outer pair's rise and run are exactly double the first pair's, and doubling top and bottom of a fraction leaves its value alone. That is why any two points give the same slope.",
    },
  },
];

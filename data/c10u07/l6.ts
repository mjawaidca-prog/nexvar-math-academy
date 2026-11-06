// Lesson C10U07 L6 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L6_GOAL =
  "I can find the x- and y-intercepts of a linear relation from a graph description or an equation, state them as ordered pairs, and explain what each intercept means in a context.";

export const C10U07L6_VOCAB = [
  { term: "x-intercept", def: "the x-coordinate where the graph crosses the x-axis; the point (a, 0). Found by setting y = 0." },
  { term: "y-intercept", def: "the y-coordinate where the graph crosses the y-axis; the point (0, b). Found by setting x = 0. In y = mx + b it is the constant b." },
  { term: "Intercept as an ordered pair", def: "intercepts are reported as points, e.g. (4, 0) and (0, -3), not as bare numbers, so the axis is never ambiguous." },
];

export const C10U07L6_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "The line through (0, -2) and (4, 6). From the graph description: it crosses the y-axis at (0, -2), so the y-intercept is -2. Its slope is (6 - (-2)) / (4 - 0) = 2, so its equation is y = 2x - 2. For the x-intercept, set y = 0: 0 = 2x - 2 -> x = 1 - the point (1, 0). The method is always the same two moves: y-intercept - set x = 0 (or read the constant b); x-intercept - set y = 0 and solve.",
  selfExplanation: {
    prompt: "To find the x-intercept you set y = 0 because...",
    choices: [
      "Points on the x-axis all have y-coordinate 0, so the crossing point must satisfy y = 0",
      "Zero is the easiest number to calculate with",
      "Because setting x = 0 gives the x-intercept",
    ],
    answer: "Points on the x-axis all have y-coordinate 0, so the crossing point must satisfy y = 0",
  },
  paired:
    "Find both intercepts of y = 3x - 6. -> y-intercept (0, -6); x-intercept: 0 = 3x - 6 -> x = 2 -> (2, 0)",
  faded:
    "\"For y = -x + 5: y-intercept is (0, ___); x-intercept is (__, 0).\" -> 5; 5",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-1, 5],
      yRange: [-3, 7],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, -2],
          p2: [4, 6],
          tone: "a",
          label: "y = 2x − 2",
        },
      ],
      points: [
        {
          at: [0, -2],
          label: "(0, −2)",
        },
        {
          at: [4, 6],
          label: "(4, 6)",
        },
        {
          at: [1, 0],
          label: "(1, 0)",
          tone: "result",
        },
      ],
      caption: "The line through (0, −2) and (4, 6): it crosses the y-axis at (0, −2), so b = −2, and its slope is (6 − (−2)) / (4 − 0) = 2, giving y = 2x − 2. Setting y = 0 gives x = 1 — the x-intercept (1, 0), marked in green: the one solved point of the figure.",
    },
    paired: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-7, 4],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, -6],
          p2: [2, 0],
          tone: "a",
          label: "y = 3x − 6",
        },
      ],
      points: [
        {
          at: [0, -6],
          label: "(0, −6)",
        },
        {
          at: [2, 0],
          label: "(2, 0)",
          tone: "result",
        },
      ],
      caption: "y = 3x − 6 with both intercept points marked: the y-intercept (0, −6), read off by setting x = 0, and the x-intercept (2, 0), in green, found by setting y = 0 and solving 3x = 6. Two moves, one for each axis.",
    },
  },
};

export const C10U07L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line passes through (0, 4) and (6, 0). State its x- and y-intercepts as ordered pairs.",
    answer: "y-intercept (0, 4); x-intercept (6, 0).",
    accept: ["(0, 4) and (6, 0)", "y-intercept (0, 4), x-intercept (6, 0)"],
    hints: [
      "An intercept is where the line crosses an axis - which given point sits on each axis?",
      "(0, 4) has x = 0 -> it is on the y-axis. (6, 0) has y = 0 -> on the x-axis.",
      "y-intercept (0, 4); x-intercept (6, 0).",
    ],
    wrongFeedback: "The intercepts are the two given points themselves: where x = 0 is the y-intercept (0, 4); where y = 0 is the x-intercept (6, 0). Report them as points, with the axis named.",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 4],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 4],
          p2: [6, 0],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 4],
        },
        {
          at: [6, 0],
        },
      ],
      caption: "The line from the question, drawn between its two given points and no further — each endpoint sits on a different axis. An intercept is a crossing with an axis: name each endpoint as an ordered pair and say which axis it belongs to.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find both intercepts of y = 3x - 9, as ordered pairs.",
    answer: "y-intercept (0, -9); x-intercept (3, 0).",
    accept: ["(0, -9) and (3, 0)", "y-intercept (0, -9), x-intercept (3, 0)"],
    hints: [
      "y-intercept: set x = 0. x-intercept: set y = 0 and solve.",
      "x = 0 -> y = -9. y = 0 -> 3x = 9 -> x = 3.",
      "(0, -9) and (3, 0).",
    ],
    wrongFeedback: "Set x = 0 for the y-intercept: (0, -9). Set y = 0 for the x-intercept: 0 = 3x - 9 gives x = 3, the point (3, 0). Two settings, two points.",
    visual: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-10, 3],
      xStep: 1,
      yStep: 3,
      lines: [
        {
          p1: [0, -9],
          p2: [3, 0],
          tone: "a",
          label: "y = 3x − 9",
        },
      ],
      points: [
        {
          at: [0, -9],
        },
      ],
      caption: "The line y = 3x − 9, with one point marked: where it crosses the y-axis. The other crossing is NOT marked — on the x-axis y is always 0, so set y = 0, solve, and state both intercepts as ordered pairs.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The x-intercept of y = -2x + 8, as an ordered pair, is:",
    choices: ["(8, 0)", "(-4, 0)", "(4, 0)", "(0, 8)"],
    answer: "(4, 0)",
    hints: [
      "Set y = 0 and solve for x; watch out - one option is the y-intercept point in disguise.",
      "0 = -2x + 8 -> 2x = 8 -> x = 4.",
      "The x-intercept is the point (4, 0).",
    ],
    wrongFeedback: "Intercepts are reported as POINTS in this unit: set y = 0, solve 0 = -2x + 8 to get x = 4, and report the point (4, 0). The bare number 4 names no axis; (0, 8) is the y-intercept point.",
  },
  {
    n: 4, type: "short",
    question: "A line has x-intercept 5 and y-intercept -3. Give the two intercept points, and find the slope of the line.",
    answer: "Points (5, 0) and (0, -3). Slope = (-3 - 0) / (0 - 5) = (-3) / (-5) = 3/5.",
    accept: ["(5, 0), (0, -3); slope 3/5"],
    hints: [
      "Turn each intercept into a point: x-intercept -> (5, 0); y-intercept -> (0, -3).",
      "Slope = change in y / change in x between those points: (-3 - 0) over (0 - 5).",
      "(-3)/(-5) = 3/5.",
    ],
    wrongFeedback: "The intercepts ARE the points: (5, 0) on the x-axis and (0, -3) on the y-axis. The slope between them is (-3 - 0)/(0 - 5) = 3/5 - reporting only the slope skips the points the stem asks for first.",
  },
  {
    n: 5, type: "short",
    question: "A line passes through the origin and (2, 6). How many distinct intercept points does it have, and what is the point?",
    answer: "One - the point (0, 0), which is both the x-intercept and the y-intercept.",
    accept: ["One: (0, 0)", "1 - (0, 0)"],
    hints: [
      "The line crosses both axes where? It passes through the origin.",
      "At (0, 0) the line is on the x-axis AND on the y-axis at the same time.",
      "One distinct intercept point: (0, 0).",
    ],
    wrongFeedback: "A line through the origin crosses both axes at the same place: (0, 0) is simultaneously the x-intercept and the y-intercept - one distinct point doing both jobs.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 0],
          p2: [2, 6],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 0],
        },
        {
          at: [2, 6],
        },
      ],
      caption: "The line through the origin and (2, 6), with both given points marked. Follow the line to where it meets the x-axis, then to where it meets the y-axis — before you count the intercept points, check whether those two meetings are two places or one and the same place.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which described line has slope -2 and y-intercept 3?",
    choices: ["Through (0, 3) and (1, 5)", "Through (0, 3) and (1, 1)", "Through (0, -3) and (1, -5)", "Through (0, 3) and (2, 6)"],
    answer: "Through (0, 3) and (1, 1)",
    hints: [
      "The y-intercept fixes the point (0, 3) - that eliminates one option. Then check the slope to the next point.",
      "The third option starts at (0, -3) - out. First: slope (5 - 3)/1 = 2. Fourth: slope (6 - 3)/2 = 3/2. Second: slope (1 - 3)/1 = -2.",
      "Through (0, 3) and (1, 1).",
    ],
    wrongFeedback: "Build from the givens: slope -2 through the y-intercept point (0, 3) steps to (1, 1). Eliminate on both facts - a line through (0, 3) with the wrong second point has the wrong slope.",
  },
  {
    n: 7, type: "short",
    question: "A delivery trip graph (distance remaining in km against time in hours) runs from (0, 300) to (5, 0). State both intercepts and what each means.",
    answer: "y-intercept (0, 300): at the start, 300 km remain. x-intercept (5, 0): after 5 h, 0 km remain - the trip is complete.",
    accept: ["(0, 300): 300 km remain at the start; (5, 0): trip complete after 5 h", "y-intercept 300 km at start; x-intercept 5 h, trip done"],
    hints: [
      "Read the endpoints: one has input 0, the other has output 0.",
      "(0, 300) is the starting state; (5, 0) is the finishing state.",
      "300 km to go at time 0; finished at 5 h.",
    ],
    wrongFeedback: "Read the endpoints as intercepts: (0, 300) means 300 km remain at the start (time 0); (5, 0) means 0 km remain after 5 h - the trip is complete. Each intercept needs its meaning, not just its coordinates.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 300],
      xStep: 1,
      yStep: 50,
      axisLabels: {
        x: "time (h)",
        y: "distance remaining (km)",
      },
      lines: [
        {
          p1: [0, 300],
          p2: [5, 0],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 300],
        },
        {
          at: [5, 0],
        },
      ],
      caption: "The delivery trip's graph, drawn from its start point to its end point and no further. Each endpoint is an intercept — one sits on the distance axis, the other on the time axis. State each as an ordered pair, then say what was true of the trip at that moment.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For y = 2x + 6, Mia says, \"The x-intercept is 6, because 6 is the constant.\" Find and correct her error.",
    answer: "x-intercept (-3, 0)",
    accept: ["6 is the y-intercept; the x-intercept is (-3, 0)", "6 is the y-intercept (the point (0, 6)). The x-intercept is found by setting y = 0: 0 = 2x + 6 -> x = -3, the point (-3, 0)."],
    hints: [
      "The constant b is the value of y when x = 0 - that is which intercept?",
      "b belongs to the y-intercept. For the x-intercept, set y = 0 and solve 2x + 6 = 0.",
      "x-intercept (-3, 0); Mia named the y-intercept.",
    ],
    wrongFeedback: "The constant is the Y-intercept: 6 is where the line crosses the y-axis, the point (0, 6). For the x-intercept set y = 0: 0 = 2x + 6 gives x = -3, the point (-3, 0).",
    visual: {
      kind: "graph",
      xRange: [-4, 2],
      yRange: [-2, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 6],
          p2: [-3, 0],
          tone: "a",
          label: "y = 2x + 6",
        },
      ],
      caption: "Mia's line, y = 2x + 6. The constant 6 is the height at which the line crosses the y-axis — that crossing belongs to one intercept, not the other. The x-intercept is where the line crosses the other axis and it is deliberately unmarked: set y = 0, solve, and state it as a point.",
    },
  },
  {
    n: 9, type: "short",
    question: "A line passes through (-2, 0) and (0, 4). State both intercepts as ordered pairs and find the slope.",
    answer: "x-intercept (-2, 0); y-intercept (0, 4); slope = (4 - 0) / (0 - (-2)) = 4 / 2 = 2.",
    accept: ["(-2, 0), (0, 4); slope 2", "x-intercept (-2, 0); y-intercept (0, 4); slope 2"],
    hints: [
      "The point with y = 0 is the x-intercept; the point with x = 0 is the y-intercept.",
      "(-2, 0) and (0, 4).",
      "Slope = change in y / change in x = 4 / 2 = 2.",
    ],
    wrongFeedback: "The given points are the intercepts: (-2, 0) crosses the x-axis, (0, 4) crosses the y-axis. Slope = (4 - 0)/(0 - (-2)) = 2 - mind the double negative in the run.",
    visual: {
      kind: "graph",
      xRange: [-3, 2],
      yRange: [-1, 5],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [-2, 0],
          p2: [0, 4],
          tone: "a",
        },
      ],
      points: [
        {
          at: [-2, 0],
        },
        {
          at: [0, 4],
        },
      ],
      caption: "The line through the two given points, both marked. One of them has y = 0 and the other has x = 0 — that is what makes each of them an intercept. Name both as ordered pairs, then take the slope from the change between them.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A tank's volume graph (litres against minutes) is the line through (0, 48) and (12, 0). (a) State both intercepts. (b) Explain what each means. (c) Find the slope and explain what it means.",
    answer: "(0, 48) and (12, 0); slope -4 L/min",
    accept: ["(0, 48) and (12, 0); starts with 48 L, empty after 12 min; slope -4 L/min", "(a) (0, 48), (12, 0) (c) -4 L/min", "(a) y-intercept (0, 48); x-intercept (12, 0). (b) The tank starts with 48 L; it is empty after 12 min. (c) Slope = (0 - 48) / (12 - 0) = -4 L/min - the tank drains at 4 litres per minute."],
    hints: [
      "Part (a) is reading the given points; part (c) is change in y / change in x between them.",
      "Slope: (0 - 48) over (12 - 0) = -48 / 12 = -4; the units are litres per minute.",
      "Intercepts (0, 48) and (12, 0); start volume 48 L, empty at 12 min; drain rate 4 L/min.",
    ],
    wrongFeedback: "Intercepts come straight off the two given points: (0, 48) - the tank starts with 48 L; (12, 0) - it is empty after 12 min. Slope = (0 - 48)/(12 - 0) = -4 L/min: it drains 4 litres per minute. All three answers, with their meanings.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 48],
      xStep: 2,
      yStep: 8,
      axisLabels: {
        x: "time (min)",
        y: "volume (L)",
      },
      lines: [
        {
          p1: [0, 48],
          p2: [12, 0],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 48],
        },
        {
          at: [12, 0],
        },
      ],
      caption: "The tank's volume graph, drawn from its start point to its empty point and no further. Part (a) reads the two endpoints — each sits on an axis. Part (c) is the fall between them: change in volume over change in time, with the units litres per minute carried into the meaning.",
    },
  },
];

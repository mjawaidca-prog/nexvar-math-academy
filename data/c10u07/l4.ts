// Lesson C10U07 L4 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L4_GOAL =
  "I can decide whether two lines are parallel, perpendicular, or neither by comparing their slopes, and find slopes and points for lines parallel or perpendicular to a given line.";

export const C10U07L4_VOCAB = [
  { term: "Parallel lines", def: "lines in a plane that never meet; for non-vertical lines, they have EQUAL slopes." },
  { term: "Perpendicular lines", def: "lines that meet at a right angle; their slopes are negative reciprocals (product -1)." },
  { term: "Negative reciprocal", def: "flip the fraction and change the sign: the negative reciprocal of 2/3 is -3/2; of -4 is 1/4. (Vertical and horizontal lines are the special perpendicular pair: undefined slope with slope 0.)" },
];

export const C10U07L4_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "Line A passes through (0, 2) and (2, 6): slope = (6 - 2) / (2 - 0) = 2. Line B passes through (0, -1) and (1, 1): slope = (1 - (-1)) / (1 - 0) = 2. The slopes are equal, so the lines climb identically and never meet - they are parallel. (Same slope but different starting points: if two lines had the same slope AND a shared point, they would be the same line, not two parallels.)",
  selfExplanation: {
    prompt: "Parallel lines must have equal slopes because...",
    choices: [
      "Equal slopes mean equal steepness and direction, so the gap between the lines never changes",
      "Parallel is just what we call any two straight lines",
      "Because any two lines with different slopes are perpendicular",
    ],
    answer: "Equal slopes mean equal steepness and direction, so the gap between the lines never changes",
  },
  paired:
    "Line C has slope -3/2. A line through (0, 5) with slope -3/2 - parallel to C or not? -> Parallel - the slopes are equal (-3/2).",
  faded:
    "\"A line parallel to a line with slope 5 has slope ___.\" -> 5",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 2],
          p2: [2, 6],
          tone: "a",
          label: "Line A",
        },
        {
          p1: [0, -1],
          p2: [1, 1],
          tone: "b",
          label: "Line B",
        },
      ],
      points: [
        {
          at: [0, 2],
          label: "(0, 2)",
        },
        {
          at: [2, 6],
          label: "(2, 6)",
        },
        {
          at: [0, -1],
          label: "(0, −1)",
        },
        {
          at: [1, 1],
          label: "(1, 1)",
        },
      ],
      caption: "Line A (tone a) through (0, 2) and (2, 6), and Line B (tone b) through (0, −1) and (1, 1). Each slope is 2 — (6 − 2) / (2 − 0) and (1 − (−1)) / (1 − 0) — so the lines climb identically from different starting heights and never meet: parallel.",
    },
    paired: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-2, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 5],
          p2: [2, 2],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 5],
          label: "(0, 5)",
        },
      ],
      caption: "The line through (0, 5) with slope −3/2, drawn falling 3 for every 2 across. Line C itself cannot be drawn — the text gives its slope but no point on it — so the verdict comes from the slopes alone: equal slopes, −3/2 and −3/2, mean parallel.",
    },
  },
};

export const C10U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line has slope 5/3. What is the slope of any line parallel to it?",
    answer: "5/3",
    hints: [
      "Parallel lines share which property of slope?",
      "Equal slopes.",
      "The parallel slope is 5/3.",
    ],
    wrongFeedback: "Parallel lines keep the same slope - steepness and direction identical: 5/3. Nothing is reciprocated or negated for parallel lines.",
  },
  {
    n: 2, type: "short",
    question: "A line has slope -4. What is the slope of a line perpendicular to it?",
    answer: "1/4",
    hints: [
      "Perpendicular slopes are negative reciprocals - flip and change sign.",
      "-4 = -4/1; flip -> -1/4; change sign -> 1/4.",
      "Perpendicular slope = 1/4.",
    ],
    wrongFeedback: "Perpendicular means negative reciprocal: flip -4 to -1/4, then flip the sign: +1/4. Both moves are required - the flip and the sign change.",
  },
  {
    n: 3, type: "mc",
    question: "Which line is perpendicular to y = 2x + 1?",
    choices: ["y = 2x - 3", "y = -1/2 x + 4", "y = -2x + 1", "y = 1/2 x"],
    answer: "y = -1/2 x + 4",
    hints: [
      "The given slope is 2; a perpendicular slope must be its negative reciprocal.",
      "Negative reciprocal of 2 is -1/2. The first option has the same slope (parallel), the third only changes the sign, the fourth only flips.",
      "y = -1/2 x + 4.",
    ],
    wrongFeedback: "The perpendicular slope to 2 is -1/2 (reciprocal 1/2, sign flipped). Only y = -1/2 x + 4 carries it; y = 1/2 x forgot the sign, y = -2x + 1 forgot the reciprocal.",
  },
  {
    n: 4, type: "short",
    question: "Line A passes through (0, 0) and (3, 6). Line B passes through (0, 4) and (2, 8). Are they parallel?",
    answer: "Yes - slope of A = (6 - 0) / (3 - 0) = 2; slope of B = (8 - 4) / (2 - 0) = 2; equal slopes -> parallel.",
    accept: ["Yes - both slopes are 2", "Yes, parallel"],
    hints: [
      "You need both slopes before you can judge.",
      "A: 6 / 3 = 2. B: 4 / 2 = 2.",
      "Equal slopes, different lines -> parallel.",
    ],
    wrongFeedback: "Compute BOTH slopes before judging: A: (6 - 0)/(3 - 0) = 2; B: (8 - 4)/(2 - 0) = 2. Equal slopes with different starting points - parallel.",
    visual: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-1, 9],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [0, 0],
          p2: [3, 6],
          tone: "a",
        },
        {
          p1: [0, 4],
          p2: [2, 8],
          tone: "b",
        },
      ],
      points: [
        {
          at: [0, 0],
          label: "(0, 0)",
        },
        {
          at: [3, 6],
          label: "(3, 6)",
        },
        {
          at: [0, 4],
          label: "(0, 4)",
        },
        {
          at: [2, 8],
          label: "(2, 8)",
        },
      ],
      caption: "Line A (tone a) through (0, 0) and (3, 6); Line B (tone b) through (0, 4) and (2, 8). Neither slope is given — compute both from the labelled points first, then judge: the verdict lives in the comparison, not in how the lines look.",
    },
  },
  {
    n: 5, type: "short",
    question: "Line C passes through (1, 1) and (4, 7). Line D passes through (0, 3) and (6, 0). Are they perpendicular?",
    answer: "Yes - slope of C = (7 - 1) / (4 - 1) = 2; slope of D = (0 - 3) / (6 - 0) = -1/2; product 2 x (-1/2) = -1 -> perpendicular.",
    accept: ["Yes - slopes 2 and -1/2 have product -1", "Yes, perpendicular"],
    hints: [
      "Compute both slopes, then use the product test.",
      "C: 6 / 3 = 2. D: -3 / 6 = -1/2.",
      "2 x (-1/2) = -1 -> perpendicular.",
    ],
    wrongFeedback: "Product test: C's slope is (7 - 1)/(4 - 1) = 2 and D's is (0 - 3)/(6 - 0) = -1/2. 2 x (-1/2) = -1, so they are perpendicular - 'opposite-looking' is not enough without the product.",
    visual: {
      kind: "graph",
      xRange: [-1, 7],
      yRange: [-1, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [1, 1],
          p2: [4, 7],
          tone: "a",
        },
        {
          p1: [0, 3],
          p2: [6, 0],
          tone: "b",
        },
      ],
      points: [
        {
          at: [1, 1],
          label: "(1, 1)",
        },
        {
          at: [4, 7],
          label: "(4, 7)",
        },
        {
          at: [0, 3],
          label: "(0, 3)",
        },
        {
          at: [6, 0],
          label: "(6, 0)",
        },
      ],
      caption: "Line C (tone a) through (1, 1) and (4, 7); Line D (tone b) through (0, 3) and (6, 0). The lines cross, but crossing is not the test — compute both slopes from the labelled points and run the product test on them. (The crossing point is deliberately unmarked: it settles nothing here.)",
    },
  },
  {
    n: 6, type: "short",
    question: "A roof brace must run perpendicular to a beam whose slope is 0 (the beam is horizontal). What is the slope of the brace?",
    answer: "Undefined - the brace is vertical. A horizontal line (slope 0) and a vertical line (slope undefined) are the special perpendicular pair.",
    accept: ["Undefined", "Undefined - the brace is vertical"],
    hints: [
      "Perpendicular to horizontal means... picture a right angle with a flat line.",
      "The other line must stand straight up.",
      "Vertical line -> slope undefined.",
    ],
    wrongFeedback: "The special pair: a horizontal line (slope 0) is perpendicular to a VERTICAL line, whose slope is undefined. There is no number to compute - name the direction.",
  },
  {
    n: 7, type: "short",
    question: "Line P passes through (0, -1) and (4, 7). Line Q passes through (2, 3) and is parallel to P. Find Q's slope, and give another point on Q.",
    answer: "Slope of P = (7 - (-1)) / (4 - 0) = 2, so Q's slope is 2; another point on Q is (3, 5)",
    accept: ["Slope 2; (3, 5)", "2; (3, 5)"],
    hints: [
      "Q's slope equals P's slope - compute P's first.",
      "P: rise 8, run 4 -> slope 2.",
      "From (2, 3), step run 1 / rise 2 -> (3, 5).",
    ],
    wrongFeedback: "Parallel means Q inherits P's slope: P: (7 - (-1))/(4 - 0) = 2, so Q's slope is 2. Step from (2, 3) by run 1, rise 2 to get another point: (3, 5).",
    visual: {
      kind: "graph",
      xRange: [-1, 5],
      yRange: [-2, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, -1],
          p2: [4, 7],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, -1],
          label: "(0, −1)",
        },
        {
          at: [4, 7],
          label: "(4, 7)",
        },
        {
          at: [2, 3],
          label: "(2, 3)",
        },
      ],
      caption: "Line P drawn through (0, −1) and (4, 7), and Q's one given point, (2, 3), marked on its own. Q's line is NOT drawn — it is yours to step out: take Q's slope from P's, then step across and up from (2, 3) to name another point on Q.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee says lines with slopes 3 and -3 are perpendicular \"because the signs are opposite.\" Find and correct his error.",
    answer: "Not perpendicular - the perpendicular slope to 3 is -1/3",
    accept: ["Not perpendicular - the product is -9, not -1; the perpendicular slope is -1/3", "Lee is wrong; perpendicular to 3 is -1/3", "Perpendicular slope to 3 is -1/3", "Not perpendicular - 3 x -3 = -9, not -1", "Opposite signs are not enough - perpendicular slopes must be negative RECIPROCALS. The product 3 x (-3) = -9, not -1, so these lines are not perpendicular. A line perpendicular to slope 3 has slope -1/3."],
    hints: [
      "Run the product test on Lee's pair.",
      "3 x (-3) = -9, not -1.",
      "The perpendicular slope is -1/3 (flip 3 to 1/3, then change the sign).",
    ],
    wrongFeedback: "Opposite signs are not enough. Perpendicular slopes are negative RECIPROCALS - their product must be -1. 3 x (-3) = -9, so these lines are not perpendicular; the slope perpendicular to 3 is -1/3.",
  },
  {
    n: 9, type: "short",
    question: "Classify the pair: lines with slopes -2/3 and 3/2. Parallel, perpendicular, or neither?",
    answer: "Perpendicular - they are negative reciprocals: (-2/3) x (3/2) = -1.",
    accept: ["Perpendicular", "Perpendicular - product is -1"],
    hints: [
      "Try the product test.",
      "(-2/3) x (3/2) = -6/6 = -1.",
      "Product -1 -> perpendicular.",
    ],
    wrongFeedback: "Multiply first: (-2/3) x (3/2) = -1 exactly - negative reciprocals, so perpendicular. Do not judge by looks: these are not equal (not parallel) and not unrelated.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Line A passes through (1, 2) and (5, 10). Line B passes through (2, 6) and (6, 4). Are A and B parallel, perpendicular, or neither? Show both slopes.",
    answer: "Perpendicular - slopes 2 and -1/2",
    accept: ["Perpendicular. Slope of A = (10 - 2) / (5 - 1) = 2. Slope of B = (4 - 6) / (6 - 2) = -1/2. Product 2 x (-1/2) = -1 -> perpendicular."],
    hints: [
      "Neither guess nor eyeball - compute both slopes.",
      "A: 8 / 4 = 2. B: -2 / 4 = -1/2.",
      "The slopes are negative reciprocals (product -1) -> perpendicular.",
    ],
    wrongFeedback: "Show both slopes: A: (10 - 2)/(5 - 1) = 2. B: (4 - 6)/(6 - 2) = -1/2. Their product is -1, so the lines are perpendicular - the verdict needs the two slopes behind it.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 11],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [1, 2],
          p2: [5, 10],
          tone: "a",
        },
        {
          p1: [2, 6],
          p2: [6, 4],
          tone: "b",
        },
      ],
      points: [
        {
          at: [1, 2],
          label: "(1, 2)",
        },
        {
          at: [5, 10],
          label: "(5, 10)",
        },
        {
          at: [2, 6],
          label: "(2, 6)",
        },
        {
          at: [6, 4],
          label: "(6, 4)",
        },
      ],
      caption: "Line A (tone a) through (1, 2) and (5, 10); Line B (tone b) through (2, 6) and (6, 4). Show both slopes before you classify — neither guess nor eyeball: A climbs steeply, B falls gently, and the classification is decided by what the two slopes do together, not by either one alone.",
    },
  },
];

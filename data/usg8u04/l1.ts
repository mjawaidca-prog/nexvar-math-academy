// Lesson USG8U04 L1 - CCSS 8.G.B.8 (applying the Pythagorean Theorem to find
// the distance between two points in a coordinate system)
import type { PracticeItem } from "../u04";
import type { USG8U04LessonData } from "./index";

export const USG8U04L1_GOAL =
  "I can find the distance between two points on a coordinate grid by building a right triangle and applying the Pythagorean Theorem.";

export const USG8U04L1_VOCAB = [
  { term: "Distance between two points", def: "the length of the straight segment joining them - always measured along the segment itself, never along the grid lines." },
  { term: "Horizontal change (run)", def: "the absolute difference of the x-coordinates: |x2 - x1|. It is one leg of the right triangle." },
  { term: "Vertical change (rise)", def: "the absolute difference of the y-coordinates: |y2 - y1|. It is the other leg of the right triangle." },
  { term: "Hypotenuse", def: "the side opposite the right angle - here, the segment between the two points, whose length the Pythagorean Theorem gives: d = sqrt(run^2 + rise^2)." },
];

const TRIANGLE = {
  kind: "graph" as const,
  xRange: [0, 5] as [number, number],
  yRange: [0, 7] as [number, number],
  xStep: 1,
  yStep: 1,
  axisLabels: { x: "x", y: "y" },
  polygons: [
    { points: [[1, 2], [4, 2], [4, 6]] as [number, number][], dashed: true },
  ],
  lines: [{ p1: [1, 2] as [number, number], p2: [4, 6] as [number, number], label: "distance" }],
  points: [
    { at: [1, 2] as [number, number], label: "A (1, 2)" },
    { at: [4, 6] as [number, number], label: "B (4, 6)", tone: "result" as const },
  ],
  caption: "From A (1, 2) to B (4, 6): run 3, rise 4, so the distance is sqrt(3^2 + 4^2) = 5.",
};

export const USG8U04L1_TEACHING: USG8U04LessonData["teaching"] = {
  workedExample:
    "Find the distance between A (1, 2) and B (4, 6). Build a right triangle: from A go horizontally to (4, 2), then vertically up to B. The legs are the coordinate differences: run = 4 - 1 = 3, rise = 6 - 2 = 4. The segment AB is the hypotenuse, so by the Pythagorean Theorem: d^2 = 3^2 + 4^2 = 9 + 16 = 25, so d = 5. The method works for any two points: d = sqrt( (x2 - x1)^2 + (y2 - y1)^2 ). Special case: if the points share an x or a y coordinate, the segment is straight along a grid line and the distance is just the difference of the other coordinate - no theorem needed.",
  selfExplanation: {
    prompt: "For points (2, 3) and (5, 7), the legs of the right triangle are:",
    choices: ["2 and 3", "3 and 4", "5 and 7"],
    answer: "3 and 4",
  },
  paired:
    "Find the distance between (0, 0) and (6, 8). -> Run 6, rise 8: d = sqrt(36 + 64) = sqrt(100) = 10.",
  faded:
    "\"Points (1, 1) and (4, 5): run = ___, rise = ___, d = sqrt(___ + ___) = ___.\" -> 3; 4; 9; 16; 5",
  visuals: {
    workedExample: TRIANGLE,
  },
};

export const USG8U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the distance between (0, 0) and (3, 4).",
    answer: "5", accept: ["5 units", "d = 5"],
    hints: [
      "Run = 3 - 0, rise = 4 - 0.",
      "d^2 = 3^2 + 4^2 = 9 + 16.",
      "d = sqrt(25).",
    ],
    wrongFeedback: "d = sqrt(3^2 + 4^2) = sqrt(25) = 5.",
  },
  {
    n: 2, type: "short",
    question: "Find the distance between (1, 1) and (7, 9).",
    answer: "10", accept: ["10 units", "d = 10"],
    hints: [
      "Run = 7 - 1 = 6. Rise = 9 - 1 = 8.",
      "d^2 = 36 + 64.",
      "d = sqrt(100).",
    ],
    wrongFeedback: "Run 6, rise 8: d = sqrt(36 + 64) = sqrt(100) = 10.",
  },
  {
    n: 3, type: "mc",
    question: "The distance between (2, 5) and (2, 13) is:",
    choices: ["8", "11", "18", "sqrt(8)"], answer: "8",
    hints: [
      "The x-coordinates are the same - the segment is vertical.",
      "No triangle is needed: subtract the y-coordinates.",
      "13 - 5 = ?",
    ],
    wrongFeedback: "Same x, so the distance is the vertical difference: 13 - 5 = 8.",
  },
  {
    n: 4, type: "short",
    question: "Find the distance between (-1, 2) and (5, 2).",
    answer: "6", accept: ["6 units", "d = 6"],
    hints: [
      "The y-coordinates are the same - the segment is horizontal.",
      "Subtract the x-coordinates, watching the negative.",
      "5 - (-1) = ?",
    ],
    wrongFeedback: "Same y, so the distance is 5 - (-1) = 6.",
  },
  {
    n: 5, type: "short",
    question: "Find the distance between (3, -1) and (3, -6).",
    answer: "5", accept: ["5 units", "d = 5"],
    hints: [
      "Same x-coordinate: vertical segment.",
      "Distance = difference of the y values: -1 - (-6).",
      "Careful with the double negative.",
    ],
    wrongFeedback: "Same x, so distance = -1 - (-6) = 5.",
  },
  {
    n: 6, type: "mc",
    question: "The distance between (0, 0) and (5, 12) is:",
    choices: ["7", "13", "17", "sqrt(119)"], answer: "13",
    hints: [
      "Run 5, rise 12: d^2 = 25 + 144.",
      "d = sqrt(169).",
      "13^2 = 169.",
    ],
    wrongFeedback: "d = sqrt(5^2 + 12^2) = sqrt(25 + 144) = sqrt(169) = 13.",
  },
  {
    n: 7, type: "short",
    question: "Find the distance between (2, 3) and (8, 3).",
    answer: "6", accept: ["6 units", "d = 6"],
    hints: [
      "Same y-coordinate: horizontal segment.",
      "Subtract the x-coordinates.",
      "8 - 2 = ?",
    ],
    wrongFeedback: "Same y, so the distance is 8 - 2 = 6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Karl finds the distance between (0, 0) and (6, 8) by ADDING the legs: '6 + 8 = 14.' Find Karl's mistake: what is the correct distance?",
    answer: "10", accept: ["d = 10", "10 units - the legs must be squared and added, then square-rooted"],
    hints: [
      "The distance is the hypotenuse, not the path along the legs.",
      "Use the Pythagorean Theorem: d^2 = 6^2 + 8^2.",
      "d = sqrt(36 + 64) = sqrt(100).",
    ],
    wrongFeedback:
      "Adding the legs measures the walk along the grid lines, not the straight-line distance. The distance is the hypotenuse: d = sqrt(6^2 + 8^2) = sqrt(100) = 10.",
  },
  {
    n: 9, type: "short",
    question: "On a map (units in km), Town A is at (2, 1) and Town B is at (8, 9). How far apart are the towns, in a straight line?",
    answer: "10 km", accept: ["10", "10 kilometers"],
    hints: [
      "Run = 8 - 2 = 6. Rise = 9 - 1 = 8.",
      "d^2 = 36 + 64.",
      "d = sqrt(100).",
    ],
    wrongFeedback: "Run 6, rise 8: d = sqrt(36 + 64) = sqrt(100) = 10 km.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the points (4, 7) and (13, 19): (a) Give the horizontal change (run) and the vertical change (rise). (b) Find the distance between the points.",
    answer: "(a) run 9, rise 12 (b) 15", accept: ["9, 12; 15", "(a) 9 and 12. (b) 15."],
    hints: [
      "Run = 13 - 4. Rise = 19 - 7.",
      "Run 9, rise 12: d^2 = 81 + 144.",
      "d = sqrt(225). Note 9-12-15 is the 3-4-5 triangle scaled by 3.",
    ],
    wrongFeedback:
      "(a) Run = 13 - 4 = 9; rise = 19 - 7 = 12. (b) d = sqrt(81 + 144) = sqrt(225) = 15.",
  },
];

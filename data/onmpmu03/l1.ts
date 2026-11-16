// Lesson ONMPMU03 L1 - ON MPM2D B2.1: develop the formula for the midpoint
// of a line segment, and use this formula to solve problems.
import type { PracticeItem } from "../u04";
import type { ONMPMU03LessonData } from "./index";

export const ONMPMU03L1_GOAL =
  "I can find the midpoint of a line segment by averaging the coordinates of its endpoints, and use midpoints to solve problems.";

export const ONMPMU03L1_VOCAB = [
  { term: "Midpoint", def: "the point exactly halfway along a line segment, the same distance from both endpoints." },
  { term: "Line segment", def: "the straight path between two endpoints, including both endpoints." },
  { term: "Average", def: "the sum of values divided by how many values there are. The midpoint's coordinates are averages." },
];

export const ONMPMU03L1_TEACHING: ONMPMU03LessonData["teaching"] = {
  workedExample:
    "Find the midpoint of the segment joining A(2, 3) and B(8, 7). Halfway along means halfway in x and halfway in y, so average each pair of coordinates: x: (2 + 8) / 2 = 5; y: (3 + 7) / 2 = 5. The midpoint is (5, 5). The formula is M = ((x1 + x2) / 2, (y1 + y2) / 2). It works because the midpoint sits at the average position - halfway across and halfway up - so each of its coordinates is the mean of the endpoints' coordinates.",
  selfExplanation: {
    prompt: "Why does averaging the endpoint coordinates give the midpoint?",
    choices: [
      "Because the midpoint is halfway in each direction, and the value halfway between two numbers is their average",
      "Because coordinates must always be averaged before they can be used in any geometry calculation at all",
      "Because the two endpoints always have the same coordinates",
    ],
    answer: "Because the midpoint is halfway in each direction, and the value halfway between two numbers is their average",
  },
  paired:
    "Find the midpoint of the segment joining C(1, 4) and D(7, 10). -> (4, 7): x: (1 + 7) / 2 = 4; y: (4 + 10) / 2 = 7.",
  faded:
    "Find the midpoint of the segment joining E(-2, 5) and F(6, -1). The x-coordinate is (-2 + 6) / 2 = ___ and the y-coordinate is (5 + -1) / 2 = ___. -> 2; 2, so the midpoint is (2, 2)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      points: [
        { at: [2, 3], label: "A (2, 3)" },
        { at: [8, 7], label: "B (8, 7)" },
        { at: [5, 5], label: "M (5, 5)", tone: "result" },
      ],
      lines: [{ p1: [2, 3], p2: [8, 7] }],
      caption: "Segment AB with endpoints A(2, 3) and B(8, 7). The marked point M(5, 5) sits exactly halfway along the segment.",
    },
  },
};

export const ONMPMU03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the midpoint of the segment joining (0, 0) and (6, 4). Give your answer as (x, y).",
    answer: "(3, 2)", accept: ["3, 2", "(3,2)"],
    hints: [
      "Average the x-coordinates, then average the y-coordinates.",
      "x: (0 + 6) / 2. y: (0 + 4) / 2.",
      "The midpoint is (3, 2).",
    ],
    wrongFeedback:
      "Average each pair: x: (0 + 6) / 2 = 3; y: (0 + 4) / 2 = 2. The midpoint is (3, 2).",
  },
  {
    n: 2, type: "short",
    question: "Find the midpoint of the segment joining (3, 5) and (9, 11). Give your answer as (x, y).",
    answer: "(6, 8)", accept: ["6, 8", "(6,8)"],
    hints: [
      "Add each pair of coordinates and divide by 2.",
      "x: (3 + 9) / 2 = 6. y: (5 + 11) / 2.",
      "The midpoint is (6, 8).",
    ],
    wrongFeedback:
      "x: (3 + 9) / 2 = 6; y: (5 + 11) / 2 = 8. The midpoint is (6, 8).",
  },
  {
    n: 3, type: "mc",
    question: "What is the midpoint of the segment joining (-4, 2) and (4, 6)?",
    choices: ["(0, 4)", "(0, 8)", "(-4, 4)"],
    answer: "(0, 4)",
    hints: [
      "Watch the negative sign when you average the x-coordinates.",
      "x: (-4 + 4) / 2 = 0. y: (2 + 6) / 2 = 4.",
      "The midpoint is (0, 4).",
    ],
    wrongFeedback:
      "x: (-4 + 4) / 2 = 0 / 2 = 0; y: (2 + 6) / 2 = 4. The midpoint is (0, 4) - the negative and positive x-values cancel.",
  },
  {
    n: 4, type: "short",
    question: "A segment has endpoints (5, -3) and (1, 7). Find its midpoint. Give your answer as (x, y).",
    answer: "(3, 2)", accept: ["3, 2", "(3,2)"],
    hints: [
      "Average the x-values 5 and 1, then the y-values -3 and 7.",
      "x: (5 + 1) / 2 = 3. y: (-3 + 7) / 2 = 4 / 2.",
      "The midpoint is (3, 2).",
    ],
    wrongFeedback:
      "x: (5 + 1) / 2 = 3; y: (-3 + 7) / 2 = 2. The midpoint is (3, 2).",
  },
  {
    n: 5, type: "short",
    question: "Triangle PQR has vertices P(0, 2), Q(6, 2) and R(4, 8). Find the midpoint of side PQ. Give your answer as (x, y).",
    answer: "(3, 2)", accept: ["3, 2", "(3,2)"],
    hints: [
      "Use only the endpoints of side PQ: P(0, 2) and Q(6, 2).",
      "x: (0 + 6) / 2. y: (2 + 2) / 2.",
      "The midpoint of PQ is (3, 2).",
    ],
    wrongFeedback:
      "Side PQ joins (0, 2) and (6, 2): x: (0 + 6) / 2 = 3; y: (2 + 2) / 2 = 2. The midpoint is (3, 2). Vertex R is not part of this side.",
  },
  {
    n: 6, type: "short",
    question: "One endpoint of a segment is (2, 4) and the midpoint is (5, 6). Find the other endpoint. Give your answer as (x, y).",
    answer: "(8, 8)", accept: ["8, 8", "(8,8)"],
    hints: [
      "The midpoint is the average, so work backwards: double the midpoint, then subtract the known endpoint.",
      "x: 2 x 5 - 2 = 8. y: 2 x 6 - 4.",
      "The other endpoint is (8, 8).",
    ],
    wrongFeedback:
      "Double the midpoint and subtract the known endpoint: x: 2(5) - 2 = 8; y: 2(6) - 4 = 8. The other endpoint is (8, 8). Check: the average of (2, 4) and (8, 8) is (5, 6).",
  },
  {
    n: 7, type: "mc",
    question: "A map of a park in Hamilton uses grid coordinates. A path runs from (10, 20) to (30, 44). A bench sits at the midpoint of the path. Where is the bench?",
    choices: ["(20, 32)", "(40, 64)", "(20, 22)"],
    answer: "(20, 32)",
    hints: [
      "Average the two x-values and the two y-values separately.",
      "x: (10 + 30) / 2 = 20. y: (20 + 44) / 2.",
      "The bench is at (20, 32).",
    ],
    wrongFeedback:
      "Midpoint: x: (10 + 30) / 2 = 20; y: (20 + 44) / 2 = 32. The bench is at (20, 32). Adding without dividing gives a point past the far end, not the midpoint.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the midpoint of the segment joining (-6, -2) and (4, 8). Give your answer as (x, y).",
    answer: "(-1, 3)", accept: ["-1, 3", "(-1,3)"],
    hints: [
      "Average carefully with the negative numbers included.",
      "x: (-6 + 4) / 2 = -2 / 2. y: (-2 + 8) / 2 = 6 / 2.",
      "The midpoint is (-1, 3).",
    ],
    wrongFeedback:
      "x: (-6 + 4) / 2 = -1; y: (-2 + 8) / 2 = 3. The midpoint is (-1, 3).",
  },
  {
    n: 9, type: "short",
    question: "The diagonals of a quadrilateral have endpoints (1, 1) and (7, 5) for one diagonal. The diagonals of a parallelogram bisect each other, so they share a midpoint. Find that shared midpoint. Give your answer as (x, y).",
    answer: "(4, 3)", accept: ["4, 3", "(4,3)"],
    hints: [
      "Find the midpoint of the given diagonal - it is the same point for both diagonals.",
      "x: (1 + 7) / 2. y: (1 + 5) / 2.",
      "The shared midpoint is (4, 3).",
    ],
    wrongFeedback:
      "Midpoint of the diagonal: x: (1 + 7) / 2 = 4; y: (1 + 5) / 2 = 3. The shared midpoint is (4, 3).",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Priya claims the midpoint of the segment joining (3, 9) and (7, 3) is (10, 12). Is she correct?",
    choices: ["Yes, she is correct", "No - the midpoint is (5, 6)", "No - the midpoint is (2, 3)"],
    answer: "No - the midpoint is (5, 6)",
    hints: [
      "Priya's point has coordinates bigger than both endpoints - can a midpoint do that?",
      "Average, do not just add: x: (3 + 7) / 2; y: (9 + 3) / 2.",
      "x = 5 and y = 6, so Priya is not correct.",
    ],
    wrongFeedback:
      "Priya added the coordinates but forgot to divide by 2. The midpoint is ((3 + 7) / 2, (9 + 3) / 2) = (5, 6). A midpoint must lie between the endpoints, so (10, 12) is impossible.",
  },
];

// Lesson G5U10 L1 - transcribed from curriculum/content/G5U10-coordinate-geometry.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U10L1_GOAL =
  "I can name the parts of a coordinate grid - the vertical axis, the horizontal axis and the origin - and I can read and write an ordered pair (x, y) knowing that the first number tells the distance from the vertical axis and the second number tells the distance from the horizontal axis.";

export const G5U10L1_VOCAB = [
  { term: "Coordinate grid", def: "two number lines crossed at right angles, making a grid where every point has an exact address." },
  { term: "Axis", def: "one of the two number lines of the grid: the vertical axis runs up and down the left side; the horizontal axis runs left to right along the bottom. (Plural: axes.)" },
  { term: "Origin", def: "the point (0, 0) where the two axes cross; every location is measured from here." },
  { term: "Ordered pair", def: "the address of a point, written (first number, second number): first the distance from the vertical axis, then the distance from the horizontal axis. The order matters - swapping the numbers moves the point." },
];

export const G5U10L1_TEACHING = {
  workedExample:
    "Build the grid from two number lines you already know. Step 1: Lay a number line flat along the bottom, 0 to 10. This is the horizontal axis. Step 2: Stand a second number line upright at the left end, also 0 to 10. This is the vertical axis. Step 3: The two axes cross at their zeros. That crossing point is the origin, and its ordered pair is (0, 0) - zero distance from both axes. Step 4: Wherever a vertical grid line and a horizontal grid line cross, there is a point with an exact location. Naming that location is the job of the ordered pair, which is Chunk B. Say it plainly: a coordinate grid is two number lines sharing one zero. Everything is measured from the origin.",
  selfExplanation: {
    prompt: "The origin is the point where…",
    choices: [
      "The two axes cross, at (0, 0)",
      "The grid ends, at (10, 10)",
      "The centre of the grid",
    ],
    answer: "The two axes cross, at (0, 0)",
  },
  paired: "Which axis runs up and down the left side of the grid? -> The vertical axis.",
  faded:
    "\"The axis along the bottom of the grid is called the ___ axis.\" -> horizontal",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [0, 0], label: "(0, 0) — origin", ring: true }],
      caption:
        "Two number lines sharing one zero: the horizontal axis lies along the bottom, the vertical axis stands at the left. They cross at the ringed point — the origin, (0, 0), zero distance from both axes.",
    } satisfies VisualSpec,
  },
};

export const G5U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What are the coordinates (the ordered pair) of the origin?",
    answer: "(0, 0)", accept: ["(0,0)", "0, 0"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [0, 0], ring: true }],
      caption:
        "The ringed point is where the two axes cross — it sits ON both axes at once. Write its ordered pair: its distance from each axis, in the fixed order.",
    },
    hints: [
      "How far is the origin from the vertical axis? From the horizontal axis?",
      "It sits ON both axes, so both of its distances are the same special number.",
      "Zero from each axis - (0, 0).",
    ],
    wrongFeedback:
      "The origin sits ON both axes - its distance from each axis is zero. An ordered pair with a non-zero number in it names a point somewhere else.",
  },
  {
    n: 2, type: "mc",
    question: "In the ordered pair (6, 3), the first number, 6, tells you:",
    choices: ["The distance from the horizontal axis", "The distance from the vertical axis", "How far up the point is", "The distance measured from the top of the grid"], answer: "The distance from the vertical axis",
    hints: [
      "The first number always pairs with one particular axis - the one that stands upright.",
      "Vertical first: the pair is (distance from the vertical axis, distance from the horizontal axis).",
      "The 6 is the distance from the vertical axis.",
    ],
    wrongFeedback:
      "The pair's order is fixed: first number = distance from the VERTICAL axis, second = distance from the horizontal axis. The 6 measures how far right the point is, not how far up.",
  },
  {
    n: 3, type: "short",
    question: "A point is 4 units from the vertical axis and 7 units from the horizontal axis. Write its ordered pair.",
    answer: "(4, 7)", accept: ["(4,7)", "4, 7"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 7], label: "?" }],
      caption:
        "The ? point is marked: its column is the distance given from the vertical axis, its row is the distance given from the horizontal axis. Write the pair in the fixed order — vertical-axis distance first.",
    },
    hints: [
      "Which distance is written first in an ordered pair?",
      "Distance from the vertical axis goes first: 4. Distance from the horizontal axis goes second: 7.",
      "(4, 7).",
    ],
    wrongFeedback:
      "Build the pair in the fixed order: distance from the vertical axis first (4), then distance from the horizontal axis (7). Swapping them writes (7, 4) - a different point.",
  },
  {
    n: 4, type: "short",
    question: "Point A is at (2, 9). How far is point A from the horizontal axis?",
    answer: "9 units", accept: ["9"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [2, 9], label: "A (2, 9)", tone: "a" }],
      caption:
        "Point A is marked with its pair. One of its two numbers measures its height above the horizontal axis — match the number to its axis.",
    },
    hints: [
      "Which number in the pair measures the distance from the horizontal axis?",
      "The SECOND number is always the distance from the horizontal axis (how far up).",
      "The second number is 9 - 9 units.",
    ],
    wrongFeedback:
      "Distance from the horizontal axis is the SECOND number - how far up. The first number (2) measures distance from the vertical axis instead.",
  },
  {
    n: 5, type: "mc",
    question: "Which point sits further to the RIGHT on the grid?",
    choices: ["(5, 1)", "(1, 5)", "They sit the same distance to the right"], answer: "(5, 1)",
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [5, 1], label: "(5, 1)", tone: "a" }, { at: [1, 5], label: "(1, 5)", tone: "b" }],
      caption:
        "Two points are marked with their pairs: one far across and low, one near the left and higher. \"Further to the right\" compares distance from the VERTICAL axis — the first numbers.",
    },
    hints: [
      "\"Further right\" means further from which axis?",
      "Distance from the vertical axis is the FIRST number: compare 5 with 1.",
      "(5, 1) has the larger first number.",
    ],
    wrongFeedback:
      "\"Further right\" compares distance from the vertical axis - the FIRST numbers. 5 beats 1, so (5, 1) sits further right; the second numbers only say how high each point is.",
  },
  {
    n: 6, type: "short",
    question: "A point sits ON the vertical axis, 6 units up from the origin. Write its ordered pair.",
    answer: "(0, 6)", accept: ["(0,6)", "0, 6"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [0, 6], label: "?" }],
      caption:
        "The ? point sits ON the vertical axis itself, partway up it. A point on an axis has distance zero from that axis — build its pair from its two distances.",
    },
    hints: [
      "If the point is ON the vertical axis, what is its distance FROM the vertical axis?",
      "Zero - so the first number is 0. Its distance from the horizontal axis is its height: 6.",
      "(0, 6).",
    ],
    wrongFeedback:
      "A point ON the vertical axis is zero distance FROM it, so the first number is 0. Its height gives the second number: 6. (6, 0) would sit on the horizontal axis instead.",
  },
  {
    n: 7, type: "short",
    question: "On a classroom seating grid, Sam's desk is at (3, 5). How far is the desk from the vertical axis, and how far is it from the horizontal axis?",
    answer: "3 units from the vertical axis and 5 units from the horizontal axis", accept: ["3 from the vertical axis; 5 from the horizontal axis", "3 units; 5 units"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [3, 5], label: "Sam's desk (3, 5)", tone: "a" }],
      caption:
        "Sam's desk is marked with its pair. Match each number of the pair to its axis, in the fixed order: first number to the vertical axis, second number to the horizontal axis.",
    },
    hints: [
      "Match each number of the pair to its axis, in the fixed order.",
      "First number 3 -> vertical axis. Second number 5 -> horizontal axis.",
      "3 from the vertical axis; 5 from the horizontal axis.",
    ],
    wrongFeedback:
      "Match each number to its axis in the fixed order: the first number (3) pairs with the vertical axis, the second (5) with the horizontal axis. Swapping the axes swaps the answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leah says: \"The point (4, 1) and the point (1, 4) are the same point, because they use the same two numbers.\" Find Leah's mistake and describe where each point actually is.",
    answer: "They are two different points", accept: ["Leah's mistake: the order of the pair is part of the address. (4, 1) is 4 units from the vertical axis and 1 unit from the horizontal axis - far right and low. (1, 4) is 1 unit from the vertical axis and 4 units from the horizontal axis - near the left and higher up. They are two different points.", "(4, 1) is far right and low; (1, 4) is near the left and higher up"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [4, 1], label: "(4, 1)", tone: "a" }, { at: [1, 4], label: "(1, 4)", tone: "b" }],
      caption:
        "Two marked points, built from the same two numbers in opposite orders: one sits far across and low, the other near the left and higher. Swapping the numbers of a pair moves the point — an address is its order, not just its numbers.",
    },
    hints: [
      "In each pair, which number is the distance from the vertical axis?",
      "(4, 1): across-distance 4, up-distance 1. (1, 4): across-distance 1, up-distance 4. Picture both.",
      "Swapping the numbers moves the point - far-right-and-low is not the same point as left-and-high.",
    ],
    wrongFeedback:
      "The ordered pair is an address with a fixed order: distance from the VERTICAL axis first, then distance from the HORIZONTAL axis. (4, 1) and (1, 4) are different points - swapping the numbers moves you.",
  },
  {
    n: 9, type: "short",
    question: "A point is at (8, 0). Describe its position in words.",
    answer: "On the horizontal axis, 8 units to the right of the origin", accept: ["It sits ON the horizontal axis, 8 units to the right of the origin.", "On the horizontal axis, 8 right of the origin"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [8, 0], label: "(8, 0)", tone: "a" }],
      caption:
        "The marked point's second number is 0, so it lies ON the horizontal axis itself. Its first number is its distance from the vertical axis — describe its position in words.",
    },
    hints: [
      "A second number of 0 means what distance from the horizontal axis?",
      "Zero distance - the point lies on the horizontal axis itself. Its first number, 8, is its distance from the vertical axis.",
      "On the horizontal axis, 8 units right of the origin.",
    ],
    wrongFeedback:
      "The second number is 0, so the point is zero distance from the horizontal axis - it sits ON that axis. The first number places it 8 units to the right of the origin.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Point P is 7 units from the vertical axis and 7 units from the horizontal axis. Point Q is 7 units from the vertical axis and 3 units from the horizontal axis. Write both ordered pairs, and say which point is higher on the grid.",
    answer: "P is (7, 7) and Q is (7, 3); P is higher", accept: ["(7, 7); (7, 3); P is higher", "P = (7, 7), Q = (7, 3), and P is higher"],
    visual: {
      kind: "graph",
      xRange: [0, 10], yRange: [0, 10], axisLabels: { x: "distance from the vertical axis", y: "distance from the horizontal axis" }, points: [{ at: [7, 7], label: "P — ?", tone: "a" }, { at: [7, 3], label: "Q — ?", tone: "b" }],
      caption:
        "Points P and Q are marked in the same column — the across distance given for both. Their rows differ: \"higher\" compares the second numbers, the distances from the horizontal axis. Write each point's pair from its column and its row.",
    },
    hints: [
      "Build each pair the same way: vertical-axis distance first, horizontal-axis distance second.",
      "\"Higher\" compares distance from the horizontal axis - the second numbers: 7 against 3.",
      "P = (7, 7), Q = (7, 3); the larger second number sits higher - P.",
    ],
    wrongFeedback:
      "Build each pair in the fixed order: distance from the vertical axis first, distance from the horizontal axis second. P = (7, 7), Q = (7, 3). Height is the second number - 7 beats 3, so P sits higher.",
  },
];

// Lesson G7U08 L3 - transcribed from curriculum/content/G7U08-L3-four-quadrants.md
import type { PracticeItem } from "../u04";
import type { G7U08LessonData } from "./index";

export const G7U08L3_GOAL =
  "I can plot and read integral ordered pairs in all four quadrants of the Cartesian plane, I can name a point's quadrant from the signs of its coordinates, and I know points on an axis belong to no quadrant.";

export const G7U08L3_VOCAB = [
  { term: "Quadrant", def: "one of the four regions the two axes cut the plane into, numbered I, II, III, IV counterclockwise starting at the top right." },
  { term: "Origin", def: "the point (0, 0) where the axes cross; every journey on the plane starts here." },
  { term: "Ordered pair", def: "(x, y): x tells the move across (right + / left -), y tells the move up or down (up + / down -). Order matters." },
  { term: "Integral coordinates", def: "both coordinates are integers (...-2, -1, 0, 1, 2...) - the only kind used in this unit." },
];

export const G7U08L3_TEACHING: G7U08LessonData["teaching"] = {
  workedExample:
    "Extend the Grade 6 plane: the x-axis continues left past 0 into the negatives, and the y-axis continues down past 0 into the negatives. The axes split the plane into four quadrants. Step 1: Quadrant I (top right): x positive, y positive - ( +, + ). The Grade 6 home turf. Step 2: Quadrant II (top left): x negative, y positive - ( -, + ). Step 3: Quadrant III (bottom left): ( -, - ). Quadrant IV (bottom right): ( +, - ). Numbering runs COUNTERCLOCKWISE from the top right: I, II, III, IV. Say it plainly: you never need to memorize four separate facts - read the SIGNS. The x-sign tells left/right, the y-sign tells up/down, and together they name the quadrant.",
  selfExplanation: {
    prompt: "The point (-2, 5) is in Quadrant II because...",
    choices: [
      "Its x is negative (left side) and its y is positive (top half)",
      "5 is bigger than 2",
      "Because any point with a negative coordinate sits in Quadrant II",
    ],
    answer: "Its x is negative (left side) and its y is positive (top half)",
  },
  paired: "Name the quadrant of (6, -1). -> Quadrant IV (+, -)",
  faded:
    "\"Quadrant III is the region where x is ___ and y is ___.\" -> Negative; negative",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [
        { at: [4, 4], label: "I (+, +)" },
        { at: [-4, 4], label: "II (-, +)" },
        { at: [-4, -4], label: "III (-, -)" },
        { at: [4, -4], label: "IV (+, -)" },
      ],
      caption: "The four quadrants, numbered counterclockwise from the top right. Each marker names its quadrant and its sign pair: read the x-sign for left/right and the y-sign for up/down, and the signs name the quadrant.",
    },
    paired: {
      kind: "graph",
      xRange: [-6, 8],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [6, -1], label: "(6, -1)", tone: "a" }],
      caption: "The point (6, -1) plotted: 6 right, 1 down. Its signs are (+, -) — name the quadrant those signs belong to.",
    },
  },
};

export const G7U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In which quadrant is the point (-3, 4)?",
    answer: "Quadrant II", accept: ["II", "Quadrant 2"],
    hints: [
      "Read the signs: x negative, y positive - left side, top half. Which numbered region is that?",
      "Counterclockwise from top-right: I (+, +), II (-, +).",
      "Quadrant II.",
    ],
    wrongFeedback:
      "Read the signs, not the sizes: x = -3 is the LEFT half, y = 4 is the TOP half. Left + top, counted counterclockwise from the top right, is Quadrant II.",
    visual: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [-3, 4], label: "(-3, 4)", tone: "a" }],
      caption: "The point (-3, 4) plotted: left side, top half. Read its signs and name its quadrant.",
    },
  },
  {
    n: 2, type: "mc",
    question: "The point (5, -2) is in:",
    choices: ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"], answer: "Quadrant IV",
    hints: [
      "Signs: (+, -) - right side, bottom half.",
      "Bottom right is the last region in the counterclockwise count: IV.",
      "Quadrant IV - the fourth choice.",
    ],
    wrongFeedback:
      "(+, -) is the bottom-right region. Count counterclockwise from the top right: I (+, +), II (-, +), III (-, -), IV (+, -). (5, -2) is Quadrant IV.",
    visual: {
      kind: "graph",
      xRange: [-6, 7],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [5, -2], label: "(5, -2)", tone: "a" }],
      caption: "The point (5, -2) plotted: right side, bottom half. Match its sign pair (+, -) to a quadrant.",
    },
  },
  {
    n: 3, type: "short",
    question: "In which quadrant is the point (-6, -1)?",
    answer: "Quadrant III", accept: ["III", "Quadrant 3"],
    hints: [
      "Both coordinates negative - which corner of the plane?",
      "Left and down: bottom left.",
      "Quadrant III.",
    ],
    wrongFeedback:
      "Both signs negative means left AND down - the bottom-left corner of the plane: Quadrant III.",
    visual: {
      kind: "graph",
      xRange: [-8, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [-6, -1], label: "(-6, -1)", tone: "a" }],
      caption: "The point (-6, -1) plotted: both coordinates negative. Left and down names one corner of the plane.",
    },
  },
  {
    n: 4, type: "short",
    question: "A point sits at (0, 5). A student says it is in Quadrant I. Are they right? Explain.",
    answer:
      "No - (0, 5) lies ON the y-axis (x = 0 means no move left or right), and points on an axis belong to no quadrant.",
    accept: ["No - it is on the y-axis", "No, it is on the y-axis in no quadrant"],
    hints: [
      "x = 0 means how far left or right from the origin?",
      "Zero - the point never leaves the y-axis; axes are borders between quadrants, not parts of them.",
      "Not Quadrant I - it is on the y-axis, in no quadrant.",
    ],
    wrongFeedback:
      "The axes are the fences between quadrants, not part of any of them. If either coordinate is 0, the point sits on a fence - it is in NO quadrant.",
    visual: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-2, 7],
      xStep: 2,
      yStep: 2,
      points: [{ at: [0, 5], label: "(0, 5)", tone: "a" }],
      caption: "The point (0, 5) plotted. Its x-coordinate is 0, so it never leaves the y-axis — decide whether an axis point can belong to a quadrant at all.",
    },
  },
  {
    n: 5, type: "mc",
    question: "In Quadrant II, the coordinates of every point have signs:",
    choices: ["(+, +)", "(-, +)", "(-, -)", "(+, -)"], answer: "(-, +)",
    hints: [
      "Quadrant II is top left - top means which y-sign, left means which x-sign?",
      "Left = negative x, up = positive y.",
      "(-, +) - the second choice.",
    ],
    wrongFeedback:
      "Quadrant II is the top-left region: left means x is NEGATIVE, top means y is POSITIVE. Its sign pattern is (-, +).",
  },
  {
    n: 6, type: "short",
    question: "Starting at the origin, describe the moves that plot the point (-4, -3), and name its quadrant.",
    answer: "Move 4 units left and 3 units down; Quadrant III",
    accept: ["4 left, 3 down; Quadrant III", "4 units left, 3 units down - Quadrant III"],
    hints: [
      "First coordinate: -4 across - which direction do negatives go across?",
      "Left for negative x; then -3 down for negative y. Left + down is the bottom-left region.",
      "4 left, 3 down; Quadrant III.",
    ],
    wrongFeedback:
      "The first coordinate is the across journey: -4 means 4 units LEFT (negatives go left, not right). Then -3 is 3 units down. Left + down lands in Quadrant III.",
    visual: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [-4, -3], label: "(-4, -3)", tone: "a" }],
      caption: "The destination point (-4, -3). Your answer must describe the journey from the origin that lands here — across first, then up or down — and name the quadrant.",
    },
  },
  {
    n: 7, type: "short",
    question: "A lighthouse on a coordinate map is 2 units right of the y-axis and 5 units below the x-axis. Write its ordered pair.",
    answer: "(2, -5)", accept: ["(2,-5)"],
    hints: [
      "Right of the y-axis -> x positive or negative? Below the x-axis -> y positive or negative?",
      "Right = +2 for x; below = -5 for y; across is written first.",
      "(2, -5).",
    ],
    wrongFeedback:
      "Across is written FIRST and right is positive: x = 2. Below the x-axis makes y negative: y = -5. The pair is (2, -5) - swapping the order moves the lighthouse.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lee plots the point (3, -4) by moving 3 units UP and 4 units LEFT, landing on (-4, 3). Find Lee's two mistakes and state where (3, -4) actually is.",
    answer:
      "(3, -4) is in Quadrant IV - Lee swapped the coordinates AND mishandled the signs: he used 3 as the up-move and -4 as the across-move (with the negative attached to the wrong journey). Correct: x = 3 means 3 units RIGHT; y = -4 means 4 units DOWN.",
    accept: ["3 right, 4 down - Quadrant IV", "3 units right and 4 units down - Quadrant IV", "Quadrant IV - 3 right, 4 down"],
    hints: [
      "Which coordinate is the across-move, and is it positive or negative here?",
      "x = 3 -> right, not up. y = -4 -> down, not left. Lee traded the two journeys and their signs.",
      "3 right, 4 down: (3, -4), Quadrant IV.",
    ],
    wrongFeedback:
      "The ordered pair is a route: ACROSS first, then up/down. (3, -4) means 3 right and 4 down. Writing (-4, 3) walks a completely different route to a different point. The y-coordinate's sign is about UP and DOWN only: positive up, negative down. Left and right belong to x alone.",
  },
  {
    n: 9, type: "short",
    question:
      "On a town map with the library at the origin, the school is at (-7, 2). In which quadrant is the school, and how far is it from the y-axis?",
    answer: "Quadrant II; 7 units from the y-axis",
    accept: ["Quadrant II, 7 units", "Quadrant II - 7 units from the y-axis"],
    hints: [
      "Signs first: (-, +) names which quadrant?",
      "Distance from the y-axis is measured across - it is the size of the x-coordinate, ignoring its sign.",
      "Quadrant II, 7 units from the y-axis.",
    ],
    wrongFeedback:
      "(-, +) is Quadrant II. And distance from the y-axis is the SIZE of the x-coordinate - a distance is never negative: the school sits 7 units from the y-axis.",
    visual: {
      kind: "graph",
      xRange: [-9, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [{ at: [-7, 2], label: "(-7, 2)", tone: "a" }],
      caption: "The school at (-7, 2), with the library at the origin. Its signs name its quadrant, and its distance from the y-axis is measured across — the size of its x-coordinate.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - a shape across quadrants",
    question:
      "A rectangle has corners (1, 1), (4, 1), (4, -3) and (1, -3). Which quadrants does the rectangle pass through?",
    answer: "Quadrants I and IV",
    accept: ["I and IV", "Quadrant I and Quadrant IV"],
    hints: [
      "Check the corners' signs in pairs: the top corners are (+, +); the bottom corners are (+, -).",
      "(+, +) is I and (+, -) is IV - and the rectangle includes everything between its top and bottom edges.",
      "Quadrants I and IV. (It never reaches the left half of the plane, so II and III are untouched.)",
    ],
    wrongFeedback:
      "Read each corner's signs. The top corners are (+, +) - Quadrant I - and the bottom corners are (+, -) - Quadrant IV. The rectangle never reaches the left half of the plane, so II and III are untouched.",
    visual: {
      kind: "graph",
      xRange: [-2, 6],
      yRange: [-5, 3],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[1, 1], [4, 1], [4, -3], [1, -3]], tone: "a", vertexLabels: ["(1, 1)", "(4, 1)", "(4, -3)", "(1, -3)"] },
      ],
      caption: "The rectangle with its four corners labelled. Its top corners have sign pair (+, +) and its bottom corners (+, -) — the rectangle passes through exactly the quadrants those pairs name.",
    },
  },
];

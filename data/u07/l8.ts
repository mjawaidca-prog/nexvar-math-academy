// Lesson U07 L8 - transcribed from curriculum/content/U07-L8-reflections-and-rotations.md
import type { PracticeItem } from "../u04";
import type { U07LessonData } from "./index";

export const U07L8_GOAL =
  "I can reflect a point or polygon over the x-axis or the y-axis and write the coordinate rule, and I can rotate a point or polygon 90°, 180° or 270° about one of its vertices, tracking the coordinates before and after.";

export const U07L8_VOCAB = [
  { term: "Reflection (on the plane)", def: "a flip over a mirror line - here, the x-axis or the y-axis; the image is a mirror image of the original." },
  { term: "Rotation (on the plane)", def: "a turn of a shape about a fixed point, through a stated angle (90°, 180° or 270°), clockwise unless stated otherwise." },
  { term: "Centre of rotation", def: "the fixed point the shape turns about; in this lesson, always one of the shape's own vertices, which does not move." },
  { term: "Coordinate rule", def: "the instruction that maps every point (x, y) to its image, e.g. reflection over the y-axis: (x, y) -> (-x, y)." },
];

export const U07L8_TEACHING: U07LessonData["teaching"] = {
  workedExample:
    "Point A (2, 3) is reflected over the x-axis, then point B (4, 1) is reflected over the y-axis. Step 1: Reflecting over the x-axis flips the plane up-down. A point's distance from the x-axis is its y-value, so the image sits the same distance on the other side: y becomes -y, and x is unchanged. A (2, 3) -> (2, -3). Rule: (x, y) -> (x, -y). Step 2: Reflecting over the y-axis flips left-right: x becomes -x, y unchanged. B (4, 1) -> (-4, 1). Rule: (x, y) -> (-x, y). Step 3: Name the pattern: the coordinate that names distance FROM the mirror axis is the one that negates. x-axis mirror -> y negates. y-axis mirror -> x negates.",
  selfExplanation: {
    prompt: "Reflecting (5, 2) over the x-axis gives...",
    choices: ["(-5, 2)", "(5, -2)", "(-5, -2)"],
    answer: "(5, -2)",
  },
  paired:
    "Reflect C (3, 5) over the y-axis. -> (-3, 5)",
  faded:
    "\"Reflect D (6, 4) over the x-axis: D' = ( 6, ___ )\" -> (6, -4)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-5, 5],
      yRange: [-5, 5],
      points: [
        { at: [2, 3], label: "A (2, 3)", tone: "a" },
        { at: [2, -3], label: "A' (2, -3)", tone: "result" },
      ],
      caption: "Point A at (2, 3) and its reflection over the x-axis, A' at (2, -3): the same distance below the x-axis as A sits above it. The coordinate that measures distance FROM the mirror axis is the one that negates — over the x-axis, y negates and x is unchanged: (x, y) -> (x, -y).",
    },
    paired: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-6, 6],
      points: [
        { at: [3, 5], label: "C (3, 5)", tone: "a" },
        { at: [-3, 5], label: "C' (-3, 5)", tone: "result" },
      ],
      caption: "Point C at (3, 5) reflected over the y-axis to C' at (-3, 5): the same distance on the other side of the y-axis, at the same height. Over the y-axis, x negates and y is unchanged: (x, y) -> (-x, y).",
    },
  },
};

export const U07L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Reflect the point (3, 6) over the x-axis. Write the image.",
    answer: "(3, -6)", accept: ["(3,-6)"],
    hints: [
      "The mirror is the x-axis - which coordinate measures distance from it?",
      "Distance from the x-axis is the y-value; it negates, x stays.",
      "(3, -6).",
    ],
    wrongFeedback:
      "The x-axis mirror flips up-down: the y negates and x stays - (3, -6).",
  },
  {
    n: 2, type: "mc",
    question: "Reflecting (4, 5) over the y-axis gives:",
    choices: ["(4, -5)", "(-4, 5)", "(5, 4)", "(-4, -5)"], answer: "(-4, 5)",
    hints: [
      "The y-axis mirror flips left-right - which coordinate negates?",
      "x negates (4 -> -4); y stays 5.",
      "(-4, 5) - the second choice.",
    ],
    wrongFeedback:
      "The y-axis mirror flips left-right: x negates and y stays - (-4, 5).",
  },
  {
    n: 3, type: "short",
    question:
      "A triangle has vertices (1, 2), (4, 2), (1, 5). Reflect the whole triangle over the x-axis. List the three image vertices in the same order.",
    answer: "(1, -2); (4, -2); (1, -5)",
    accept: ["(1, -2), (4, -2), (1, -5)", "(1,-2); (4,-2); (1,-5)", "(1,-2), (4,-2), (1,-5)"],
    hints: [
      "The rule is (x, y) -> (x, -y) - apply it vertex by vertex.",
      "x's never change; negate each y: 2 -> -2, 2 -> -2, 5 -> -5.",
      "Images: (1, -2), (4, -2), (1, -5).",
    ],
    wrongFeedback:
      "Apply (x, y) -> (x, -y) vertex by vertex: (1, -2); (4, -2); (1, -5).",
    visual: {
      kind: "graph",
      xRange: [-1, 6],
      yRange: [-6, 6],
      polygons: [
        {
          points: [
            [1, 2],
            [4, 2],
            [1, 5],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [1, 2], label: "(1, 2)", tone: "a" },
        { at: [4, 2], label: "(4, 2)", tone: "a" },
        { at: [1, 5], label: "(1, 5)", tone: "a" },
      ],
      caption: "The triangle before the flip: vertices (1, 2), (4, 2) and (1, 5), all above the x-axis. Reflecting over the x-axis negates every y and keeps every x — apply (x, y) -> (x, -y) vertex by vertex, in this order.",
    },
  },
  {
    n: 4, type: "mc",
    question:
      "A point is reflected over the x-axis and its image is (7, -3). The original point was:",
    choices: ["(7, 3)", "(-7, -3)", "(-7, 3)", "(3, 7)"], answer: "(7, 3)",
    hints: [
      "Reflection is its own undoing - apply the same rule to the image.",
      "Over the x-axis, negate the y again: -3 -> 3; x stays 7.",
      "(7, 3) - the first choice.",
    ],
    wrongFeedback:
      "Reflection undoes itself: negate the image's y again - -3 becomes 3, x stays 7 - the original was (7, 3).",
  },
  {
    n: 5, type: "short",
    question: "Point P (5, 3) is rotated 180° about the vertex O (3, 3). Find P'.",
    answer: "(1, 3)", accept: ["(1,3)"],
    hints: [
      "First write P's offset from the centre O: (5 - 3, 3 - 3).",
      "Offset (+2, 0); a 180° turn sends (a, b) to (-a, -b): (-2, 0).",
      "Add back to O: (3 - 2, 3 + 0) = (1, 3).",
    ],
    wrongFeedback:
      "Work from the centre: P's offset from O is (+2, 0); a half turn flips both signs - (-2, 0); add back to O: (1, 3).",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 6],
      points: [
        { at: [3, 3], label: "O (3, 3)", tone: "ink" },
        { at: [5, 3], label: "P (5, 3)", tone: "a" },
      ],
      caption: "Centre O at (3, 3) and point P at (5, 3): P sits 2 to the RIGHT of the centre, on the same row — its offset from O is (+2, 0). A 180° turn about O sends every offset to its opposite, so P' sits the same offset on the other side of O.",
    },
  },
  {
    n: 6, type: "short",
    question: "Point Q (4, 6) is rotated 90° clockwise about the vertex O (4, 2). Find Q'.",
    answer: "(8, 2)", accept: ["(8,2)"],
    hints: [
      "Q's offset from O: (4 - 4, 6 - 2) = (0, +4) - straight up.",
      "A 90° clockwise turn sends up to right: offset (a, b) -> (b, -a) gives (+4, 0).",
      "Add back: (4 + 4, 2 + 0) = (8, 2).",
    ],
    wrongFeedback:
      "Offset first: Q sits (0, +4) from O; 90° clockwise sends up to right - (+4, 0); add back: (8, 2).",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 8],
      points: [
        { at: [4, 2], label: "O (4, 2)", tone: "ink" },
        { at: [4, 6], label: "Q (4, 6)", tone: "a" },
      ],
      caption: "Centre O at (4, 2) and point Q at (4, 6): Q sits straight UP from O — its offset is (0, +4). A 90° clockwise turn sends up to right, so Q' sits the same distance to the RIGHT of O, on O's row.",
    },
  },
  {
    n: 7, type: "short",
    question:
      "A segment runs from centre vertex O (1, 1) to point R (4, 1). The segment is rotated 270° clockwise about O. Find R'.",
    answer: "(1, 4)", accept: ["(1,4)"],
    hints: [
      "R's offset from O is (+3, 0) - 3 right.",
      "270° clockwise sends (a, b) to (-b, a): (+3, 0) -> (0, +3) - right becomes up.",
      "Add back: (1 + 0, 1 + 3) = (1, 4).",
    ],
    wrongFeedback:
      "Offset (+3, 0); 270° clockwise turns right into up - (0, +3); add back to O: (1, 4).",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 6],
      points: [
        { at: [1, 1], label: "O (1, 1)", tone: "ink" },
        { at: [4, 1], label: "R (4, 1)", tone: "a" },
      ],
      caption: "Centre O at (1, 1) and point R at (4, 1): R sits 3 to the RIGHT of O — its offset is (+3, 0). A 270° clockwise turn is three quarter turns: right becomes up, so R' sits the same distance ABOVE O, in O's column.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Reflecting over the y-axis, Kim writes: \"(2, 5) -> (2, -5), because the second coordinate always flips in a reflection.\" Find Kim's mistake and write the correct image.",
    answer:
      "(-2, 5) - Kim negated the wrong coordinate: over the y-axis the x-coordinate negates (the point crosses to the other side of the y-axis) and y stays.",
    accept: ["(-2, 5)", "(-2,5)"],
    hints: [
      "Which axis is the mirror, and which coordinate measures distance from it?",
      "Distance from the y-axis is read from the x-value - 2 becomes -2; the height 5 does not change.",
      "Correct image: (-2, 5).",
    ],
    wrongFeedback:
      "The coordinate that flips is the one that measures distance FROM the mirror axis. Over the y-axis, x flips; over the x-axis, y flips. Kim flipped y for a y-axis mirror - wrong axis, wrong coordinate.",
    visual: {
      kind: "graph",
      xRange: [-4, 4],
      yRange: [-6, 6],
      points: [
        { at: [2, 5], label: "(2, 5)", tone: "a" },
        { at: [2, -5], label: "Kim's (2, -5)", tone: "attention", ring: true },
      ],
      caption: "The point (2, 5) and Kim's claimed image (2, -5), ringed: her point crossed the X-axis — it sits below it, at the same x. But the mirror in this item is the Y-axis: a y-axis image must cross to the other side of the y-axis, keeping its height. Compare each point's distance from the y-axis.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "A flag design is drawn in the top-right of the plane. One corner of the design is at (2, 4). The designer reflects the whole design over the y-axis to make the matching left half of the flag, then reflects that corner over the x-axis as well to place a copy in the bottom-left. Where does the corner end up after both reflections?",
    answer: "(-2, -4)", accept: ["(-2,-4)"],
    hints: [
      "Do the reflections one at a time; after the y-axis flip, which coordinate has changed?",
      "(2, 4) -> (-2, 4). Now flip that point over the x-axis: negate its y.",
      "(-2, -4). (Two axis reflections = a half turn about the origin, in effect.)",
    ],
    wrongFeedback:
      "One flip at a time: over the y-axis, (2, 4) -> (-2, 4); then over the x-axis, negate the y - (-2, -4).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - polygon rotation about a vertex",
    question:
      "Triangle with vertices O (2, 1), A (5, 1), B (2, 4) is rotated 90° clockwise about the vertex O. List all three image vertices in the order O, A, B.",
    answer: "O' (2, 1); A' (2, -2); B' (5, 1)",
    accept: ["(2, 1); (2, -2); (5, 1)", "(2, 1), (2, -2), (5, 1)", "O' (2,1), A' (2,-2), B' (5,1)"],
    hints: [
      "The centre O maps to itself - write that first. Then do A: its offset from O is (5 - 2, 1 - 1) = (+3, 0).",
      "90° clockwise sends (a, b) to (b, -a): A's offset -> (0, -3), so A' = (2, 1 - 3) = (2, -2). B's offset is (0, +3) -> (+3, 0), so B' = (5, 1).",
      "O' (2, 1), A' (2, -2), B' (5, 1). Check: both legs still 3 units - the image is congruent.",
    ],
    wrongFeedback:
      "The centre of rotation is the hinge - it is the one point that does NOT move. If your centre vertex changed position, the offsets were added back to the wrong place.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [-3, 6],
      polygons: [
        {
          points: [
            [2, 1],
            [5, 1],
            [2, 4],
          ],
          tone: "a",
          vertexLabels: ["O", "A", "B"],
        },
      ],
      points: [
        { at: [2, 1], label: "O (2, 1)", tone: "a" },
        { at: [5, 1], label: "A (5, 1)", tone: "a" },
        { at: [2, 4], label: "B (2, 4)", tone: "a" },
      ],
      caption: "The triangle before the turn: centre vertex O (2, 1), A (5, 1) three units to its right, B (2, 4) three units above it. O is the hinge — it does not move. Turn each offset 90° clockwise about O: right becomes down, up becomes right, and both legs stay 3 units.",
    },
  },
];

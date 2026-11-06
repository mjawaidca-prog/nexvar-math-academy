// Lesson G8U07 L3 - transcribed from curriculum/content/G8U07-similarity.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U07L3_GOAL =
  "I can dilate a point or polygon about the origin using the rule (x, y) -> (kx, ky).";

export const G8U07L3_VOCAB = [
  { term: "Dilation", def: "a transformation of size: it produces a similar figure by multiplying distances from a fixed centre by the scale factor. It is not rigid - size changes, shape does not." },
  { term: "Centre of dilation", def: "the fixed point a dilation grows from or shrinks toward. In this unit the centre is ALWAYS the origin (0, 0)." },
  { term: "Image", def: "the figure after the transformation; its vertices are written with primes: A' (read \"A prime\")." },
  { term: "Slope of a line from the origin", def: "for a point (x, y), the slope of the line from (0, 0) through it is y / x. Points on the same straight line from the origin have the same slope." },
  { term: "Straight-line test", def: "the check that a dilation is genuine: the original vertex, its image and the centre lie on one straight line, so the slopes of OV and OV' (rise / run from the origin) are equal." },
];

export const G8U07L3_TEACHING = {
  workedExample:
    "Dilate triangle A(1, 2), B(3, 2), C(1, 5) about the origin with k = 2. Step 1 (the rule): with centre (0, 0), every coordinate is multiplied by k: (x, y) -> (2x, 2y). Step 2 (vertex by vertex): A(1, 2) -> A'(2, 4). B(3, 2) -> B'(6, 4). C(1, 5) -> C'(2, 10). Step 3 (what changed, what didn't): the image is similar to the original, twice as far from the origin in every direction. The origin itself never moves: (0, 0) -> (0, 0). Say it plainly: a dilation about the origin is a MULTIPLY, applied to both coordinates. Adding k is a translation wearing a dilation's clothes.",
  selfExplanation: {
    prompt: "Both coordinates are multiplied because...",
    choices: [
      "The dilation scales the point's distance from the origin in both directions at once",
      "Only the x-coordinate needs to grow - the y-coordinate follows it automatically",
    ],
    answer: "The dilation scales the point's distance from the origin in both directions at once",
  },
  paired: "Dilate (4, -2) about the origin with k = 1/2. -> (2, -1)",
  faded:
    "\"Rule (x, y) -> (3x, 3y). The vertex (-2, 1) maps to (-2 x 3, 1 x 3) = (______, ______). Check the line: slope of the original from O is 1 / -2 = -1/2; slope of the image is ______ / ______ - the same, so O, the vertex and its image lie on one straight line.\" -> (-6, 3); 3; -6",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 11],
      polygons: [
        { points: [[1, 2], [3, 2], [1, 5]], tone: "a", vertexLabels: ["A", "B", "C"] },
        { points: [[2, 4], [6, 4], [2, 10]], tone: "b", vertexLabels: ["A′", "B′", "C′"] },
      ],
      rays: [{ to: [2, 4] }, { to: [6, 4] }, { to: [2, 10] }],
      caption: "Every vertex doubled its coordinates — A(1, 2) → A′(2, 4) — and each dashed ray from the origin passes through a vertex and its image: the straight-line test.",
    } satisfies VisualSpec,
  },
};

export const G8U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Dilate the point (5, 3) about the origin with k = 2. Write the image.",
    answer: "(10, 6)",
    hints: [
      "State the rule for k = 2 as (x, y) -> (?, ?).",
      "Apply it to 5 and to 3 separately.",
      "(10, 6).",
    ],
    wrongFeedback:
      "Both coordinates take the multiplier: 5 x 2 and 3 x 2. An answer like (7, 5) shows k was added instead of multiplied.",
  },
  {
    n: 2, type: "mc",
    question: "Which point is the image of (-2, 4) under a dilation about the origin with k = 1/2?",
    choices: ["(-4, 8)", "(-1, 2)", "(-2.5, 4.5)", "(1, -2)"], answer: "(-1, 2)",
    hints: [
      "Multiply each coordinate by 1/2 - that means halve each.",
      "Half of -2 is -1; half of 4 is 2.",
      "(-1, 2).",
    ],
    wrongFeedback:
      "(-4, 8) used k = 2 (the reciprocal direction); (-2.5, 4.5) ADDED 0.5 - the classic dilation error; (1, -2) negated and swapped, which no dilation about the origin does.",
  },
  {
    n: 3, type: "short",
    question: "Triangle P(2, 1), Q(2, 4), R(5, 1) is dilated about the origin with k = 3. List the three image vertices in the same order.",
    answer: "P'(6, 3), Q'(6, 12), R'(15, 3)",
    visual: {
      kind: "graph",
      xRange: [0, 16],
      yRange: [0, 13],
      polygons: [
        { points: [[2, 1], [2, 4], [5, 1]], tone: "a" },
        { points: [[6, 3], [6, 12], [15, 3]], tone: "b" },
      ],
      rays: [{ to: [6, 3] }, { to: [6, 12] }, { to: [15, 3] }],
      caption: "k = 3: multiply both coordinates of every vertex. The image sits on the same rays, three times as far out.",
    },
    hints: [
      "Write the rule: (x, y) -> (3x, 3y).",
      "P: (6, 3). Q: (6, 12). R: (15, 3) - do them in order.",
      "P'(6, 3), Q'(6, 12), R'(15, 3).",
    ],
    wrongFeedback:
      "One rule, every vertex: multiply BOTH coordinates of EACH vertex by 3. A vertex with only one coordinate scaled is a stretch, not a dilation.",
  },
  {
    n: 4, type: "short",
    question: "A point (3, 6) dilates about the origin to (1, 2). Find the scale factor.",
    answer: "k = 1/3", accept: ["1/3"],
    hints: [
      "Which coordinate pair gives the cleanest division?",
      "1 / 3 = 1/3; check 2 / 6.",
      "k = 1/3 - a reduction, as the smaller image demands.",
    ],
    wrongFeedback:
      "Divide image by original for EITHER coordinate - then confirm with the other (2 / 6 = 1/3 as well). k = 3 answers the reverse trip.",
  },
  {
    n: 5, type: "short",
    question: "Rectangle A(2, 2), B(6, 2), C(6, 4), D(2, 4) is dilated about the origin with k = 1/2. List the four image vertices in the same order.",
    answer: "A'(1, 1), B'(3, 1), C'(3, 2), D'(1, 2)",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 5],
      polygons: [
        { points: [[2, 2], [6, 2], [6, 4], [2, 4]], tone: "a" },
        { points: [[1, 1], [3, 1], [3, 2], [1, 2]], tone: "b" },
      ],
      rays: [{ to: [1, 1] }, { to: [3, 1] }, { to: [3, 2] }, { to: [1, 2] }],
      caption: "k = 1/2 shrinks toward the origin — every image vertex halves its coordinates and stays on its ray.",
    },
    hints: [
      "Rule: (x, y) -> (x/2, y/2).",
      "A: (1, 1); B: (3, 1); C: (3, 2); D: (1, 2).",
      "A'(1, 1), B'(3, 1), C'(3, 2), D'(1, 2) - a smaller rectangle, same proportions.",
    ],
    wrongFeedback:
      "Both coordinates scale: (2, 2) -> (1, 1), (6, 2) -> (3, 1), (6, 4) -> (3, 2), (2, 4) -> (1, 2). If the image came out larger than the original, the direction is wrong: this item's factor is 1/2, a reduction. Recheck each halving against the rule (x/2, y/2).",
  },
  {
    n: 6, type: "mc",
    question: "A dilation about the origin with k = 3/2 sends (4, 6) to:",
    choices: ["(6, 9)", "(5.5, 7.5)", "(8/3, 4)", "(12, 18)"], answer: "(6, 9)",
    hints: [
      "Compute 4 x 3/2 and 6 x 3/2 separately.",
      "6 and 9.",
      "(6, 9).",
    ],
    wrongFeedback:
      "(5.5, 7.5) adds 1.5; (12, 18) uses k = 3; (8/3, 4) divides. Multiply each coordinate by 3/2: 4 x 3/2 = 6 and 6 x 3/2 = 9.",
  },
  {
    n: 7, type: "short",
    question: "Vertex V(2, 3) dilates about the origin to V'(6, 9). Find k, and verify the dilation by comparing the slope of OV with the slope of OV'.",
    answer: "k = 3; slopes of OV and OV' are both 3/2, so O, V, V' are on one straight line", accept: ["k = 3 (6 / 2, checked by 9 / 3). Slope of OV = 3/2; slope of OV' = 9/6 = 3/2. Equal slopes from the same origin - O, V, V' are on one straight line, as a true dilation requires.", "k = 3; slopes both 3/2", "k = 3"],
    hints: [
      "k from the x-coordinates: 6 / 2. Confirm with y: 9 / 3.",
      "Slopes from O: rise/run for V is 3/2; for V', 9/6 - simplify it.",
      "k = 3; slopes both 3/2 - collinear.",
    ],
    wrongFeedback:
      "Two separate audits: the coordinate ratios fix k; the slopes audit the geometry. If your slopes disagree, one of the two divisions was done with mismatched pairs.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To dilate (3, 5) about the origin with k = 2, Theo writes (3 + 2, 5 + 2) = (5, 7). Find Theo's mistake and give the correct image.",
    answer: "(6, 10) - Theo added the scale factor instead of multiplying", accept: ["Theo ADDED the scale factor - that is a translation, not a dilation. A dilation about the origin MULTIPLIES each coordinate by k: (3 x 2, 5 x 2) = (6, 10)."],
    hints: [
      "Is (5, 7) twice as far from the origin as (3, 5)? Test one coordinate.",
      "The rule is (x, y) -> (kx, ky) - multiplication.",
      "Correct image (6, 10); Theo translated.",
    ],
    wrongFeedback:
      "Ask what the operation does to distance from the origin: (5, 7) is not twice as far from (0, 0) as (3, 5) is; (6, 10) is. Dilation scales distances; addition slides points.",
  },
  {
    n: 9, type: "short",
    question: "A logo on a grid has a corner at (6, -4). The designer dilates the logo about the origin with k = 1/2 for a business card, and the ORIGINAL logo with k = 3 for a poster. Give the corner's image in each version.",
    answer: "Business card: (3, -2). Poster: (18, -12)",
    hints: [
      "Card first: multiply both coordinates by 1/2.",
      "Poster: multiply the ORIGINAL coordinates by 3.",
      "(3, -2) and (18, -12).",
    ],
    wrongFeedback:
      "Two independent dilations of the SAME original point - the poster's corner is not a dilation of the card's corner. Apply each k to (6, -4) separately, signs included.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Quadrilateral A(1, 2), B(3, 2), C(3, 5), D(1, 5) is dilated about the origin with k = 2. (a) List the four image vertices in the same order. (b) For vertex C, verify the straight-line property by comparing the slopes of OC and OC'.",
    answer: "(a) A'(2, 4), B'(6, 4), C'(6, 10), D'(2, 10) (b) Slopes of OC and OC' are both 5/3 - collinear", accept: ["(a) A'(2, 4), B'(6, 4), C'(6, 10), D'(2, 10). (b) Slope of OC = 5/3; slope of OC' = 10/6 = 5/3. Equal - O, C, C' lie on one straight line through the centre, as required.", "A'(2, 4), B'(6, 4), C'(6, 10), D'(2, 10); slopes of OC and OC' both 5/3", "A'(2, 4), B'(6, 4), C'(6, 10), D'(2, 10) - slopes equal"],
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 11],
      polygons: [
        { points: [[1, 2], [3, 2], [3, 5], [1, 5]], tone: "a" },
        { points: [[2, 4], [6, 4], [6, 10], [2, 10]], tone: "b" },
      ],
      rays: [{ to: [2, 4] }, { to: [6, 4] }, { to: [6, 10] }, { to: [2, 10] }],
      caption: "Dilate vertex by vertex with k = 2 — then check vertex C on its ray: slopes of OC and OC′ must match.",
    },
    hints: [
      "Apply (2x, 2y) vertex by vertex for (a).",
      "For (b): slope of OC is 5 / 3; slope of OC' is 10 / 6 - simplify the second.",
      "(a) A'(2, 4), B'(6, 4), C'(6, 10), D'(2, 10); (b) 5/3 = 5/3 - collinear.",
    ],
    wrongFeedback:
      "Part (a) is four applications of one rule - (x, y) -> (2x, 2y). Part (b) is the audit: 10/6 must be simplified before comparing with 5/3; unsimplified, the match hides.",
  },
];

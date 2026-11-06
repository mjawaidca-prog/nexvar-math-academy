// Lesson G7U08 L4 - transcribed from curriculum/content/G7U08-L4-translations-and-reflections.md
import type { PracticeItem } from "../u04";
import type { G7U08LessonData } from "./index";

export const G7U08L4_GOAL =
  "I can translate and reflect points and polygons anywhere in the four quadrants, writing the image coordinates, and I can describe a translation or reflection from before-and-after coordinates.";

export const G7U08L4_VOCAB = [
  { term: "Transformation", def: "a move that maps a shape to an image: translation, reflection or rotation. The image is congruent to the original." },
  { term: "Translation", def: "a slide: every point moves the same distance in the same direction, written (x + a, y + b)." },
  { term: "Reflection", def: "a flip over a mirror line; in this lesson the mirror is the x-axis or the y-axis." },
  { term: "Image", def: "the shape after the transformation; its vertices are written with primes: A' (read \"A prime\")." },
];

export const G7U08L4_TEACHING: G7U08LessonData["teaching"] = {
  workedExample:
    "Triangle with vertices (1, 2), (3, 2), (1, 4) is translated by (x - 4, y - 1): 4 left, 1 down. Step 1: Apply the SAME two changes to every vertex - a translation never treats vertices differently. Step 2: (1, 2) -> (1 - 4, 2 - 1) = (-3, 1). (3, 2) -> (-1, 1). (1, 4) -> (-3, 3). Step 3: The triangle slid from Quadrant I into Quadrant II, unchanged in size, shape and orientation - a slide cannot flip or turn a shape. Say it plainly: one rule, every vertex, signs carried carefully. Most translation errors are sign errors, not idea errors.",
  selfExplanation: {
    prompt: "In a translation, all vertices get the same (a, b) added because...",
    choices: [
      "A slide moves the whole shape rigidly - every point travels the same journey",
      "It is faster that way",
      "Because adding different amounts to each vertex still keeps the shape the same size",
    ],
    answer: "A slide moves the whole shape rigidly - every point travels the same journey",
  },
  paired: "Translate (2, -5) by (x + 3, y + 2). -> (5, -3)",
  faded:
    "\"Translate (-2, 3) by (x - 2, y - 4): (-2 - 2, 3 - 4) = ( ___, ___ )\" -> (-4, -1)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-5, 5],
      yRange: [-2, 6],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[1, 2], [3, 2], [1, 4]], tone: "a", vertexLabels: ["A", "B", "C"] },
        { points: [[-3, 1], [-1, 1], [-3, 3]], tone: "b", vertexLabels: ["A'", "B'", "C'"] },
      ],
      caption: "The triangle ABC and its image A'B'C' after the translation (x - 4, y - 1): every vertex made the same journey, 4 left and 1 down, from Quadrant I into Quadrant II — same size, same shape, same orientation.",
    },
    paired: {
      kind: "graph",
      xRange: [-4, 6],
      yRange: [-7, 3],
      xStep: 1,
      yStep: 1,
      points: [{ at: [2, -5], label: "(2, -5)", tone: "a" }],
      caption: "The starting point (2, -5). Apply the translation (x + 3, y + 2) to it: add 3 to the x-coordinate and 2 to the y-coordinate, and write the image.",
    },
  },
};

export const G7U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Translate the point (2, -3) by (x - 5, y + 2). Write the image.",
    answer: "(-3, -1)", accept: ["(-3,-1)"],
    hints: [
      "Apply the rule to each coordinate separately: x gets -5, y gets +2.",
      "x: 2 - 5 = -3. y: -3 + 2 = -1.",
      "(-3, -1).",
    ],
    wrongFeedback:
      "Slow down on the negatives: -3 + 2 walks from -3 toward 0 and lands on -1, not -5. Show the number-line walk when a sign feels slippery.",
    visual: {
      kind: "graph",
      xRange: [-5, 4],
      yRange: [-5, 3],
      xStep: 1,
      yStep: 1,
      points: [{ at: [2, -3], label: "(2, -3)", tone: "a" }],
      caption: "The starting point (2, -3). The rule (x - 5, y + 2) moves the x-coordinate by -5 and the y-coordinate by +2 — apply each change to its own coordinate.",
    },
  },
  {
    n: 2, type: "mc",
    question: "Reflecting (-4, 3) over the y-axis gives:",
    choices: ["(4, 3)", "(-4, -3)", "(4, -3)", "(3, -4)"], answer: "(4, 3)",
    hints: [
      "Mirror is the y-axis - which coordinate measures distance from it and must negate?",
      "x negates: -4 -> 4; y stays 3. (The second choice flips both; the fourth swaps.)",
      "(4, 3) - the first choice.",
    ],
    wrongFeedback:
      "The y-axis is a VERTICAL mirror, so the x-coordinate flips sign and the y stays: -4 -> 4, and 3 stays 3 - the image is (4, 3). Negating both coordinates is a half-turn, not this mirror.",
    visual: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-5, 5],
      xStep: 1,
      yStep: 1,
      points: [{ at: [-4, 3], label: "(-4, 3)", tone: "a" }],
      caption: "The point (-4, 3), left of the y-axis. Reflecting over the y-axis negates the coordinate that measures distance from that axis — the x-coordinate — and leaves the other alone.",
    },
  },
  {
    n: 3, type: "short",
    question:
      "A triangle has vertices (-1, 4), (-3, 4), (-1, 1). Reflect it over the x-axis. List the three image vertices in the same order.",
    answer: "(-1, -4); (-3, -4); (-1, -1)",
    accept: ["(-1, -4), (-3, -4), (-1, -1)", "(-1,-4); (-3,-4); (-1,-1)", "(-1,-4), (-3,-4), (-1,-1)"],
    hints: [
      "Rule over the x-axis: (x, y) -> (x, -y). Apply vertex by vertex.",
      "x's never change; negate each y: 4 -> -4, 4 -> -4, 1 -> -1.",
      "Images: (-1, -4), (-3, -4), (-1, -1).",
    ],
    wrongFeedback:
      "Over the x-axis ONLY the y-coordinates negate: 4 -> -4, 4 -> -4, 1 -> -1, while every x stays put. Images, in the same order: (-1, -4), (-3, -4), (-1, -1).",
    visual: {
      kind: "graph",
      xRange: [-5, 3],
      yRange: [-6, 6],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[-1, 4], [-3, 4], [-1, 1]], tone: "a", vertexLabels: ["A", "B", "C"] },
      ],
      caption: "The triangle ABC above the x-axis. Reflecting over the x-axis negates every y-coordinate and keeps every x-coordinate — work out each image vertex in the same order, A then B then C.",
    },
  },
  {
    n: 4, type: "short",
    question: "A point moves from (3, 5) to (-2, 5) under a translation. Describe the translation in words and as a rule.",
    answer: "5 units left, no vertical move; rule (x - 5, y)",
    accept: ["(x - 5, y)", "5 left; (x - 5, y)", "5 units left - (x - 5, y)"],
    hints: [
      "Compare coordinates: what changed, x or y, and by how much?",
      "x: 3 -> -2 is a change of -5; y: 5 -> 5 is unchanged.",
      "5 left, 0 up/down; (x - 5, y).",
    ],
    wrongFeedback:
      "Compare coordinate by coordinate: x went 3 -> -2, a change of -5 (5 units left), and y did not move at all. The rule is (x - 5, y) - a description must report what changed AND what stayed.",
    visual: {
      kind: "graph",
      xRange: [-4, 5],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      points: [
        { at: [3, 5], label: "(3, 5)", tone: "a" },
        { at: [-2, 5], label: "(-2, 5)", tone: "b" },
      ],
      caption: "Before and after: (3, 5) moved to (-2, 5). Compare the two points coordinate by coordinate — one coordinate changed and the other did not — and describe the translation in words and as a rule.",
    },
  },
  {
    n: 5, type: "short",
    question: "Reflect the point (6, -2) over the x-axis. Write the image.",
    answer: "(6, 2)", accept: ["(6,2)"],
    hints: [
      "Over the x-axis, which coordinate negates?",
      "y: -2 -> 2; x stays 6.",
      "(6, 2).",
    ],
    wrongFeedback:
      "Over the x-axis the y-coordinate negates and x is untouched: -2 -> 2, so the image is (6, 2). If your x changed, you used the wrong mirror.",
    visual: {
      kind: "graph",
      xRange: [-2, 8],
      yRange: [-4, 4],
      xStep: 1,
      yStep: 1,
      points: [{ at: [6, -2], label: "(6, -2)", tone: "a" }],
      caption: "The point (6, -2), below the x-axis. Reflecting over the x-axis negates the y-coordinate only — the x-coordinate stays 6.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which coordinate rule describes a reflection over the x-axis?",
    choices: ["(x, y) -> (-x, y)", "(x, y) -> (x, -y)", "(x, y) -> (y, x)", "(x, y) -> (-x, -y)"],
    answer: "(x, y) -> (x, -y)",
    hints: [
      "The x-axis is the horizontal mirror: points flip up/down across it. Which coordinate records up/down position?",
      "y negates; x stays. The first choice is the y-axis rule; the fourth is a half-turn.",
      "(x, y) -> (x, -y) - the second choice.",
    ],
    wrongFeedback:
      "Reflections over the axes never swap x and y. One coordinate negates; the other is untouched. A swap belongs to a diagonal mirror, which this lesson does not use.",
  },
  {
    n: 7, type: "short",
    question:
      "A rectangle has vertices (0, 0), (3, 0), (3, 2), (0, 2). Translate it by (x - 4, y + 3). List the four image vertices in the same order.",
    answer: "(-4, 3); (-1, 3); (-1, 5); (-4, 5)",
    accept: ["(-4, 3), (-1, 3), (-1, 5), (-4, 5)", "(-4,3); (-1,3); (-1,5); (-4,5)", "(-4,3), (-1,3), (-1,5), (-4,5)"],
    hints: [
      "One rule for all four vertices: subtract 4 from every x, add 3 to every y.",
      "(0, 0) -> (-4, 3); (3, 0) -> (-1, 3); (3, 2) -> (-1, 5); (0, 2) -> (-4, 5).",
      "(-4, 3), (-1, 3), (-1, 5), (-4, 5) - the rectangle now sits in Quadrant II, same size and orientation.",
    ],
    wrongFeedback:
      "A translation is one rigid journey. Every vertex gets the SAME (a, b). If one vertex got a different move, the shape was stretched, not translated.",
    visual: {
      kind: "graph",
      xRange: [-6, 5],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[0, 0], [3, 0], [3, 2], [0, 2]], tone: "a", vertexLabels: ["A", "B", "C", "D"] },
      ],
      caption: "The rectangle ABCD before the move. One translation rule, (x - 4, y + 3), applies to all four vertices in this order — subtract 4 from every x and add 3 to every y.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Reflecting over the x-axis, Ana writes: \"(-2, 5) -> (2, 5), because the first coordinate changes sign when you cross the x-axis.\" Find Ana's mistake and write the correct image.",
    answer:
      "(-2, -5) - Ana negated the wrong coordinate. Crossing the X-axis flips a point vertically - the Y-coordinate negates and x stays: (-2, 5) -> (-2, -5). (Negating x is the rule for the Y-axis mirror: (2, 5) would be the y-axis reflection.) The coordinate that flips is the one measuring distance FROM the mirror axis.",
    accept: ["(-2, -5)", "(-2,-5)"],
    hints: [
      "Which axis is the mirror, and which coordinate measures distance from it?",
      "Distance from the x-axis is the y-value: 5 -> -5. The x-value -2 does not change.",
      "Correct image: (-2, -5).",
    ],
    wrongFeedback:
      "The coordinate that flips is the one that measures distance FROM the mirror axis. Over the x-axis, y flips; over the y-axis, x flips. Ana flipped x for an x-axis mirror - wrong axis, wrong coordinate.",
    visual: {
      kind: "graph",
      xRange: [-5, 5],
      yRange: [-3, 7],
      xStep: 1,
      yStep: 1,
      points: [{ at: [-2, 5], label: "(-2, 5)", tone: "a" }],
      caption: "Ana's starting point (-2, 5). The mirror is the x-axis, so the coordinate that measures distance from the x-axis — the y-coordinate — is the one that must negate. Ana's claimed image is deliberately not drawn: find her mistake first.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "A game sprite starts at (-5, -4). It is translated by (x + 7, y + 2). (a) Where does it land? (b) In which quadrant?",
    answer: "(a) (2, -2) (b) Quadrant IV",
    accept: ["(2, -2); Quadrant IV", "(2,-2), Quadrant IV"],
    hints: [
      "Apply the rule: x: -5 + 7; y: -4 + 2.",
      "(2, -2). For (b): signs (+, -) name which quadrant?",
      "(a) (2, -2); (b) Quadrant IV.",
    ],
    wrongFeedback:
      "Apply the rule to the START point: x: -5 + 7 = 2; y: -4 + 2 = -2, landing at (2, -2). The signs (+, -) put the landing in Quadrant IV.",
    visual: {
      kind: "graph",
      xRange: [-7, 4],
      yRange: [-6, 3],
      xStep: 1,
      yStep: 1,
      points: [{ at: [-5, -4], label: "(-5, -4)", tone: "a" }],
      caption: "The sprite's start, (-5, -4), in Quadrant III. Apply (x + 7, y + 2): the x-coordinate climbs by 7 and the y-coordinate by 2 — then name the quadrant of the landing point from its signs.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - polygon reflection",
    question:
      "A square has vertices (2, 3), (5, 3), (5, 6) and (2, 6). Reflect the square over the y-axis. List all four image vertices in the same order.",
    answer: "(-2, 3); (-5, 3); (-5, 6); (-2, 6)",
    accept: ["(-2, 3), (-5, 3), (-5, 6), (-2, 6)", "(-2,3); (-5,3); (-5,6); (-2,6)", "(-2,3), (-5,3), (-5,6), (-2,6)"],
    hints: [
      "Over the y-axis every x negates and every y stays - do them one vertex at a time, in order.",
      "2 -> -2; 5 -> -5; 5 -> -5; 2 -> -2; the y's (3, 3, 6, 6) are untouched.",
      "(-2, 3), (-5, 3), (-5, 6), (-2, 6) - the square now sits in Quadrant II, congruent to the original.",
    ],
    wrongFeedback:
      "Over the y-axis, every x negates and every y stays: 2 -> -2, 5 -> -5, 5 -> -5, 2 -> -2. Work vertex by vertex in the given order: (-2, 3), (-5, 3), (-5, 6), (-2, 6).",
    visual: {
      kind: "graph",
      xRange: [-7, 7],
      yRange: [-2, 8],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[2, 3], [5, 3], [5, 6], [2, 6]], tone: "a", vertexLabels: ["A", "B", "C", "D"] },
      ],
      caption: "The square ABCD in Quadrant I. Reflecting over the y-axis negates every x-coordinate and leaves every y-coordinate untouched — list the four image vertices in this same order.",
    },
  },
];

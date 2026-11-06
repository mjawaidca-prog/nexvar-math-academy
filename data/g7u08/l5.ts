// Lesson G7U08 L5 - transcribed from curriculum/content/G7U08-L5-rotations-and-describing-transformations.md
import type { PracticeItem } from "../u04";
import type { G7U08LessonData } from "./index";

export const G7U08L5_GOAL =
  "I can rotate points and polygons 90° and 180° about the origin in all four quadrants, and - given a shape and its image - I can describe exactly which transformation (translation, reflection, or rotation) connects them.";

export const G7U08L5_VOCAB = [
  { term: "Rotation", def: "a turn of a shape about a fixed centre through a stated angle and direction." },
  { term: "Centre of rotation", def: "the fixed point the shape turns about. In this lesson: the origin, unless stated." },
  { term: "Clockwise / counterclockwise", def: "clockwise follows the clock hands (top -> right); counterclockwise is the opposite (top -> left). 180° lands the same either way." },
  { term: "Describe a transformation", def: "to name the type AND its details: for a translation, the rule; for a reflection, the mirror line; for a rotation, the centre, angle and direction." },
];

export const G7U08L5_TEACHING: G7U08LessonData["teaching"] = {
  workedExample:
    "Rotate the point (4, 2) by 90° clockwise about the origin. Step 1: The centre is the origin, so the point's offset from the centre is just (4, 2) - exactly the Grade 6 offset setup with centre (0, 0). Step 2: A 90° clockwise turn sends offset (a, b) to (b, -a): (4, 2) -> (2, -4). Step 3: Check with the picture in words: (4, 2) sits right-and-slightly-up; a quarter turn clockwise should put it down-and-slightly-right - (2, -4) fits. A 180° turn sends (a, b) to (-a, -b): (4, 2) -> (-4, -2), the opposite corner. A 90° COUNTERCLOCKWISE turn sends (a, b) to (-b, a): (4, 2) -> (-2, 4). Say it plainly: swap, then negate the right one - 90° CW negates the NEW y (the old y lands untouched as the new x, and the old x lands negated as the new y). For a polygon, turn every vertex by the same rule.",
  selfExplanation: {
    prompt: "A 180° rotation sends (a, b) to (-a, -b) no matter the direction because...",
    choices: [
      "A half turn lands in the same place whichever way you turn",
      "180° is the biggest angle",
      "Because a 180° rotation does not change the point at all",
    ],
    answer: "A half turn lands in the same place whichever way you turn",
  },
  paired: "Rotate (1, 5) 90° clockwise about the origin. -> (5, -1)",
  faded:
    "\"Rotate (-3, 1) by 180°: (-(-3), -(1)) = ( ___, ___ )\" -> (3, -1)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-6, 6],
      xStep: 2,
      yStep: 2,
      points: [
        { at: [4, 2], label: "(4, 2)", tone: "a" },
        { at: [2, -4], label: "(2, -4)", tone: "result" },
      ],
      caption: "The point (4, 2), right and slightly up, and its image (2, -4) after a 90° clockwise turn about the origin: down and slightly right, exactly where a quarter turn clockwise must land. The rule is (a, b) -> (b, -a).",
    },
    paired: {
      kind: "graph",
      xRange: [-3, 7],
      yRange: [-3, 7],
      xStep: 1,
      yStep: 1,
      points: [{ at: [1, 5], label: "(1, 5)", tone: "a" }],
      caption: "The point (1, 5) before the turn. Rotate it 90° clockwise about the origin with the rule (a, b) -> (b, -a): the old y becomes the new x, and the old x becomes the new y, negated.",
    },
  },
};

export const G7U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rotate the point (4, 1) by 90° clockwise about the origin. Write the image.",
    answer: "(1, -4)", accept: ["(1,-4)"],
    hints: [
      "90° CW rule: (a, b) -> (b, -a). Which number becomes the new x?",
      "The old y (1) becomes the new x; the old x (4) becomes the new y, negated: -4.",
      "(1, -4) - right-and-up turned to slightly-right-and-down.",
    ],
    wrongFeedback:
      "90° clockwise: (a, b) -> (b, -a). The old y (1) becomes the new x, and the old x (4) becomes the new y NEGATED: (1, -4). If your new y stayed positive, the negation was dropped.",
    visual: {
      kind: "graph",
      xRange: [-3, 6],
      yRange: [-6, 3],
      xStep: 1,
      yStep: 1,
      points: [{ at: [4, 1], label: "(4, 1)", tone: "a" }],
      caption: "The point (4, 1) before the turn: right and slightly up. A 90° clockwise turn about the origin must land it slightly right and well down — apply (a, b) -> (b, -a) and check the landing quadrant.",
    },
  },
  {
    n: 2, type: "mc",
    question: "Rotating (-2, 3) by 180° about the origin gives:",
    choices: ["(2, -3)", "(3, 2)", "(-3, -2)", "(2, 3)"], answer: "(2, -3)",
    hints: [
      "180°: both coordinates negate, no swap.",
      "-2 -> 2; 3 -> -3. (The third choice is the 90° CCW rule's output - a swap snuck in.)",
      "(2, -3) - the first choice.",
    ],
    wrongFeedback:
      "A half turn negates BOTH coordinates and swaps nothing: -2 -> 2 and 3 -> -3, giving (2, -3). Any answer with the coordinates swapped used a 90° rule by mistake.",
    visual: {
      kind: "graph",
      xRange: [-5, 5],
      yRange: [-5, 5],
      xStep: 1,
      yStep: 1,
      points: [{ at: [-2, 3], label: "(-2, 3)", tone: "a" }],
      caption: "The point (-2, 3) before the turn. A 180° rotation about the origin negates both coordinates and swaps nothing — the image lands in the opposite corner of the plane.",
    },
  },
  {
    n: 3, type: "short",
    question: "Rotate the point (0, 5) by 90° counterclockwise about the origin. Write the image.",
    answer: "(-5, 0)", accept: ["(-5,0)"],
    hints: [
      "90° CCW rule: (a, b) -> (-b, a).",
      "New x = -(old y) = -5; new y = old x = 0. Sanity: straight up, turned counterclockwise, must point straight LEFT.",
      "(-5, 0).",
    ],
    wrongFeedback:
      "90° counterclockwise: (a, b) -> (-b, a). New x = -(old y) = -5; new y = old x = 0. A point straight up, turned counterclockwise, must point straight LEFT: (-5, 0).",
    visual: {
      kind: "graph",
      xRange: [-7, 3],
      yRange: [-3, 7],
      xStep: 1,
      yStep: 1,
      points: [{ at: [0, 5], label: "(0, 5)", tone: "a" }],
      caption: "The point (0, 5), straight up on the y-axis. Turned 90° counterclockwise about the origin, a point pointing straight up must end up pointing straight left — apply (a, b) -> (-b, a).",
    },
  },
  {
    n: 4, type: "short",
    question: "Two points move under one transformation: (2, 3) -> (2, -3) and (5, 1) -> (5, -1). Describe the transformation fully.",
    answer: "A reflection over the x-axis",
    accept: ["Reflection over the x-axis", "Reflection in the x-axis"],
    hints: [
      "Compare the pairs: what stayed, what changed, and how?",
      "Only y changed, by negation - the fingerprint of a mirror. Which axis mirrors up into down?",
      "Reflection over the x-axis.",
    ],
    wrongFeedback:
      "Check BOTH points. Every x stayed and every y flipped its sign while keeping its size: 3 -> -3 and 1 -> -1. A translation adds the SAME amounts to every point - sliding (2, 3) down to (2, -3) is a change of -6, but (5, 1) changed by only -2, so no single slide fits both. That sign-flip on every point is a mirror's fingerprint: a reflection over the x-axis.",
    visual: {
      kind: "graph",
      xRange: [-3, 6],
      yRange: [-5, 5],
      xStep: 1,
      yStep: 1,
      points: [
        { at: [2, 3], label: "(2, 3)", tone: "a" },
        { at: [2, -3], label: "(2, -3)", tone: "b" },
        { at: [5, 1], label: "(5, 1)", tone: "a" },
        { at: [5, -1], label: "(5, -1)", tone: "b" },
      ],
      caption: "Before and after: (2, 3) moved to (2, -3), and (5, 1) moved to (5, -1). In each pair only one coordinate changed, and it changed by negation, not by adding — that is a mirror's fingerprint, and the unchanged x tells you which axis is the mirror.",
    },
  },
  {
    n: 5, type: "short",
    question: "A point moves from (1, 1) to (4, 5). Describe the transformation fully.",
    answer: "A translation of 3 units right and 4 units up - rule (x + 3, y + 4)",
    accept: ["Translation (x + 3, y + 4)", "(x + 3, y + 4)", "3 right, 4 up"],
    hints: [
      "Compute the differences: 4 - 1 and 5 - 1.",
      "x grew by 3, y grew by 4 - a slide adds fixed amounts to both.",
      "Translation (x + 3, y + 4): 3 right, 4 up.",
    ],
    wrongFeedback:
      "Both coordinates GREW by fixed amounts - x by 3, y by 4 - and nothing was negated or swapped. Growth by the same amounts for every point is a slide: a translation, (x + 3, y + 4).",
    visual: {
      kind: "graph",
      xRange: [-2, 6],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      points: [
        { at: [1, 1], label: "(1, 1)", tone: "a" },
        { at: [4, 5], label: "(4, 5)", tone: "b" },
      ],
      caption: "Before and after: (1, 1) moved to (4, 5). Both coordinates grew by fixed amounts — compute the two differences, and a slide that adds fixed amounts is a translation with that rule.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Rotating (5, 0) by 90° clockwise about the origin gives:",
    choices: ["(0, 5)", "(0, -5)", "(-5, 0)", "(5, 0)"], answer: "(0, -5)",
    hints: [
      "The point sits on the positive x-axis. A clockwise quarter turn swings it to which axis?",
      "Clockwise from east points south: the negative y-axis. Rule check: (a, b) -> (b, -a) = (0, -5). (The first choice is the counterclockwise landing.)",
      "(0, -5) - the second choice.",
    ],
    wrongFeedback:
      "Anchor it physically: clockwise follows the clock hands - from the top, clockwise heads RIGHT (east), then down. Counterclockwise from the top heads LEFT. When in doubt, test the rule on (1, 0) or (0, 1) first.",
    visual: {
      kind: "graph",
      xRange: [-3, 7],
      yRange: [-6, 3],
      xStep: 1,
      yStep: 1,
      points: [{ at: [5, 0], label: "(5, 0)", tone: "a" }],
      caption: "The point (5, 0), on the positive x-axis — pointing east. A 90° clockwise turn swings east to south: the image sits on the negative y-axis. The rule check is (a, b) -> (b, -a).",
    },
  },
  {
    n: 7, type: "short",
    question:
      "A triangle has vertices (1, 0), (3, 0), (1, 2). Rotate it 180° about the origin. List the three image vertices in the same order.",
    answer: "(-1, 0); (-3, 0); (-1, -2)",
    accept: ["(-1, 0), (-3, 0), (-1, -2)", "(-1,0); (-3,0); (-1,-2)", "(-1,0), (-3,0), (-1,-2)"],
    hints: [
      "180° rule: negate both coordinates of every vertex - no swaps.",
      "(1, 0) -> (-1, 0); (3, 0) -> (-3, 0); (1, 2) -> (-1, -2).",
      "(-1, 0), (-3, 0), (-1, -2) - the triangle now sits in Quadrant III, upside down, congruent.",
    ],
    wrongFeedback:
      "180° about the origin: negate BOTH coordinates of EVERY vertex, with no swaps: (1, 0) -> (-1, 0), (3, 0) -> (-3, 0), (1, 2) -> (-1, -2).",
    visual: {
      kind: "graph",
      xRange: [-5, 5],
      yRange: [-4, 4],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[1, 0], [3, 0], [1, 2]], tone: "a", vertexLabels: ["A", "B", "C"] },
      ],
      caption: "The triangle ABC before the turn. A 180° rotation about the origin negates both coordinates of every vertex, in this order — the image triangle lands upside down in Quadrant III, congruent to this one.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rotating (3, 4) by 90° clockwise about the origin, Zoe writes the image as (4, 3) and says: \"A quarter turn just swaps the coordinates.\" Find Zoe's mistake and write the correct image.",
    answer:
      "(4, -3) - a swap alone is a flip over a diagonal line, not a rotation. A 90° clockwise rotation sends (a, b) to (b, -a) - the swap happens AND the new y is negated. (Check: (3, 4) is up-and-right; a clockwise quarter turn must land down-and-right - positive x, NEGATIVE y. Zoe's (4, 3) stayed in Quadrant I, which no clockwise turn from (3, 4) can do.)",
    accept: ["(4, -3)", "(4,-3)"],
    hints: [
      "Zoe's image is still in Quadrant I. Should a clockwise quarter turn from Quadrant I stay in Quadrant I?",
      "Clockwise from up-right lands down-right: y must be negative. The rule (a, b) -> (b, -a) supplies the missing negation.",
      "Correct image: (4, -3).",
    ],
    wrongFeedback:
      "A bare swap is a flip over a diagonal, not a turn. A 90° rotation swaps AND negates: clockwise, (a, b) -> (b, -a); counterclockwise, (a, b) -> (-b, a). Check the quadrant your answer lands in - a clockwise turn from Quadrant I must leave Quadrant I.",
    visual: {
      kind: "graph",
      xRange: [-3, 6],
      yRange: [-3, 6],
      xStep: 1,
      yStep: 1,
      points: [{ at: [3, 4], label: "(3, 4)", tone: "a" }],
      caption: "Zoe's starting point (3, 4), up and right in Quadrant I. A clockwise quarter turn about the origin cannot stay in Quadrant I — it must land down and right, with a negative y. Zoe's claimed image is deliberately not drawn.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "A designer's motif has a key point at (-1, 6). For the next panel of the pattern, the motif is rotated 90° counterclockwise about the origin. Where does the key point land?",
    answer: "(-6, -1)", accept: ["(-6,-1)"],
    hints: [
      "90° CCW rule: (a, b) -> (-b, a).",
      "New x = -(old y) = -6; new y = old x = -1.",
      "(-6, -1) - the point swung from top-left to bottom-left, as a counterclockwise turn demands.",
    ],
    wrongFeedback:
      "90° counterclockwise: (a, b) -> (-b, a). New x = -(old y) = -6; new y = old x = -1, giving (-6, -1). That is the clockwise rule's mirror image - check the direction word before applying a rule.",
    visual: {
      kind: "graph",
      xRange: [-3, 3],
      yRange: [-3, 8],
      xStep: 1,
      yStep: 1,
      points: [{ at: [-1, 6], label: "(-1, 6)", tone: "a" }],
      caption: "The motif's key point (-1, 6), top left. Rotate it 90° counterclockwise about the origin with (a, b) -> (-b, a): the new x is the negated old y, and the new y is the old x.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - describe a polygon's transformation",
    question:
      "A triangle has vertices (2, 1), (4, 1), (2, 3). Its image has vertices (-2, 1), (-4, 1), (-2, 3), in the same order. Describe the transformation fully.",
    answer: "A reflection over the y-axis",
    accept: ["Reflection over the y-axis", "Reflection in the y-axis"],
    hints: [
      "Compare vertex by vertex: which coordinate changed, and how - added amount, or negation?",
      "x's negated exactly; y's identical. A translation cannot negate; a rotation would disturb y as well.",
      "Reflection over the y-axis.",
    ],
    wrongFeedback:
      "Compare the vertices one by one: every x negated exactly and every y unchanged. A translation adds - it can never negate - and a rotation would move the y-values too. That fingerprint is a reflection over the y-axis.",
    visual: {
      kind: "graph",
      xRange: [-6, 6],
      yRange: [-2, 5],
      xStep: 1,
      yStep: 1,
      polygons: [
        { points: [[2, 1], [4, 1], [2, 3]], tone: "a", vertexLabels: ["A", "B", "C"] },
        { points: [[-2, 1], [-4, 1], [-2, 3]], tone: "b", vertexLabels: ["A'", "B'", "C'"] },
      ],
      caption: "The triangle ABC and its image A'B'C', vertex by vertex in the same order. Compare each pair: every x-coordinate negated exactly, every y-coordinate identical — name the transformation that does precisely that, and name its mirror line.",
    },
  },
];

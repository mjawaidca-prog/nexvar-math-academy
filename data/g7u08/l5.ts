// Lesson G7U08 L5 - transcribed from curriculum/content/G7U08-L5-rotations-and-describing-transformations.md
import type { PracticeItem } from "../u04";

export const G7U08L5_GOAL =
  "I can rotate points and polygons 90° and 180° about the origin in all four quadrants, and - given a shape and its image - I can describe exactly which transformation (translation, reflection, or rotation) connects them.";

export const G7U08L5_VOCAB = [
  { term: "Rotation", def: "a turn of a shape about a fixed centre through a stated angle and direction." },
  { term: "Centre of rotation", def: "the fixed point the shape turns about. In this lesson: the origin, unless stated." },
  { term: "Clockwise / counterclockwise", def: "clockwise follows the clock hands (top -> right); counterclockwise is the opposite (top -> left). 180° lands the same either way." },
  { term: "Describe a transformation", def: "to name the type AND its details: for a translation, the rule; for a reflection, the mirror line; for a rotation, the centre, angle and direction." },
];

export const G7U08L5_TEACHING = {
  workedExample:
    "Rotate the point (4, 2) by 90° clockwise about the origin. Step 1: The centre is the origin, so the point's offset from the centre is just (4, 2) - exactly the Grade 6 offset setup with centre (0, 0). Step 2: A 90° clockwise turn sends offset (a, b) to (b, -a): (4, 2) -> (2, -4). Step 3: Check with the picture in words: (4, 2) sits right-and-slightly-up; a quarter turn clockwise should put it down-and-slightly-right - (2, -4) fits. A 180° turn sends (a, b) to (-a, -b): (4, 2) -> (-4, -2), the opposite corner. A 90° COUNTERCLOCKWISE turn sends (a, b) to (-b, a): (4, 2) -> (-2, 4). Say it plainly: swap, then negate the right one - 90° CW negates the NEW y (the old x lands untouched as the new x, the old y lands negated as the new y). For a polygon, turn every vertex by the same rule.",
  selfExplanation: {
    prompt: "A 180° rotation sends (a, b) to (-a, -b) no matter the direction because...",
    choices: [
      "A half turn lands in the same place whichever way you turn",
      "180° is the biggest angle",
    ],
    answer: "A half turn lands in the same place whichever way you turn",
  },
  paired: "Rotate (1, 5) 90° clockwise about the origin. -> (5, -1)",
  faded:
    "\"Rotate (-3, 1) by 180°: (-(-3), -(1)) = ( ___, ___ )\" -> (3, -1)",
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
  },
  {
    n: 4, type: "short",
    question: "A point moves from (2, 3) to (2, -3). Describe the transformation fully.",
    answer: "A reflection over the x-axis",
    accept: ["Reflection over the x-axis", "Reflection in the x-axis"],
    hints: [
      "Compare the pairs: what stayed, what changed, and how?",
      "Only y changed, by negation - the fingerprint of a mirror. Which axis mirrors up into down?",
      "Reflection over the x-axis.",
    ],
    wrongFeedback:
      "Translations ADD the same amounts; they never negate. If a coordinate's SIGN flipped while its size stayed, that is a mirror's fingerprint, not a slide.",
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
  },
];

// Lesson USGEOU01 L1 - CCSS HSG-CO.A.1, HSG-CO.A.2, HSG-CO.A.4, HSG-CO.A.5 (rigid motions)
import type { PracticeItem } from "../u04";
import type { USGEOU01LessonData } from "./index";

export const USGEOU01L1_GOAL =
  "I can use the precise definitions of angle, circle, parallel lines, perpendicular lines and line segment, describe translations, reflections and rotations as functions that take points to points, apply their coordinate rules, and specify a sequence of transformations that carries one figure onto another.";

export const USGEOU01L1_VOCAB = [
  { term: "Rigid motion", def: "a transformation that preserves distances and angle measures, so the image is congruent to the original figure. Translations, reflections and rotations are rigid motions." },
  { term: "Translation", def: "a transformation that slides every point of a figure the same distance in the same direction. On coordinates it has the form (x, y) -> (x + a, y + b)." },
  { term: "Reflection", def: "a transformation that flips a figure over a line, called the line of reflection, so each point and its image are the same distance from that line." },
  { term: "Rotation", def: "a transformation that turns a figure about a fixed point, called the center of rotation, through a given angle and direction." },
];

export const USGEOU01L1_TEACHING: USGEOU01LessonData["teaching"] = {
  workedExample:
    "Precise definitions first. An angle is formed by two rays that share a common endpoint. A circle is the set of all points in a plane that are the same distance from a given point, its center. Parallel lines are two lines in the same plane that never meet. Perpendicular lines are two lines that meet to form a right angle. A line segment is a part of a line with two endpoints. A transformation is a function that takes points to points: each input point has exactly one output point, called its image. The coordinate rules used in this lesson are: translation (x, y) -> (x + 3, y - 2); reflection over the x-axis (x, y) -> (x, -y); reflection over the y-axis (x, y) -> (-x, y); rotation of 90 degrees counterclockwise about the origin (x, y) -> (-y, x); rotation of 180 degrees about the origin (x, y) -> (-x, -y); rotation of 90 degrees clockwise about the origin (x, y) -> (y, -x). Worked example: triangle ABC has A(1, 2), B(4, 2) and C(1, 5). Step 1 (translate by (x, y) -> (x + 3, y - 2)): A(1, 2) -> (4, 0), B(4, 2) -> (7, 0), C(1, 5) -> (4, 3). Step 2 (reflect the result over the x-axis, (x, y) -> (x, -y)): (4, 0) -> (4, 0), (7, 0) -> (7, 0), (4, 3) -> (4, -3). The final triangle has vertices (4, 0), (7, 0) and (4, -3). The two vertices on the x-axis stayed in place under the reflection because every point on the line of reflection maps to itself.",
  selfExplanation: {
    prompt: "In the worked example, the vertex (4, 0) did not move during the reflection because...",
    choices: [
      "Reflections never move any point",
      "It lies on the line of reflection",
      "The x-coordinate of every point is doubled and then halved again during a reflection over the x-axis",
    ],
    answer: "It lies on the line of reflection",
  },
  paired:
    "Triangle DEF has D(0, 1), E(3, 1) and F(0, 4). First translate it by (x, y) -> (x + 2, y + 1), then reflect the result over the y-axis. What are the final vertices? -> After the translation: D(2, 2), E(5, 2), F(2, 5). After the reflection over the y-axis, (x, y) -> (-x, y): D(-2, 2), E(-5, 2), F(-2, 5).",
  faded:
    "\"Rotate the point (5, 3) by 90 degrees counterclockwise about the origin, using (x, y) -> (-y, x): the image is (___ , 5)\" -> -3",
};

export const USGEOU01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Translate the point (2, 5) using the rule (x, y) -> (x + 3, y - 2). What is the image?",
    answer: "(5, 3)", accept: ["5, 3", "(5,3)"],
    hints: [
      "A translation rule tells you how each coordinate changes.",
      "Add 3 to the x-coordinate and subtract 2 from the y-coordinate.",
      "Compute: x is 2 + 3 and y is 5 - 2.",
    ],
    wrongFeedback:
      "Apply the rule to each coordinate separately: x becomes 2 + 3 = 5 and y becomes 5 - 2 = 3, giving (5, 3). Swapping the changes, or adding to both coordinates, misreads the rule.",
  },
  {
    n: 2, type: "mc",
    question: "What is the image of the point (3, 4) after a reflection over the x-axis?",
    choices: ["(3, -4)", "(-3, 4)", "(-3, -4)", "(4, 3)"], answer: "(3, -4)",
    hints: [
      "Reflection over the x-axis uses the rule (x, y) -> (x, -y).",
      "The x-coordinate stays the same; the sign of the y-coordinate flips.",
      "Keep 3 as it is and change 4 to its opposite.",
    ],
    wrongFeedback:
      "Reflection over the x-axis keeps x and negates y: (3, 4) -> (3, -4). Negating x instead is the rule for the y-axis, and swapping the coordinates is not a reflection rule at all.",
  },
  {
    n: 3, type: "short",
    question: "Rotate the point (2, 1) by 90 degrees counterclockwise about the origin. What is the image?",
    answer: "(-1, 2)", accept: ["-1, 2", "(-1,2)"],
    hints: [
      "Use the rule for a 90 degree counterclockwise rotation about the origin: (x, y) -> (-y, x).",
      "The new x-coordinate is the opposite of the old y-coordinate.",
      "Compute: the new point is (-1, ... ) with y equal to the old x.",
    ],
    wrongFeedback:
      "The rule (x, y) -> (-y, x) gives (2, 1) -> (-1, 2). The answer (1, -2) comes from the clockwise rule (x, y) -> (y, -x) - the direction of the rotation matters.",
  },
  {
    n: 4, type: "short",
    question: "Reflect the point (-2, 6) over the y-axis. What is the image?",
    answer: "(2, 6)", accept: ["2, 6", "(2,6)"],
    hints: [
      "Reflection over the y-axis uses the rule (x, y) -> (-x, y).",
      "The y-coordinate stays the same; the sign of the x-coordinate flips.",
      "Change -2 to its opposite and keep 6.",
    ],
    wrongFeedback:
      "Reflection over the y-axis negates x only: (-2, 6) -> (2, 6). Negating y instead would be a reflection over the x-axis.",
  },
  {
    n: 5, type: "mc",
    question: "Which of these transformations is a rigid motion?",
    choices: ["A dilation with scale factor 2", "A translation 5 units to the right", "A stretch that doubles only the x-coordinates", "A projection that flattens a figure onto a line"], answer: "A translation 5 units to the right",
    hints: [
      "A rigid motion preserves distances and angle measures.",
      "Any transformation that changes lengths is not rigid.",
      "Pick the choice that moves the figure without changing its size or shape.",
    ],
    wrongFeedback:
      "A translation slides a figure without changing any distance, so it is a rigid motion. A dilation with scale factor 2 doubles every length, a one-direction stretch changes lengths, and a projection collapses the figure - none of those preserve distance.",
  },
  {
    n: 6, type: "short",
    question: "Start with the point (0, 3). First reflect it over the x-axis, then translate the result using (x, y) -> (x + 1, y + 4). What is the final point?",
    answer: "(1, 1)", accept: ["1, 1", "(1,1)"],
    hints: [
      "Do the transformations one at a time, in the order given.",
      "Reflecting (0, 3) over the x-axis gives (0, -3).",
      "Now add 1 to x and 4 to y in (0, -3).",
    ],
    wrongFeedback:
      "Step 1: (0, 3) reflected over the x-axis is (0, -3). Step 2: translating gives (0 + 1, -3 + 4) = (1, 1). Doing the translation first, or forgetting to negate y in the reflection, gives a different point - order and rule both matter.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement uses the precise definition of a circle?",
    choices: ["A circle is a round shape with no corners", "A circle is the set of all points in a plane that are the same distance from a given point", "A circle is any closed curve that looks like a ring", "A circle is a shape whose points are all different distances from its center"], answer: "A circle is the set of all points in a plane that are the same distance from a given point",
    hints: [
      "A precise definition states the exact condition every point must satisfy.",
      "Descriptions like round or ring-shaped are informal, not definitions.",
      "Pick the choice built on distance from the center.",
    ],
    wrongFeedback:
      "By definition, a circle is the set of all points in a plane at the same distance (the radius) from a given point (the center). Round and ring-shaped are descriptions, not definitions, and the last choice states the opposite of the definition.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jordan says: \"Rotating the point (5, 2) by 90 degrees counterclockwise about the origin gives (2, -5).\" Find Jordan's mistake: what is the correct image?",
    answer: "(-2, 5)", accept: ["-2, 5", "(-2,5)", "Jordan used the clockwise rule. Counterclockwise uses (x, y) -> (-y, x), so (5, 2) -> (-2, 5)."],
    hints: [
      "Check which rotation rule Jordan's answer follows.",
      "(2, -5) is the rule (x, y) -> (y, -x), which is the clockwise rule.",
      "Apply the counterclockwise rule (x, y) -> (-y, x) to (5, 2).",
    ],
    wrongFeedback:
      "Jordan used the clockwise rule (x, y) -> (y, -x). A 90 degree counterclockwise rotation uses (x, y) -> (-y, x), so (5, 2) -> (-2, 5). The two directions give different images, so the direction in the problem cannot be ignored.",
  },
  {
    n: 9, type: "mc",
    question: "A single transformation carries the point (2, 2) onto the point (2, -2), and carries (5, 1) onto (5, -1). Which transformation is it?",
    choices: ["A translation using (x, y) -> (x, y - 4)", "A reflection over the x-axis", "A rotation of 180 degrees about the origin", "A reflection over the y-axis"], answer: "A reflection over the x-axis",
    hints: [
      "Compare each point with its image: what stayed the same, and what changed?",
      "In both pairs the x-coordinate is unchanged and the y-coordinate is negated.",
      "Match that pattern to one of the coordinate rules from this lesson.",
    ],
    wrongFeedback:
      "Both images keep x and negate y, which is exactly the rule (x, y) -> (x, -y) for a reflection over the x-axis. A translation by (x, y - 4) would send (2, 2) to (2, -2) but (5, 1) to (5, -3), not (5, -1), so it fails the second pair.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Translate the point (-1, 4) using (x, y) -> (x + 5, y - 3). (b) Rotate the result of part (a) by 180 degrees about the origin. Give both points.",
    answer: "(a) (4, 1) (b) (-4, -1)", accept: ["(4,1); (-4,-1)", "4, 1 and -4, -1"],
    hints: [
      "For (a): add 5 to x and subtract 3 from y. For (b): use (x, y) -> (-x, -y) on the part (a) result.",
      "(a) -1 + 5 = 4 and 4 - 3 = 1. (b) Negate both coordinates of (4, 1).",
      "Write both points: (a) the translated point; (b) that point rotated 180 degrees.",
    ],
    wrongFeedback:
      "Part (a): (-1 + 5, 4 - 3) = (4, 1). Part (b): a 180 degree rotation about the origin negates both coordinates, so (4, 1) -> (-4, -1). Rotating the original point instead of the part (a) result is the common slip here.",
  },
];

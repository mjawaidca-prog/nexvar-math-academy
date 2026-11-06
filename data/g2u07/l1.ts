// Lesson G2U07 L1 - transcribed from curriculum/content/G2U07-shapes-attributes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U07L1_GOAL =
  "I can count and name the sides and vertices of 2D shapes.";

export const G2U07L1_VOCAB = [
  { term: "Side", def: "one straight edge of a flat (2D) shape." },
  { term: "Vertex", def: "a corner where 2 sides meet. (More than 1: vertices.)" },
  { term: "Face", def: "one flat surface of a solid (3D) shape." },
  { term: "Surface", def: "any outside part of a solid: flat faces and curved parts are all surfaces." },
];

export const G2U07L1_TEACHING = {
  workedExample:
    "Count the sides and vertices of a pentagon. Step 1: Trace each straight side and count: 1, 2, 3, 4, 5 - 5 sides. Step 2: Touch each corner where 2 sides meet: 1, 2, 3, 4, 5 - 5 vertices. Step 3: A pentagon has 5 sides and 5 vertices. Flat shapes with straight sides have the same count of sides and vertices.",
  selfExplanation: {
    prompt: "A vertex is:",
    choices: [
      "a flat side",
      "a corner where 2 sides meet",
      "a curved part",
    ],
    answer: "a corner where 2 sides meet",
  },
  paired: "How many sides and vertices does a triangle have? -> 3 sides, 3 vertices",
  faded:
    "\"A hexagon has ___ sides and ___ vertices.\" -> 6; 6",
  visuals: {
    workedExample: { kind: "polygons", shapes: [{ preset: "regularPentagon", vertexDots: true, label: "pentagon" }], caption: "Trace and count: 5 sides. Touch each corner (the dots): 5 vertices. A pentagon has 5 sides and 5 vertices." } satisfies VisualSpec,
    paired: { kind: "polygons", shapes: [{ preset: "equilateralTriangle", vertexDots: true, label: "triangle" }], caption: "A triangle: 3 sides, 3 vertices." } satisfies VisualSpec,
  },
};

export const G2U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many sides does a triangle have?",
    answer: "3 sides", accept: ["3"],
    hints: [
      "A side is one straight edge. How many straight edges make a triangle?",
      "Draw it in the air: go up, go across, come back down.",
      "You traced ___ straight sides.",
    ],
    wrongFeedback:
      "Trace the triangle: up, across, down - count each straight side. A triangle has 3 sides.",
  },
  {
    n: 2, type: "short",
    question: "How many vertices does a square have?",
    answer: "4 vertices", accept: ["4"],
    hints: [
      "What is a vertex on a shape?",
      "Touch each corner of a square in your mind: top, side, bottom, side.",
      "A square has ___ corners, so it has ___ vertices.",
    ],
    wrongFeedback:
      "A vertex is a corner. Count the square's corners: 4 corners, so 4 vertices.",
  },
  {
    n: 3, type: "mc",
    question: "Which shape has 0 vertices?",
    choices: ["triangle", "circle", "square"], answer: "circle",
    hints: [
      "Which of these shapes has no corners at all?",
      "A triangle has 3 corners and a square has 4. The round shape has none.",
      "The shape with 0 vertices is the ___.",
    ],
    wrongFeedback:
      "A circle is round with no corners. Corners are vertices, so a circle has 0 vertices.",
  },
  {
    n: 4, type: "short",
    question: "How many sides does a hexagon have?",
    answer: "6 sides", accept: ["6"],
    visual: { kind: "polygons", shapes: [{ preset: "regularHexagon", vertexDots: true, label: "hexagon" }], caption: "Count the sides of the hexagon: 6." },
    hints: [
      "\"Hexa\" shapes are counted by their straight sides.",
      "Count around the shape slowly: 1, 2, 3, 4, 5, and one more.",
      "A hexagon has ___ sides.",
    ],
    wrongFeedback:
      "Count the straight sides of a hexagon one by one: 1, 2, 3, 4, 5, 6 sides.",
  },
  {
    n: 5, type: "short",
    question: "Jo draws a shape. It has 5 sides and 5 vertices. What shape did Jo draw?",
    answer: "A pentagon", accept: ["pentagon", "Pentagon"],
    hints: [
      "Which shape's name matches the counts 5 and 5? Think of the shapes you have counted: triangle 3, square 4, then…",
      "Triangle is 3 and 3; square is 4 and 4; the 5 and 5 shape is next.",
      "Jo drew a ___.",
    ],
    wrongFeedback:
      "Match the counts to a shape: 5 sides and 5 vertices is the pentagon's fact pair.",
  },
  {
    n: 6, type: "short",
    question: "How many faces does a cube have?",
    answer: "6 faces", accept: ["6"],
    hints: [
      "A face is one flat side of a solid.",
      "Count a cube's faces: 1 on top, 1 on the bottom, and 4 around.",
      "1 + 1 + 4 = ___ faces.",
    ],
    wrongFeedback:
      "Turn the cube and count: top, bottom, and 4 faces around the sides - 6 faces in all.",
  },
  {
    n: 7, type: "mc",
    question: "A cylinder's flat faces are shaped like:",
    choices: ["squares", "circles", "triangles"], answer: "circles",
    hints: [
      "Picture a can of soup. What shape is its top?",
      "The top is flat and round. Round flat shapes are circles.",
      "A cylinder's flat faces are ___.",
    ],
    wrongFeedback:
      "Look at the top and bottom of a can: both flat faces are round - circles.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rex says: \"A triangle has 4 vertices.\" Is Rex right?",
    answer: "No", accept: ["No. A triangle has 3 vertices", "3 vertices", "No - 3 vertices", "No, 3 vertices"],
    visual: { kind: "polygons", shapes: [{ preset: "equilateralTriangle", vertexDots: true }], caption: "Count the corners where 2 sides meet: a triangle has 3 vertices — not 4, Rex." },
    hints: [
      "Rex says 4. Count a triangle's corners yourself.",
      "Corners: one at the top, two at the bottom - that is all.",
      "Rex is wrong: a triangle has ___ vertices.",
    ],
    wrongFeedback:
      "Count the triangle's corners: 3 corners where sides meet. Vertices match the sides on a triangle: 3 and 3.",
  },
  {
    n: 9, type: "short",
    question: "Tom holds a can and a ball. Which one has flat faces: the can or the ball?",
    answer: "The can (cylinder)", accept: ["the can", "can", "cylinder"],
    hints: [
      "Which solid can stamp a flat print: the can or the ball?",
      "A ball is 1 curved surface with nothing flat. A can has flat ends.",
      "The solid with flat faces is the ___.",
    ],
    wrongFeedback:
      "A ball (sphere) is all curved - it has no flat faces. A can (cylinder) has 2 flat faces.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A shape has 4 sides and 4 vertices. All 4 sides are the same length, and all 4 corners are square corners. What shape is it?",
    answer: "A square", accept: ["square", "Square"],
    visual: { kind: "polygons", shapes: [{ preset: "square", vertexDots: true, equalSideGroups: [[0, 1, 2, 3]], label: "square" }], caption: "4 sides, 4 vertices, and every side the same length (the tick marks): a square." },
    hints: [
      "Which 2 shapes have 4 sides and 4 vertices?",
      "A rectangle's corners are square corners too, but its sides can come in 2 lengths. Here the corners are square AND all 4 sides match.",
      "Square corners AND 4 equal sides make a ___.",
    ],
    wrongFeedback:
      "4 sides and 4 vertices could be a square or a rectangle — a square is a special rectangle. Square corners AND all sides the same length make it a square.",
  },
];

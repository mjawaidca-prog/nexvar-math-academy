// Lesson G2U07 L3 - transcribed from curriculum/content/G2U07-shapes-attributes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U07L3_GOAL =
  "I can name the 2D shapes that make the faces of 3D shapes.";

export const G2U07L3_VOCAB = [
  { term: "Solid shape", def: "a 3D shape you can hold, like a cube or a can." },
  { term: "Face", def: "one flat surface of a solid shape." },
  { term: "Flat face", def: "a face that can lie flat or stamp a print on paper." },
  { term: "Curved surface", def: "a surface that bends or rolls; it is not a face." },
];

export const G2U07L3_TEACHING = {
  workedExample:
    "What 2D shapes are the faces of a cube? Step 1: Pick one face. It is flat, and it has 4 sides, all the same length. Step 2: A flat shape with 4 equal sides and 4 square corners is a square. Step 3: Turn the cube any way you like - every face is the same: a cube has 6 faces, and all of them are squares. A box (rectangular prism) is the cube's cousin: 6 faces, and they are rectangles.",
  selfExplanation: {
    prompt: "Every face of a cube is a square because:",
    choices: [
      "each face is flat",
      "each face has 4 equal sides and 4 square corners",
      "the cube has 6 faces",
    ],
    answer: "each face has 4 equal sides and 4 square corners",
  },
  paired: "What 2D shape are the faces of a box (rectangular prism)? -> Rectangles",
  faded:
    "\"A cube has ___ faces, and each face is a ___.\" -> 6; square",
};

export const G2U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A cube is turned over and over. How many square faces does it have in all?",
    answer: "6 faces", accept: ["6"],
    hints: [
      "Turn the cube in your mind and count every face: top, bottom, and the faces around.",
      "Every face of a cube is a square. Count them: 1 on top, 1 on the bottom, and 4 around.",
      "A cube has ___ square faces in all.",
    ],
    wrongFeedback:
      "Turn the cube and count: top, bottom, and 4 faces around - 6 faces in all, and every one is a square.",
  },
  {
    n: 2, type: "short",
    question: "The long flat faces of a box have 4 sides, with the long sides longer than the short sides. What 2D shape are they?",
    answer: "Rectangles", accept: ["rectangle", "Rectangle"],
    hints: [
      "A box is like a long cube. What shape are its long flat faces?",
      "The faces have 4 sides, with the long sides longer than the short sides.",
      "The faces of a box are ___.",
    ],
    wrongFeedback:
      "A box (rectangular prism) has long flat faces. Their 2D shape is the rectangle.",
  },
  {
    n: 3, type: "mc",
    question: "The flat face of a cone is a:",
    choices: ["square", "triangle", "circle"], answer: "circle",
    hints: [
      "Which part of a cone is flat?",
      "The bottom. Stamp the bottom in your mind: is the print round or cornered?",
      "A cone's flat face is a ___.",
    ],
    wrongFeedback:
      "Stand a cone on its bottom and stamp it: the print is round. A cone's flat face is a circle.",
  },
  {
    n: 4, type: "short",
    question: "How many triangle faces does a square pyramid have?",
    answer: "4 triangle faces", accept: ["4"],
    hints: [
      "A square pyramid has 2 kinds of faces. Which kind leans on the sides?",
      "Count around the point: 1, 2, 3, 4 slanted faces.",
      "The pyramid has ___ triangle faces.",
    ],
    wrongFeedback:
      "Count the sides of the pyramid: 4 slanted faces meet at the point, and each one is a triangle.",
  },
  {
    n: 5, type: "short",
    question: "Lee presses 1 face of a cube into clay. What shape is the print in the clay?",
    answer: "A square", accept: ["square", "Square"],
    visual: { kind: "polygons", shapes: [{ preset: "square", label: "the print" }], caption: "Lee presses one face of the cube into clay. The print the face leaves is a square." },
    hints: [
      "A print copies the shape of the face pressed into the clay.",
      "A cube face has 4 equal sides. Name that 2D shape.",
      "The print in the clay is a ___.",
    ],
    wrongFeedback:
      "A cube's face stamps its own shape into the clay. A cube face is a square, so the print is a square.",
  },
  {
    n: 6, type: "short",
    question: "A cylinder has 2 flat faces. What shape are the flat faces?",
    answer: "Circles", accept: ["circle", "Circle"],
    hints: [
      "Find the flat parts of a cylinder: where are they?",
      "The two ends. Each end is flat and round.",
      "A cylinder's flat faces are ___.",
    ],
    wrongFeedback:
      "Look at the two ends of a can: each end is flat and round - a circle.",
  },
  {
    n: 7, type: "mc",
    question: "Which solid has all faces as squares?",
    choices: ["cylinder", "cube", "cone"], answer: "cube",
    hints: [
      "Which solid is made of only one kind of face?",
      "The cylinder has circles; the cone has a circle. The cube has only squares.",
      "The solid with all square faces is the ___.",
    ],
    wrongFeedback:
      "Only the cube is built from nothing but square faces. The cylinder and cone have circle faces and curved surfaces.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sue says: \"The flat faces of a cylinder are rectangles.\" Is Sue right?",
    answer: "No", accept: ["No. Its flat faces are circles", "circles", "No - circles", "No, circles"],
    hints: [
      "Sue says rectangles. Stamp a cylinder's end: what print do you get?",
      "The print is round. Rectangles have corners; this print has none.",
      "Sue is wrong: a cylinder's flat faces are ___.",
    ],
    wrongFeedback:
      "Sue is thinking of the curved part unrolled. The flat faces - the two ends - stamp circles, not rectangles.",
  },
  {
    n: 9, type: "short",
    question: "A pyramid toy has 1 square face and 4 triangle faces. How many faces does it have in all?",
    answer: "5 faces", accept: ["5"],
    hints: [
      "The toy's faces come in 2 kinds. How many of each kind?",
      "Add them: 1 square face and 4 triangle faces.",
      "1 + 4 = ___ faces in all.",
    ],
    wrongFeedback:
      "Add the face counts: 1 square face + 4 triangle faces = 5 faces in all.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "You trace around the bottom of a can. What 2D shape do you draw?",
    answer: "A circle", accept: ["circle", "Circle"],
    visual: { kind: "circle", circumferenceLabel: "the trace of the can's bottom", caption: "Trace all the way around the bottom of the can: the line closes into a circle." },
    hints: [
      "The bottom of a can is one of its faces. Is that face flat or curved?",
      "It is flat and round. Tracing copies that shape.",
      "You draw a ___.",
    ],
    wrongFeedback:
      "The bottom of a can is its flat face. Tracing a flat round face draws a circle.",
  },
];

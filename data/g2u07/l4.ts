// Lesson G2U07 L4 - transcribed from curriculum/content/G2U07-shapes-attributes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U07L4_GOAL =
  "I can follow spoken instructions to build a picture with shapes.";

export const G2U07L4_VOCAB = [
  { term: "Build", def: "to put shapes together to make a picture or a new shape." },
  { term: "Instruction", def: "words that tell you what to make and where each shape goes." },
  { term: "On top of", def: "sitting above and touching." },
  { term: "Beside", def: "next to, at the side of." },
];

export const G2U07L4_TEACHING = {
  workedExample:
    "Build a house picture from shapes. Step 1: Start with the walls: place a square. Step 2: Add the roof: place a triangle on top of the square. Step 3: The picture is a composition - one picture made of 2 shapes: a square and a triangle. Shapes can be parts of bigger pictures and designs.",
  selfExplanation: {
    prompt: "The house picture is a composition because:",
    choices: [
      "it is made of more than 1 shape put together",
      "it has a roof",
      "it looks like a house",
    ],
    answer: "it is made of more than 1 shape put together",
  },
  paired: "A snowman picture is made of 2 circles: a big circle and a small circle on top of it. How many shapes make the snowman? -> 2 shapes",
  faded:
    "\"A rocket picture: 1 rectangle, with 1 triangle on top. The picture uses ___ shapes in all.\" -> 2",
  visuals: {
    workedExample: { kind: "polygons", shapes: [{ preset: "housePentagon", label: "a house picture" }], caption: "The house picture is a composition: a square for the walls, with a triangle joined on top for the roof — 2 shapes in all." } satisfies VisualSpec,
  },
};

export const G2U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A boat picture is a rectangle with a triangle on top for a sail. How many shapes make the picture?",
    answer: "2 shapes", accept: ["2"],
    hints: [
      "What shapes were used to build the boat?",
      "Count them: a rectangle for the boat, a triangle for the sail.",
      "The picture is made of ___ shapes.",
    ],
    wrongFeedback:
      "Count the shapes used: 1 rectangle and 1 triangle. The picture is built from 2 shapes.",
  },
  {
    n: 2, type: "short",
    question: "Put a triangle beside a rectangle. The triangle is on the left. Which shape is on the right?",
    answer: "The rectangle", accept: ["rectangle", "Rectangle"],
    hints: [
      "\"Beside\" puts shapes side by side. Which side did the triangle take?",
      "The triangle is on the left. The other shape takes the other side.",
      "On the right is the ___.",
    ],
    wrongFeedback:
      "Beside means side by side. The triangle took the left side, so the rectangle is on the right.",
  },
  {
    n: 3, type: "mc",
    question: "Instruction: \"Draw a triangle on top of a rectangle.\" Which description matches the instruction?",
    choices: ["A rectangle with a circle on top", "A rectangle with a triangle on top", "A triangle under a rectangle"], answer: "A rectangle with a triangle on top",
    hints: [
      "Say the instruction slowly: which shape, and where?",
      "A has a circle - wrong shape. C puts the triangle under - wrong place.",
      "The picture that matches every word is ___.",
    ],
    wrongFeedback:
      "Check the instruction word by word: triangle (B has it), on top (B has it). A has the wrong shape; C has the wrong place.",
  },
  {
    n: 4, type: "short",
    question: "A design uses 3 squares in a row and 1 triangle on top. How many shapes in all?",
    answer: "4 shapes", accept: ["4"],
    hints: [
      "Count the shapes in the first part, then add the last shape.",
      "3 squares in a row, plus 1 triangle.",
      "3 + 1 = ___ shapes in all.",
    ],
    wrongFeedback:
      "Add the shapes: 3 squares + 1 triangle = 4 shapes in the design.",
  },
  {
    n: 5, type: "short",
    question: "Instruction: \"Put the big cube down first. Put a small cone on top.\" What shape is on top?",
    answer: "The cone", accept: ["cone", "Cone"],
    hints: [
      "The instruction places 2 shapes in order. Which is placed second?",
      "The second shape placed sits on top of the first.",
      "On top is the ___.",
    ],
    wrongFeedback:
      "Read the instruction in order: the cube goes down first, so the shape placed after it - the cone - is on top.",
  },
  {
    n: 6, type: "short",
    question: "2 small squares join along a full side. They make 1 long shape. What shape is it?",
    answer: "A rectangle", accept: ["rectangle", "Rectangle"],
    visual: { kind: "array", layout: "grid", rows: 1, cols: 2, cell: "tile", caption: "2 small squares joined along a full side make 1 long shape: a rectangle." },
    hints: [
      "Join the squares: how many sides does the new long shape have?",
      "It has 4 sides - 2 long, 2 short. That shape's name?",
      "The joined shape is a ___.",
    ],
    wrongFeedback:
      "2 squares side by side make a shape with 4 sides: 2 long and 2 short. That is a rectangle.",
  },
  {
    n: 7, type: "mc",
    question: "Instruction: \"Draw a shape with 3 sides inside a shape with 4 sides.\" Which description matches the instruction?",
    choices: ["A triangle inside a square", "A circle inside a triangle", "A square inside a circle"], answer: "A triangle inside a square",
    hints: [
      "Translate the counts: a shape with 3 sides is a triangle. For the 4-sided shape, look at the choices — which one shows a triangle inside a 4-sided shape?",
      "The inner shape has 3 sides and the outer shape has 4. Find the choice whose first shape has 3 sides and whose second shape has 4 sides.",
      "The right drawing is ___.",
    ],
    wrongFeedback:
      "A shape with 3 sides is a triangle. A shape with 4 sides can be a square — and choice A shows the triangle inside a square, exactly as the instruction's drawing requires. B has the wrong shapes, and C turns the instruction inside out.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "The instruction said: \"Put the triangle under the square.\" Ben put the triangle on top. Did Ben follow the instruction?",
    answer: "No", accept: ["No. The triangle should be under the square", "under", "No - under", "No, under the square"],
    hints: [
      "What place word did the instruction use?",
      "Ben's triangle is on top. The instruction's word means the opposite place.",
      "Ben did not follow the instruction: the triangle should be ___ the square.",
    ],
    wrongFeedback:
      "Ben used the right shapes but the wrong place word. \"Under\" and \"on top\" are opposites - the place is part of the instruction.",
  },
  {
    n: 9, type: "short",
    question: "A face picture uses 1 big circle, 2 small circles, and 1 triangle. How many shapes in all?",
    answer: "4 shapes", accept: ["4"],
    hints: [
      "List the shapes with their counts.",
      "1 big circle, 2 small circles, 1 triangle - add the counts.",
      "1 + 2 + 1 = ___ shapes.",
    ],
    wrongFeedback:
      "Count every shape in the picture: 1 + 2 + 1 = 4 shapes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Instruction: \"Put a triangle on top of a square.\" Which shape is at the bottom?",
    answer: "The square", accept: ["square", "Square"],
    hints: [
      "In the instruction, which shape is named as the one things go on top of?",
      "\"On top of a square\" - the square holds the triangle up, so it sits below.",
      "At the bottom is the ___.",
    ],
    wrongFeedback:
      "The shape placed first, with the other on top of it, is at the bottom: the square.",
  },
];

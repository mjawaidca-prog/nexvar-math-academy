// Lesson G1U09 L4 - transcribed from curriculum/content/G1U09-2d-shapes.md
import type { PracticeItem } from "../u04";

export const G1U09L4_GOAL =
  "I can find the shapes hiding inside a bigger picture and name them all.";

export const G1U09L4_VOCAB = [
  { term: "Inside", def: "in the middle of something, or part of it." },
  { term: "Hide", def: "to be in a place where you must look to find it." },
  { term: "Part", def: "one smaller piece of a bigger shape (from L3)." },
];

export const G1U09L4_TEACHING = {
  workedExample:
    "A house picture. Its walls are a square. Its roof is a triangle. Its door is a small rectangle. One window is a small square. Step 1: Hunt shape by shape. Squares: the walls and the window - 2 squares. Step 2: Triangles: the roof - 1 triangle. Step 3: Rectangles: the door - 1 rectangle. Say it plainly: look at the picture one part at a time. Every part is a shape you already know. Name them all.",
  selfExplanation: {
    prompt: "Where is the triangle hiding in the house picture?",
    choices: [
      "It is the roof.",
      "It is the door.",
      "It is a window.",
    ],
    answer: "It is the roof.",
  },
  paired: "A caterpillar picture is made of 4 circles in a row. How many circles hide in the caterpillar? -> 4 circles",
  faded:
    "\"In the house picture, the door is a small ___\" -> rectangle",
};

export const G1U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A tree picture has a triangle top and a rectangle trunk. How many shapes hide in the tree?",
    answer: "2 shapes", accept: ["2", "two shapes", "two"],
    hints: [
      "List the parts of the picture first.",
      "Top: a triangle. Trunk: a rectangle.",
      "Your list has... shapes on it.",
    ],
    wrongFeedback: "Count the parts you can name: the triangle top and the rectangle trunk. That is 2 shapes.",
  },
  {
    n: 2, type: "mc",
    question: "A house picture has a triangle roof and square walls. The door is tall and thin, with 2 long sides and 2 short sides. What shape is the door?",
    choices: ["Circle", "Rectangle", "Triangle"], answer: "Rectangle",
    hints: [
      "Forget the house. What do the door's own sides say?",
      "Four sides: 2 long and 2 short.",
      "A shape with 2 long sides and 2 short sides is a...",
    ],
    wrongFeedback: "Use the door's description, not its job. Two long sides and two short sides make a rectangle.",
  },
  {
    n: 3, type: "short",
    question: "A flower picture has 1 circle in the middle and 5 circles around it for petals. How many circles hide in the flower?",
    answer: "6 circles", accept: ["6", "six circles", "six"],
    hints: [
      "The middle is one circle. How many petal circles are around it?",
      "Middle: 1. Petals: 5.",
      "1 and 5 makes...",
    ],
    wrongFeedback: "Do not forget the middle circle. 1 in the middle plus 5 petals is 6 circles.",
  },
  {
    n: 4, type: "short",
    question: "A flag picture is one big rectangle. In its top corner is a small square. How many shapes hide in the flag? Name them.",
    answer: "2 shapes: a rectangle and a square", accept: ["2 - a rectangle and a square", "2 shapes: a square and a rectangle", "a rectangle and a square", "rectangle and square"],
    hints: [
      "Name the whole flag first. Then name the part in the corner.",
      "Whole: a rectangle. Corner part: a square.",
      "That is 2 shapes: a... and a...",
    ],
    wrongFeedback: "The whole flag counts, and the small square in the corner counts: a rectangle and a square, 2 shapes.",
  },
  {
    n: 5, type: "short",
    question: "A boat picture: the bottom is a long rectangle, and on top is a triangle sail. Name the shapes hiding in the boat.",
    answer: "A rectangle and a triangle", accept: ["rectangle and triangle", "a triangle and a rectangle", "triangle and rectangle"],
    hints: [
      "Name the bottom part first, then the top part.",
      "Bottom: a long rectangle. Top: a triangle.",
      "The hiding shapes are a... and a...",
    ],
    wrongFeedback: "Go part by part: the bottom is a rectangle and the sail is a triangle. Those are the hiding shapes.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Zoe looks at a house picture. She says: \"There are no triangles in this picture.\" What did Zoe miss?",
    choices: ["The roof is a triangle", "The door is a triangle", "Zoe is right — there are no triangles"], answer: "The roof is a triangle",
    hints: [
      "Check each part of the house: walls, door, roof.",
      "One part has 3 sides and 3 corners. Which part is it?",
      "The part Zoe missed is the...",
    ],
    wrongFeedback: "Look at the roof: it has 3 sides and 3 corners, so it IS a triangle - hiding in plain sight.",
  },
  {
    n: 7, type: "short",
    question: "A big square is made of 4 small squares: 2 on top and 2 on the bottom. Count every square in the picture: the small ones and the big one. How many squares are there in all?",
    answer: "5 squares", accept: ["5", "5 squares (4 small squares and the 1 big square)", "five squares", "five"],
    hints: [
      "First count only the small squares.",
      "Small squares: 4. Now ask: is the whole outline a shape too?",
      "4 small squares and 1 big square makes...",
    ],
    wrongFeedback: "Count again: 4 small squares, and the whole outline is 1 big square. 4 + 1 = 5.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rocket picture: the top is a triangle, the body is a long rectangle, and the window is a circle. Which list names every shape in the rocket?",
    choices: ["1 triangle, 1 rectangle, and 1 circle", "1 triangle, 1 square, and 1 circle", "2 triangles, 1 rectangle, and 1 circle"], answer: "1 triangle, 1 rectangle, and 1 circle",
    hints: [
      "Name the parts from the top down: top, body, window.",
      "Top: triangle. Body: rectangle. Window: circle.",
      "Now count each kind: triangles...; rectangles...; circles...",
    ],
    wrongFeedback: "Go part by part and name them all: the top is a triangle, the body is a rectangle, the window is a circle - one of each.",
  },
];

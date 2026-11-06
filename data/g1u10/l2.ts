// Lesson G1U10 L2 - transcribed from curriculum/content/G1U10-3d-objects-symmetry.md
import type { PracticeItem } from "../u04";

export const G1U10L2_GOAL =
  "I can name a prism, a pyramid, and a cone by their faces and their point.";

export const G1U10L2_VOCAB = [
  { term: "Prism", def: "an object with all flat faces and no point. A cereal box is a prism. A tent with triangle ends is a prism too." },
  { term: "Pyramid", def: "in this unit, an object with a square bottom and triangle faces that meet at a point." },
  { term: "Cone", def: "an object with a flat circle bottom, a curved side, and a point at the top." },
  { term: "Point", def: "the sharp top where faces come together." },
];

export const G1U10L2_TEACHING = {
  workedExample:
    "First object: its bottom face is a square. Four triangle faces lean in and meet at a point on top. Step 1: Count the faces: 1 square bottom and 4 triangle sides - 5 faces. Step 2: Ask: do faces meet at a point? Yes. Step 3: This object is a pyramid. Second object: a cereal box. It has 6 faces. Every face is flat, and its faces are rectangles. It has no point. This box is a prism. Say it plainly: a pyramid can be spotted by its triangle faces meeting at a point.",
  selfExplanation: {
    prompt: "How do you know an object is a pyramid?",
    choices: [
      "Its triangle faces meet at a point.",
      "It has a point.",
      "It has a square bottom.",
    ],
    answer: "Its triangle faces meet at a point.",
  },
  paired: "An object has a square bottom. Its 4 side faces are triangles that meet at a point. Name the object. -> A pyramid",
  faded:
    "\"A pyramid's triangle faces meet at a ___ on top.\" -> point",
};

export const G1U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A tent is shaped like a prism. It has 2 triangle faces and 3 rectangle faces. How many faces does the tent have in all?",
    answer: "5 faces", accept: ["5", "five faces", "five"],
    hints: [
      "The item names two kinds of faces. Count each kind.",
      "Triangles: 2. Rectangles: 3.",
      "2 and 3 makes...",
    ],
    wrongFeedback: "Add both kinds: 2 triangle faces plus 3 rectangle faces is 5 faces in all.",
  },
  {
    n: 2, type: "mc",
    question: "Which object has a curved side and a point?",
    choices: ["Cone", "Cube", "Prism (box)"], answer: "Cone",
    hints: [
      "The object needs two things: a curved side AND a point.",
      "A cube and a box have only flat faces - no curved side, no point.",
      "The one with a curved side and a point is the...",
    ],
    wrongFeedback: "Cubes and boxes are all flat faces. Only the cone has a curved side, and it ends in a point.",
  },
  {
    n: 3, type: "short",
    question: "How many triangle faces does a pyramid have?",
    answer: "4 triangle faces", accept: ["4", "four triangle faces", "four"],
    hints: [
      "Picture the pyramid: a square bottom, and the sides lean up to a point.",
      "Each side face is a triangle. The square bottom has 4 sides, and a triangle leans on each one.",
      "So the number of triangle faces is...",
    ],
    wrongFeedback: "In this unit our pyramid has a square bottom, not a triangle. Its 4 side faces are the triangles.",
  },
  {
    n: 4, type: "short",
    question: "An ice-cream holder has a point at the bottom and a round open top. Its side is curved. What object is the holder like?",
    answer: "A cone", accept: ["cone"],
    hints: [
      "Name the holder's parts: the bottom is a point; the side is flat or curved?",
      "A point plus a curved side - only one of our objects has both.",
      "That object is the...",
    ],
    wrongFeedback: "A pyramid has a point too, but its faces are flat. The holder's side is curved, so it is like a cone.",
  },
  {
    n: 5, type: "short",
    question: "Which object has no point: a pyramid, a cone, or a box (prism)?",
    answer: "The box (prism)", accept: ["box", "prism", "the box"],
    hints: [
      "Check each object for a point on top.",
      "Pyramid: point - yes. Cone: point - yes. Box: its top is a flat face.",
      "So the object with no point is the...",
    ],
    wrongFeedback: "Pyramids and cones both end in a point. A box has flat faces everywhere, even on top - no point.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia says: \"A cone is a pyramid, because both have a point.\" What is Nia's mistake?",
    choices: ["A cone has a curved side and a circle bottom — a pyramid is all flat with a square bottom", "Nia is right — a point makes it a pyramid", "A cone has no point"], answer: "A cone has a curved side and a circle bottom — a pyramid is all flat with a square bottom",
    hints: [
      "Nia used one clue: the point. What else should she check?",
      "Check the sides and the bottom: flat or curved? Square or circle?",
      "The pyramid is all flat with a square bottom; the cone is curved with a circle bottom - so a cone is not a...",
    ],
    wrongFeedback: "One shared clue does not make two objects the same. Always check the sides and the bottom face too.",
  },
  {
    n: 7, type: "short",
    question: "A pyramid and a box are on a table. Which one has triangle faces?",
    answer: "The pyramid", accept: ["pyramid"],
    hints: [
      "Think about each object's faces, one object at a time.",
      "Box: its faces are rectangles and squares - no triangles. Pyramid: its sides lean up to a point.",
      "The object with triangle faces is the...",
    ],
    wrongFeedback: "A box's faces are rectangles. The pyramid's 4 side faces are triangles.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A mystery object has a square bottom. Four triangle faces go up from the square and meet at one point. Name the object. How many faces does it have in all?",
    answer: "It is a pyramid. It has 5 faces in all.",
    accept: ["Pyramid; 5 faces", "pyramid, 5", "a pyramid with 5 faces", "Pyramid - 5 faces in all"],
    hints: [
      "Use the bottom and the sides: square bottom, triangle sides, one point. Which object is that?",
      "Name it first. Then count: bottom faces plus side faces.",
      "1 bottom and 4 sides makes... faces in all.",
    ],
    wrongFeedback: "Square bottom plus triangle faces meeting at a point is a pyramid. Count its faces: 1 + 4 = 5.",
  },
];

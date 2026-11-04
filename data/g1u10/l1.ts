// Lesson G1U10 L1 - transcribed from curriculum/content/G1U10-3d-objects-symmetry.md
import type { PracticeItem } from "../u04";

export const G1U10L1_GOAL =
  "I can name a cube, a sphere, and a cylinder by feeling its flat and curved parts.";

export const G1U10L1_VOCAB = [
  { term: "Face", def: "one flat part of an object." },
  { term: "Flat", def: "smooth and level, like the top of a table." },
  { term: "Curved", def: "bent and round, not flat." },
  { term: "Roll", def: "to move by turning over and over." },
];

export const G1U10L1_TEACHING = {
  workedExample:
    "First object: it has 6 faces. Every face is flat, and every face is a square. Step 1: Count the faces: 6. Step 2: Ask: are the faces flat or curved? All flat. Step 3: An object with 6 flat faces, all squares, is a cube. A cube slides; it does not roll. Second object: it is round all over. It has no flat faces at all. It is a sphere. A sphere rolls. Say it plainly: feel the parts. Flat faces or round all over - that tells you the name.",
  selfExplanation: {
    prompt: "Why can a sphere roll?",
    choices: [
      "It is round all over.",
      "It has flat faces.",
    ],
    answer: "It is round all over.",
  },
  paired: "Which object can roll: a cube or a sphere? -> A sphere",
  faded:
    "\"A sphere has no flat faces, so it can ___\" -> roll",
};

export const G1U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An object has 6 faces. All the faces are flat, and every face is a square. Name the object.",
    answer: "A cube", accept: ["cube"],
    hints: [
      "Count the faces first: how many?",
      "Now ask the flat-or-curved question: are they flat or curved?",
      "Six flat faces, all squares - that object is a...",
    ],
    wrongFeedback: "A sphere has no flat faces at all, and a cylinder has only 2. Six flat square faces make a cube.",
  },
  {
    n: 2, type: "mc",
    question: "Which object has a curved side and 2 flat circle faces?",
    choices: ["Cube", "Sphere", "Cylinder"], answer: "Cylinder",
    hints: [
      "The object is a mix: one part curved, one part flat.",
      "A sphere is curved all over with no flat faces. A cube is all flat.",
      "The mix of curved side and flat circle faces is the...",
    ],
    wrongFeedback: "A cube has no curved part, and a sphere has no flat faces. The cylinder is the one with both.",
  },
  {
    n: 3, type: "short",
    question: "How many faces does a cube have?",
    answer: "6 faces", accept: ["6"],
    hints: [
      "Think of a cube: top, bottom, and the sides around.",
      "Top and bottom: 2. Sides around: 4 more.",
      "2 and 4 makes...",
    ],
    wrongFeedback: "Count them all: top, bottom, front, back, and two sides. A cube has 6 faces.",
  },
  {
    n: 4, type: "short",
    question: "A can of soup stands on the table. It has a flat circle on the bottom and a curved side. What object is the can like?",
    answer: "A cylinder", accept: ["cylinder"],
    hints: [
      "Name the can's parts: the bottom is what shape? The side is flat or curved?",
      "Flat circle faces plus a curved side is one special mix.",
      "That mix is called a...",
    ],
    wrongFeedback: "The can has flat circle ends and a curved side. That is the cylinder's mix - it is like a cylinder.",
  },
  {
    n: 5, type: "short",
    question: "Three objects sit on a table: a cube, a sphere, and a cylinder lying on its side. Which ones can roll?",
    answer: "The sphere and the cylinder", accept: ["sphere and cylinder"],
    hints: [
      "Rolling needs a round or curved part. Check each object.",
      "Sphere: round all over - rolls. Cube: all flat - no. Cylinder on its side: curved part touches the table - rolls.",
      "So the rollers are the... and the...",
    ],
    wrongFeedback: "The cube is all flat faces, so it can only slide. The sphere is round, and the lying-down cylinder rolls on its curved side.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"A cube can roll like a ball, because it is a shape too.\" A cube has 6 flat faces and no curved parts. What is Leo's mistake?",
    answer: "Rolling needs a round or curved part. A cube has only flat faces, so it cannot roll - it slides.",
    accept: ["A cube has only flat faces and no curved part, so it cannot roll"],
    hints: [
      "What does an object need so it can roll?",
      "Balls roll because they are round. Check the cube: does it have any round or curved part?",
      "No curved part means no rolling. The cube can only...",
    ],
    wrongFeedback: "Being a shape is not enough. An object rolls only if it has a round or curved part. A cube has none.",
  },
  {
    n: 7, type: "short",
    question: "True or false: a sphere has 1 flat face.",
    answer: "False", accept: ["False - a sphere has no flat faces at all"],
    hints: [
      "Picture a ball. Is any part of it flat?",
      "A sphere is round all over - top, bottom, and sides.",
      "So the number of flat faces on a sphere is...",
    ],
    wrongFeedback: "A ball is round everywhere you touch it. A sphere has zero flat faces, so the sentence is false.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In a feely bag there is an object. It feels curved on the side, and it has 2 flat ends that are circles. Name the object, and tell if it can roll.",
    answer: "It is a cylinder. Yes, it can roll - on its curved side.",
    accept: ["Cylinder; yes, it can roll on its curved side", "A cylinder - yes, it can roll"],
    hints: [
      "List the feels: curved side, 2 flat circle ends. Which object is that mix?",
      "Not a sphere (it has flat ends) and not a cube (it has a curved side).",
      "Name it, then decide: its curved side means it can...",
    ],
    wrongFeedback: "Flat circle ends plus a curved side is the cylinder. And a curved side can roll.",
  },
];

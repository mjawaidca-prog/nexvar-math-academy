// Lesson G1U09 L3 - transcribed from curriculum/content/G1U09-2d-shapes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U09L3_GOAL =
  "I can join shapes to build a new shape, and take a shape apart to see its parts.";

export const G1U09L3_VOCAB = [
  { term: "Join", def: "to put shapes together so they touch and make one new shape." },
  { term: "Take apart", def: "to split a shape into the smaller shapes it was made from." },
  { term: "Part", def: "one smaller piece of a bigger shape." },
];

const G1U09L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "array",
    layout: "grid",
    rows: 1,
    cols: 2,
    cell: "tile",
    caption: "Two squares joined along one full side. The touching sides hide inside — the outside of the new shape is a rectangle.",
  },
  paired: {
    kind: "polygons",
    shapes: [
      {
        preset: "housePentagon",
        label: "a house",
      },
    ],
    caption: "A square with a triangle joined on top as a roof: the picture looks like a house.",
  },
};

export const G1U09L3_TEACHING = {
  workedExample:
    "Take two squares. Join them along one full side, side to side. Step 1: The two squares touch along a whole side. Step 2: The touching sides hide inside the new shape. Step 3: The new shape is long: it has 2 long sides and 2 short sides. It is a rectangle. Say it plainly: when you join shapes, the sides that touch hide inside. The outside of the new shape is what you name.",
  selfExplanation: {
    prompt: "Two squares join side to side. What new shape do they make?",
    choices: [
      "A rectangle",
      "A bigger square",
      "Two squares side by side",
    ],
    answer: "A rectangle",
  },
  paired: "Join a triangle on top of a square, like a roof on a house. What does your picture look like? -> A house (a square with a triangle roof)",
  faded:
    "\"Two squares joined side to side make a long ___\" -> rectangle",
  visuals: G1U09L3_VISUALS,
};

export const G1U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two triangles came from cutting one square from corner to corner. You join them back together on the cut side. What shape do you make?",
    answer: "The square", accept: ["square", "a square", "Square"],
    hints: [
      "Where did the two triangles come from?",
      "They were one shape, cut in two. Joining them on the cut side undoes the cut.",
      "The two parts build back into a...",
    ],
    wrongFeedback: "The triangles were cut from a square. Joined back on the cut side, they make the square again.",
  },
  {
    n: 2, type: "mc",
    question: "You want to build a new shape with NO corners by joining shapes. Which shapes can you join?",
    choices: ["Squares", "Circles", "Triangles"], answer: "Circles",
    hints: [
      "Which shape has no corners to begin with?",
      "Joining squares or triangles keeps their corners on the outside.",
      "Only the round shapes have no corners: the...",
    ],
    wrongFeedback: "Squares and triangles have corners, and joining them does not take corners away. Circles have no corners, so a shape built from circles has none.",
  },
  {
    n: 3, type: "short",
    question: "A big square is built from small squares. There are 2 rows, and each row has 2 small squares. How many small squares are there in all?",
    answer: "4 small squares", accept: ["4", "four small squares", "four"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 2,
      cell: "tile",
      caption: "2 rows of 2 small squares: 4 small squares build the big square.",
    },
    hints: [
      "Count row by row. How many are in the first row?",
      "First row: 2. Second row: 2 more.",
      "2 and 2 makes...",
    ],
    wrongFeedback: "Count both rows: 2 in the top row and 2 in the bottom row is 4 small squares in all.",
  },
  {
    n: 4, type: "short",
    question: "Noah builds a train car. He uses 1 long rectangle for the car and 2 circles for the wheels. How many shapes did Noah use?",
    answer: "3 shapes", accept: ["3", "three shapes", "three"],
    hints: [
      "List what Noah used, one kind at a time.",
      "Rectangles: 1. Circles: 2.",
      "1 and 2 makes...",
    ],
    wrongFeedback: "Count everything he used: 1 rectangle plus 2 circles is 3 shapes.",
  },
  {
    n: 5, type: "short",
    question: "A long rectangle is split in half. Each half is a square. How many squares were hiding in the rectangle?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: [
      "The rectangle was split in half - into how many parts?",
      "Each part is a square, and there are two parts.",
      "So the rectangle was made of...",
    ],
    wrongFeedback: "Split in half means 2 parts. Each part is a square, so 2 squares were hiding in the rectangle.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben cuts a circle in half. He says: \"Now I have two triangles.\" What is Ben's mistake?",
    choices: ["The parts are half-circles — each part has a curved side, and a triangle has 3 straight sides", "Ben is right — the parts are triangles", "The parts are squares"], answer: "The parts are half-circles — each part has a curved side, and a triangle has 3 straight sides",
    hints: [
      "Look at one part. Does it have any curved side?",
      "A triangle's sides are all straight - all 3 of them. Ben's parts have a curved side.",
      "A part with a curved side cannot be a...",
    ],
    wrongFeedback: "Cutting a circle gives parts with a curved side. Triangles never have curved sides, so the parts are not triangles.",
  },
  {
    n: 7, type: "short",
    question: "A flower picture has 1 circle in the middle and 1 long rectangle for the stem. How many shapes are in the picture? Name them.",
    answer: "2 shapes: a circle and a rectangle", accept: ["2 - a circle and a rectangle", "2 shapes: a rectangle and a circle", "a circle and a rectangle", "circle and rectangle"],
    hints: [
      "Go part by part: what is the middle of the flower?",
      "Middle: a circle. Stem: a rectangle.",
      "That makes 2 shapes: a... and a...",
    ],
    wrongFeedback: "The picture has exactly the parts named: 1 circle and 1 rectangle - 2 shapes in all.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A house shape is made of a square part and a triangle part. Ana takes it apart. What does she get?",
    choices: ["A square with 4 sides and a triangle with 3 sides", "A square with 3 sides and a triangle with 4 sides", "Two squares"], answer: "A square with 4 sides and a triangle with 3 sides",
    hints: [
      "Name the parts first: the bottom part and the top part.",
      "Bottom: a square. Top: a triangle.",
      "Now add the side counts: a square has... sides; a triangle has... sides.",
    ],
    wrongFeedback: "The house comes apart into the shapes it was built from: a square (4 sides) and a triangle (3 sides).",
  },
];

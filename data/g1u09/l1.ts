// Lesson G1U09 L1 - transcribed from curriculum/content/G1U09-2d-shapes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U09L1_GOAL =
  "I can name a shape by counting its sides and corners.";

export const G1U09L1_VOCAB = [
  { term: "Side", def: "one straight line that is part of a shape." },
  { term: "Corner", def: "the place where two sides meet." },
  { term: "Square", def: "a shape with 4 sides, all the same length, and 4 corners." },
  { term: "Circle", def: "a round shape. It has no straight sides and no corners." },
];

const G1U09L1_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "polygons",
    shapes: [
      {
        preset: "equilateralTriangle",
        vertexDots: true,
        label: "triangle",
      },
    ],
    caption: "Count the sides: 3. Count the corners (the dots): 3. A shape with 3 sides and 3 corners is a triangle. The lesson's second shape — 4 sides, all the same length — is a square.",
  },
};

export const G1U09L1_TEACHING = {
  workedExample:
    "A shape has 3 sides. The sides meet in 3 corners. Step 1: Count the sides: 3. Step 2: Count the corners: 3. Step 3: A shape with 3 sides and 3 corners is a triangle. One more: a shape has 4 sides, all the same length, and 4 corners. That is a square. Say it plainly: do not guess from how a shape looks. Count its sides and corners. The counts tell you its name.",
  selfExplanation: {
    prompt: "Why is this shape a triangle?",
    choices: [
      "It has 3 sides and 3 corners.",
      "It looks pointy.",
      "It looks like a roof.",
    ],
    answer: "It has 3 sides and 3 corners.",
  },
  paired: "A shape has 3 corners. How many sides does it have? Name the shape. -> 3 sides; it is a triangle",
  faded:
    "\"A shape has 4 sides, all the same length, and 4 corners. It is a ___\" -> square",
  visuals: G1U09L1_VISUALS,
};

export const G1U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Mia draws a shape with 3 sides. How many corners does her shape have, and what is the shape called?",
    answer: "3 corners; it is a triangle", accept: ["3 corners, a triangle", "3; triangle", "three corners, a triangle", "3 corners", "three corners"],
    hints: [
      "Count the sides in the item: how many are there?",
      "On these shapes, the corners match the sides, number for number.",
      "3 sides means 3 corners, and a 3-sided shape is called a...",
    ],
    wrongFeedback: "Count again: this shape has 3 sides, so it has 3 corners. A shape with 3 sides and 3 corners is a triangle.",
  },
  {
    n: 2, type: "mc",
    question: "Which shape has no corners?",
    choices: ["Triangle", "Circle", "Square"], answer: "Circle",
    hints: [
      "Which of the three shapes is round?",
      "A round shape has no straight sides, and corners are where sides meet.",
      "The round shape has no sides, so it has no...",
    ],
    wrongFeedback: "A triangle has 3 corners and a square has 4. Only the circle is round, with no corners at all.",
  },
  {
    n: 3, type: "short",
    question: "A shape has 2 long sides and 2 short sides. How many sides does it have in all?",
    answer: "4 sides", accept: ["4", "four sides", "four"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 3,
          vertexDots: true,
        },
      ],
      caption: "Count every side: 2 long sides and 2 short sides — 4 sides in all.",
    },
    hints: [
      "The item names two groups of sides. How many are in each group?",
      "Put the groups together: 2 long sides and 2 short sides.",
      "2 and 2 makes...",
    ],
    wrongFeedback: "Count every side: 2 long sides plus 2 short sides is 4 sides in all.",
  },
  {
    n: 4, type: "short",
    question: "A cracker has 4 sides and 4 corners. All its sides are the same length. What shape is the cracker?",
    answer: "A square", accept: ["square", "Square"],
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          equalSideGroups: [
            [
              0,
              1,
              2,
              3,
            ],
          ],
          vertexDots: true,
          label: "square",
        },
      ],
      caption: "4 sides, all the same length (the tick marks), and 4 corners: the cracker is a square.",
    },
    hints: [
      "The cracker has 4 sides. What else does the item say about the sides?",
      "All 4 sides are the same length - that is the square's special mark.",
      "A 4-sided shape with all sides the same length is a...",
    ],
    wrongFeedback: "All 4 sides are the same length. When all the sides are the same, we name the shape a square. A square is a special rectangle: all its sides are equal and all its corners are right angles — when we sort, we use the most specific name.",
  },
  {
    n: 5, type: "short",
    question: "A shape is round all the way around. It has no corners. Name the shape.",
    answer: "A circle", accept: ["circle", "Circle"],
    hints: [
      "Only one of our shapes is round.",
      "Round all the way around, with no straight sides and no corners.",
      "The round shape is called a...",
    ],
    wrongFeedback: "Squares, rectangles, and triangles all have straight sides and corners. The round one is the circle.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max says: \"This shape has 4 sides, so it must be a square.\" The shape has 2 long sides and 2 short sides. What is Max's mistake?",
    choices: ["Not every shape with 4 sides is a square — a square's sides are all the same length", "Max counted the sides wrong — the shape has 3 sides", "Max is right — 4 sides always means square"], answer: "Not every shape with 4 sides is a square — a square's sides are all the same length",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 3,
          label: "rectangle",
        },
      ],
      caption: "4 sides — but 2 are long and 2 are short. Not every shape with 4 sides is a square. This shape is a rectangle.",
    },
    hints: [
      "Max counted sides. What did he forget to check?",
      "A square needs 4 sides AND all sides the same length. This shape has 2 long sides and 2 short sides.",
      "Sides that are not all the same, on a 4-sided shape, make it a...",
    ],
    wrongFeedback: "Counting sides is only half the job. A square needs all its sides the same length too. Long sides and short sides make a rectangle.",
  },
  {
    n: 7, type: "short",
    question: "True or false: a triangle has more corners than a square.",
    answer: "False", accept: ["False - a triangle has 3 corners and a square has 4 corners"],
    hints: [
      "First count the triangle's corners: how many?",
      "Now count the square's corners: how many?",
      "Compare: is 3 more than 4?",
    ],
    wrongFeedback: "3 corners is FEWER than 4 corners. The triangle has fewer corners than the square, so the sentence is false.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A shape has 4 sides and 4 corners. It has 2 long sides and 2 short sides. What shape is it?",
    choices: ["Rectangle", "Square", "Triangle"], answer: "Rectangle",
    hints: [
      "Start with the counts: 4 sides and 4 corners - square or rectangle?",
      "Decide with the side lengths: 2 long and 2 short is not \"all the same.\"",
      "Name it, then finish this sentence: \"A square's sides are all...\"",
    ],
    wrongFeedback: "Its sides are not all the same length. A square's sides are all the same length.",
  },
];

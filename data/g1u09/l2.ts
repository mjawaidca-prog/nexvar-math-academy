// Lesson G1U09 L2 - transcribed from curriculum/content/G1U09-2d-shapes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U09L2_GOAL =
  "I can sort shapes by one rule, and I can say my rule.";

export const G1U09L2_VOCAB = [
  { term: "Sort", def: "to put things into groups that go together." },
  { term: "Rule", def: "the one idea you use to make the groups." },
  { term: "Group", def: "a set of things that go together by the rule." },
];

const G1U09L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "polygons",
    shapes: [
      {
        preset: "equilateralTriangle",
        label: "3 sides",
      },
      {
        preset: "square",
        label: "4 sides",
      },
      {
        preset: "rectangle",
        w: 6,
        h: 3,
        label: "4 sides",
      },
    ],
    caption: "Sorted by number of sides: the triangle stands alone with 3; the square and the rectangle share the 4-sides group. (The fourth shape, the circle, has no straight sides at all.)",
  },
};

export const G1U09L2_TEACHING = {
  workedExample:
    "Four shapes: a triangle, a square, a rectangle, and a circle. My rule: sort by number of sides. Step 1: Count each shape's sides. Triangle: 3. Square: 4. Rectangle: 4. Circle: no straight sides. Step 2: Make the groups. 3 sides: the triangle. 4 sides: the square and the rectangle. No straight sides: the circle. Step 3: Say the rule out loud: \"I sorted by number of sides.\" Say it plainly: a sort is not finished until you can say your rule.",
  selfExplanation: {
    prompt: "Why does the circle get its own group?",
    choices: [
      "It has no straight sides.",
      "It has corners.",
      "It has no corners.",
    ],
    answer: "It has no straight sides.",
  },
  paired: "The rule is: sort by number of corners. A triangle and a rectangle - which group does each one join: 3 corners or 4 corners? -> The triangle joins 3 corners; the rectangle joins 4 corners",
  faded:
    "\"Sort by corners: the triangle (3 corners) goes in the '3 corners' group. The square (4 corners) goes in the '___ corners' group.\" -> 4",
  visuals: G1U09L2_VISUALS,
};

export const G1U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The rule is: sort by number of sides. A square has 4 sides. Which group does it join: the 3-sides group or the 4-sides group?",
    answer: "The 4-sides group", accept: ["4-sides group", "the 4 sides group"],
    hints: [
      "What is the rule about - what do you count?",
      "Count the square's sides: 4.",
      "A shape with 4 sides joins the group named...",
    ],
    wrongFeedback: "The rule counts sides. A square has 4 sides, so it can only join the 4-sides group.",
  },
  {
    n: 2, type: "mc",
    question: "Sam sorts shapes. His rule is \"round or not round.\" Which shape goes in the round group?",
    choices: ["Square", "Triangle", "Circle"], answer: "Circle",
    hints: [
      "Which of the three shapes is round?",
      "Squares and triangles have straight sides and corners.",
      "The round one is the...",
    ],
    wrongFeedback: "Squares and triangles are not round - they have straight sides. Only the circle is round.",
  },
  {
    n: 3, type: "short",
    question: "Shapes: a circle and a rectangle. The rule is: has corners. Which shape goes in the has-corners group?",
    answer: "The rectangle", accept: ["rectangle", "Rectangle"],
    hints: [
      "Check each shape: does it have corners?",
      "The circle has no corners. The rectangle has 4 corners.",
      "The shape with corners is the...",
    ],
    wrongFeedback: "A circle has no corners at all. The rectangle has 4 corners, so the rectangle joins the group.",
  },
  {
    n: 4, type: "short",
    question: "Lily has a triangle, a square, and a circle. She sorts by corners. How many shapes go in the no-corners group?",
    answer: "1 shape", accept: ["1", "1 shape (the circle)", "one shape", "one"],
    hints: [
      "Go shape by shape: which ones have corners?",
      "The triangle and the square have corners. Only one shape has none.",
      "So the no-corners group holds...",
    ],
    wrongFeedback: "Only the circle has no corners. The triangle and square both have corners, so the group holds just 1 shape.",
  },
  {
    n: 5, type: "short",
    question: "Shapes: a triangle, a square, and a circle. First they are sorted by sides. Then they are sorted again by a new rule: round or not round. With the new rule, which shape is alone in its group?",
    answer: "The circle", accept: ["circle", "Circle"],
    hints: [
      "Use the new rule only: which shapes are round?",
      "Only one of the three shapes is round.",
      "The shape alone in the round group is the...",
    ],
    wrongFeedback: "With the rule \"round or not round,\" the triangle and square land together as not round. The circle is round, so it is alone.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim sorts by number of sides. She puts a square in the group with the triangles. What did Kim do wrong?",
    choices: ["A square has 4 sides — it belongs in the 4-sides group", "Nothing — a square has 3 sides", "Squares go with triangles when they are small"], answer: "A square has 4 sides — it belongs in the 4-sides group",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "equilateralTriangle",
          label: "3 sides",
        },
        {
          preset: "square",
          label: "4 sides",
        },
      ],
      caption: "The square has 4 sides — it does not belong in the group with the 3-sided triangles.",
    },
    hints: [
      "What was Kim's rule - what should she have counted?",
      "Count the square's sides: 4. Now count a triangle's sides: 3.",
      "4 is not 3, so the square belongs with the...",
    ],
    wrongFeedback: "The rule was number of sides. A square has 4 sides. Putting it with the 3-sided triangles breaks the rule.",
  },
  {
    n: 7, type: "short",
    question: "The rule is: sort by size. Shapes: a small circle, a big circle, and a small square. How many shapes are in the big group?",
    answer: "1 shape", accept: ["1", "1 shape (the big circle)", "one shape", "one"],
    hints: [
      "The rule is size - big or small. Check each shape.",
      "Small circle: small. Small square: small. Big circle: big.",
      "The big group holds...",
    ],
    wrongFeedback: "Two of the shapes are small and only one is big. The big group holds 1 shape: the big circle.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sort by number of sides: a rectangle, a triangle, a square, and a circle. Which sort is right?",
    choices: ["3 sides: the triangle. 4 sides: the rectangle and the square. No straight sides: the circle.", "3 sides: the triangle and the circle. 4 sides: the rectangle and the square.", "4 sides: the triangle, the rectangle, and the square. No straight sides: the circle."], answer: "3 sides: the triangle. 4 sides: the rectangle and the square. No straight sides: the circle.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "equilateralTriangle",
          label: "3 sides",
        },
        {
          preset: "rectangle",
          w: 6,
          h: 3,
          label: "4 sides",
        },
        {
          preset: "square",
          label: "4 sides",
        },
      ],
      caption: "Sort by number of sides: 3 sides — the triangle. 4 sides — the rectangle and the square. The circle has no straight sides and makes its own group.",
    },
    hints: [
      "Say the rule first. Then count the sides of one shape at a time.",
      "Triangle: 3. Square: 4. Rectangle: 4. Circle: no straight sides.",
      "Now name the groups: 3 sides gets...; 4 sides gets...; no straight sides gets...",
    ],
    wrongFeedback: "Work through the counts: triangle 3, square 4, rectangle 4, circle none. The groups are: triangle alone, square with rectangle, circle alone.",
  },
];

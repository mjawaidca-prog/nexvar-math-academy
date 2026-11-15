// Lesson USG6U04 L1 - US G6 6.G.A.4 representing 3-D figures with nets
import type { PracticeItem } from "../u04";
import type { USG6U04LessonData } from "./index";

export const USG6U04L1_GOAL =
  "I can represent rectangular and triangular prisms and pyramids with nets, count and name the faces in a net, and tell which solid a net folds into.";

export const USG6U04L1_VOCAB = [
  { term: "Net", def: "a flat pattern of polygons that folds up into a 3-D figure, with no overlaps and no missing faces." },
  { term: "Face", def: "one flat polygon surface of a 3-D figure. Each polygon in a net becomes one face." },
  { term: "Prism", def: "a solid with two matching parallel bases joined by rectangles: a rectangular prism has 6 rectangular faces; a triangular prism has 2 triangles and 3 rectangles." },
  { term: "Pyramid", def: "a solid with one base and triangular faces meeting at a point: a square pyramid has a square base and 4 triangular faces." },
];

const CUBE_NET = {
  kind: "polygons" as const,
  shapes: [
    {
      preset: "square" as const,
      points: [[2, 0], [4, 0], [4, 2], [6, 2], [6, 4], [4, 4], [4, 8], [2, 8], [2, 4], [0, 4], [0, 2], [2, 2]] as [number, number][],
      label: "Cube net - 6 squares in a cross",
    },
  ],
  caption: "A net of a cube: 6 equal squares joined edge to edge in a cross pattern. Each square becomes one face of the cube when the pattern folds up.",
};

const PRISM_FACES = {
  kind: "polygons" as const,
  sharedScale: true,
  shapes: [
    { preset: "rightTriangle" as const, w: 3, h: 4, label: "Triangular base" },
    { preset: "rightTriangle" as const, w: 3, h: 4, label: "Triangular base" },
    { preset: "rectangle" as const, w: 5, h: 3, label: "Rectangular side" },
    { preset: "rectangle" as const, w: 5, h: 4, label: "Rectangular side" },
    { preset: "rectangle" as const, w: 5, h: 5, label: "Rectangular side" },
  ],
  caption: "Faces of a triangular prism, shown separately: 2 matching triangles and 3 rectangles. A net joins these 5 faces edge to edge in one flat pattern.",
};

export const USG6U04L1_TEACHING: USG6U04LessonData["teaching"] = {
  workedExample:
    "The cross pattern in the visual is a net of a cube. Count its polygons: 6 equal squares, joined edge to edge. Fold the four squares of the cross's arms up and they become the side faces; the center square is the bottom and the last square folds over as the top. Every face of the solid appears exactly once in the net - 6 squares for the cube's 6 faces. The same counting identifies any net: a rectangular prism's net has 6 rectangles (in 3 matching pairs), a triangular prism's net has 2 triangles and 3 rectangles (5 faces in all), and a square pyramid's net has 1 square with 4 triangles attached, one to each side (5 faces in all). If a pattern has the wrong polygons, or two faces would overlap when folded, it is not a net of that solid.",
  selfExplanation: {
    prompt: "A flat pattern is a net of a solid when...",
    choices: [
      "It has many polygons",
      "It folds into the solid with each face exactly once",
      "It is drawn with straight lines and right angles, arranged in a perfectly symmetrical cross shape on the page",
    ],
    answer: "It folds into the solid with each face exactly once",
  },
  paired:
    "A net shows 1 square with a triangle attached to each of its 4 sides. Which solid does it fold into, and how many faces does the solid have? -> A square pyramid: the square is the base, the 4 triangles fold up to meet at a point, and the solid has 5 faces.",
  faded:
    "\"A triangular prism has ___ faces in all: ___ triangles and ___ rectangles, so its net has ___ polygons.\" -> 5; 2; 3; 5",
  visuals: {
    workedExample: CUBE_NET,
    paired: PRISM_FACES,
  },
};

export const USG6U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many faces does a rectangular prism have?",
    answer: "6", accept: ["6 faces"],
    hints: [
      "Count: top, bottom, front, back, and two sides.",
      "Its net is made of rectangles in 3 matching pairs.",
      "Add the pairs: 2 + 2 + 2.",
    ],
    wrongFeedback:
      "A rectangular prism has 6 faces - top and bottom, front and back, and left and right sides. Its net must therefore contain exactly 6 rectangles.",
  },
  {
    n: 2, type: "short",
    question: "How many faces does a triangular prism have in all?",
    answer: "5", accept: ["5 faces"],
    hints: [
      "Count the two kinds of faces separately.",
      "There are 2 triangular bases and 3 rectangular sides.",
      "Add the two counts.",
    ],
    wrongFeedback:
      "A triangular prism has 2 triangles + 3 rectangles = 5 faces. The word 'triangular' names the shape of its bases, not the number of faces.",
    visual: PRISM_FACES,
  },
  {
    n: 3, type: "short",
    question: "How many faces does a square pyramid have in all?",
    answer: "5", accept: ["5 faces"],
    hints: [
      "Count the base and the triangular sides separately.",
      "There is 1 square base and 4 triangles meeting at the top point.",
      "Add the two counts.",
    ],
    wrongFeedback:
      "A square pyramid has 1 square base + 4 triangular faces = 5 faces in all. Its net is a square with one triangle attached to each side.",
  },
  {
    n: 4, type: "mc",
    question: "A net is made of 6 equal squares joined edge to edge so it folds up with no overlaps. Which solid does it form?",
    choices: ["A square pyramid", "A cube", "A triangular prism", "A rectangular prism with all different faces"], answer: "A cube",
    hints: [
      "Six EQUAL squares means every face of the solid is the same square.",
      "Which solid has 6 identical square faces?",
      "A pyramid's faces include triangles, and a prism's side faces are not all equal squares here.",
    ],
    wrongFeedback:
      "Six equal squares fold into a cube, the one solid whose 6 faces are all identical squares. A square pyramid needs triangles, and a triangular prism needs triangles too.",
    visual: CUBE_NET,
  },
  {
    n: 5, type: "mc",
    question: "A net has a row of 3 rectangles, with one triangle attached to the middle rectangle's top edge and one triangle attached to its bottom edge. Which solid does it form?",
    choices: ["A square pyramid", "A rectangular prism", "A triangular prism", "A cube"], answer: "A triangular prism",
    hints: [
      "Count the polygons: 3 rectangles and 2 triangles.",
      "Match that face list to a solid from the lesson.",
      "Two triangles joined by three rectangles is the signature of one solid.",
    ],
    wrongFeedback:
      "Three rectangles plus two matching triangles is exactly the face list of a triangular prism: the triangles become the two bases and the rectangles wrap around as sides.",
  },
  {
    n: 6, type: "short",
    question: "How many triangular faces does a square pyramid have?",
    answer: "4", accept: ["4 triangles", "4 triangular faces"],
    hints: [
      "One triangle rises from each side of the square base.",
      "A square has 4 sides.",
      "Each side contributes one triangle, and they meet at the top point.",
    ],
    wrongFeedback:
      "The square base has 4 sides, and one triangle stands on each side, so a square pyramid has 4 triangular faces (plus the base, 5 faces in all).",
  },
  {
    n: 7, type: "short",
    question: "A net contains 2 triangles and 3 rectangles and folds with no overlaps. Which solid does it form?",
    answer: "Triangular prism", accept: ["a triangular prism"],
    hints: [
      "Match the face list to the solids from the lesson.",
      "Two matching polygon bases joined by rectangles makes a prism.",
      "The bases here are triangles - so the prism is named for them.",
    ],
    wrongFeedback:
      "Two triangular bases joined by 3 rectangles form a triangular prism. A square pyramid would show 1 square and 4 triangles instead - a completely different face list.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim says: \"A triangular prism has 6 faces, because it is a kind of prism and prisms have 6 faces.\" Find Kim's mistake: how many faces does a triangular prism really have?",
    answer: "5", accept: ["5 faces"],
    hints: [
      "Do not reason from the word 'prism' - count this solid's faces directly.",
      "Count its bases, then its rectangular sides.",
      "2 triangular bases plus the rectangles joining them.",
    ],
    wrongFeedback:
      "Count directly: a triangular prism has 2 triangular bases + 3 rectangular sides = 5 faces. Only the rectangular prism has 6 - 'prism' describes the structure, not a fixed face count.",
  },
  {
    n: 9, type: "short",
    question: "A net for a rectangular prism is missing one face. How many rectangles does the complete net contain?",
    answer: "6", accept: ["6 rectangles"],
    hints: [
      "A complete net has one polygon for every face of the solid.",
      "How many faces does a rectangular prism have?",
      "Every one of its faces is a rectangle (in 3 matching pairs).",
    ],
    wrongFeedback:
      "A rectangular prism has 6 faces and all of them are rectangles, so its complete net contains 6 rectangles. A net with only 5 would leave a hole in the folded solid.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many faces does a square pyramid have in all? (b) How many faces does a rectangular prism have?",
    answer: "(a) 5 (b) 6", accept: ["5; 6", "(a) 5. (b) 6"],
    hints: [
      "(a) Square base plus the triangles on its sides. (b) Top, bottom, front, back and two sides.",
      "(a) 1 + 4. (b) 3 matching pairs of rectangles.",
      "Write both counts in order.",
    ],
    wrongFeedback:
      "(a) A square pyramid has 1 square + 4 triangles = 5 faces. (b) A rectangular prism has 6 faces, in 3 matching pairs. These two counts anchor every net question in this unit.",
  },
];

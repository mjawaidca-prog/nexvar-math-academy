// Lesson G8U09 L1 - transcribed from curriculum/content/G8U09-surface-area.md
import type { PracticeItem } from "../u04";
import type { G8U09LessonData } from "./index";

export const G8U09L1_GOAL =
  "I can unfold a right prism into a net, name every face with its dimensions, and find the total surface area by adding the areas of all the faces - remembering that opposite faces of a prism are identical pairs.";

export const G8U09L1_VOCAB = [
  { term: "Surface area", def: "the total area of the surface of a 3-D shape: the sum of the areas of every face and curved surface. It answers \"how much material covers it,\" and it is measured in square units." },
  { term: "Net", def: "a flat 2-D arrangement of a shape's faces that folds up into the 3-D shape. A 3-D shape can have several different nets; some flat arrangements are not nets at all (they overlap or leave a gap when folded)." },
  { term: "Polyhedron", def: "a 3-D shape whose faces are all polygons. Prisms and pyramids are polyhedrons; cylinders and spheres are not." },
  { term: "Right prism", def: "a polyhedron with two identical, parallel polygonal bases joined by rectangular side faces. A shoebox is a right rectangular prism; its \"length\" is the distance between the two bases." },
];

export const G8U09L1_TEACHING: G8U09LessonData["teaching"] = {
  workedExample:
    "A cube has edge length 5 cm. Its net is six squares in a cross: one centre square, one attached to each of its four sides, and one more attached below the centre. Step 1: Every face of a cube is the same square: 5 x 5 = 25 cm2. Step 2: A cube has 6 faces - count them on the net: 6 squares, no overlaps, no gaps. Step 3: Surface area = 6 x 25 = 150 cm2. Say it plainly: surface area is a FACE CENSUS - list every face, compute each area, add them all.",
  selfExplanation: {
    prompt: "A straight row of six squares is NOT a net of a cube because...",
    choices: [
      "cubes need curved nets",
      "Folding a straight row wraps four squares around; the last two overlap covered faces, doubling one face and missing another",
      "Because a cube net must contain exactly five squares",
    ],
    answer: "Folding a straight row wraps four squares around; the last two overlap covered faces, doubling one face and missing another",
  },
  paired: "Cube with edge 3 cm -> each face 9 cm2 -> SA = 6 x 9 = 54 cm2",
  faded:
    "\"Cube, edge 6 cm: one face = 6 x 6 = ___ cm2; SA = 6 x ___ = ___ cm2\" -> 36; 36; 216 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], areaLabel: "25 cm²", label: "one face of the cube" }],
      caption: "One face of the cube, drawn flat: a 5 cm by 5 cm square, area 25 cm². The net is six squares exactly like this one — no overlaps, no gaps — so the surface area is 6 × 25 = 150 cm².",
    },
    paired: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["3 cm", "3 cm", "3 cm", "3 cm"], areaLabel: "9 cm²", label: "one face of the cube" }],
      caption: "Every face of this cube is this 3 cm square: 3 × 3 = 9 cm². Six identical faces: SA = 6 × 9 = 54 cm².",
    },
  },
};

export const G8U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A cube has edge length 4 cm. Find its surface area.",
    answer: "96 cm2", accept: ["96 cm²", "96"],
    hints: [
      "How many faces does a cube have, and are they identical?",
      "One face is a 4 by 4 square; the net shows six copies of it.",
      "One face = 16 cm2. Multiply by the number of faces.",
    ],
    wrongFeedback:
      "Count the faces first: a cube has 6 identical square faces. One face is 4 x 4 = 16 cm2, and the total is 6 x 16. If you answered 16, you covered one face of six.",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["4 cm", "4 cm", "4 cm", "4 cm"], areaLabel: "?", label: "one face of the cube" }],
      caption: "One face of the cube: a 4 cm square. Find its area — the ? — then multiply by the number of identical faces a cube has.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right rectangular prism measures 3 cm by 5 cm by 2 cm. Find its surface area.",
    answer: "62 cm2", accept: ["62 cm²", "62"],
    hints: [
      "List the three DIFFERENT faces first - which dimension pairs appear?",
      "Pairs: 3 x 5, 3 x 2, 5 x 2 - and each appears twice on the box.",
      "Compute 2 x 15 + 2 x 6 + 2 x 10 and add the three parts.",
    ],
    wrongFeedback:
      "Faces come in identical pairs: 2 x (3 x 5) + 2 x (3 x 2) + 2 x (5 x 2) = 30 + 12 + 20. If you added only 15 + 6 + 10 = 31, you covered half the box.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 5,
          h: 3,
          sideLabels: ["5 cm", "3 cm", "5 cm", "3 cm"],
          label: "the 5 × 3 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          sideLabels: ["3 cm", "2 cm", "3 cm", "2 cm"],
          label: "the 3 × 2 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 5,
          h: 2,
          sideLabels: ["5 cm", "2 cm", "5 cm", "2 cm"],
          label: "the 5 × 2 face — appears twice",
        },
      ],
      caption: "The box's three different faces, drawn separately. Each one appears twice on the box — once on each side — so compute each area, double it, and add the three parts.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A flat arrangement has 6 squares in a cross shape: one centre square, one square attached to each side of the centre, and one extra square attached below the centre square. Folded up, it makes:",
    choices: ["a square pyramid", "a cube", "a triangular prism", "a cylinder"], answer: "a cube",
    hints: [
      "Count the squares and picture folding: does any face land on top of another?",
      "Six squares in a cross fold so each becomes a different face of a closed box shape.",
      "A closed shape with 6 square faces is a cube - choose it.",
    ],
    wrongFeedback:
      "Six squares, each sharing full edges with its neighbours in a cross, fold into the six faces of a cube. A square pyramid would need triangles (and only 5 faces); a cylinder cannot be built from squares at all.",
  },
  {
    n: 4, type: "short",
    question: "A right triangular prism: the triangular bases have base 6 cm, height 4 cm, and side lengths 5 cm, 5 cm, 6 cm. The prism's length (distance between the triangular bases) is 10 cm. Find the total surface area.",
    answer: "184 cm2", accept: ["184 cm²", "184"],
    hints: [
      "Census first: how many triangular faces, how many rectangular?",
      "Triangles: 1/2 x 6 x 4 each, two of them. Rectangles: each triangle side (6, 5, 5) times the length 10.",
      "Add the four products: 24 + 60 + 50 + 50 - do the addition in pairs.",
    ],
    wrongFeedback:
      "Face census: 2 triangles at 1/2 x 6 x 4 = 12 each (24), plus 3 rectangles along the length: 6 x 10 = 60 and 5 x 10 = 50 twice. 24 + 60 + 50 + 50. Forgetting the second triangle is the classic miss.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: ["5 cm", "6 cm", "5 cm"],
          dashedHeight: { label: "4 cm" },
          label: "triangular base — there are 2",
        },
        {
          preset: "rectangle",
          w: 6,
          h: 10,
          sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"],
          label: "rectangle on the 6 cm edge",
        },
        {
          preset: "rectangle",
          w: 5,
          h: 10,
          sideLabels: ["10 cm", "5 cm", "10 cm", "5 cm"],
          label: "rectangle on a 5 cm edge — there are 2",
        },
      ],
      caption: "The prism unfolded into its separate faces: two triangles (base 6 cm, dashed height 4 cm) and three rectangles, each as long as the prism (10 cm) and as wide as one triangle edge. Area every face, then add the census.",
    },
  },
  {
    n: 5, type: "mc",
    question: "Which of these shapes is a polyhedron?",
    choices: ["Cylinder", "Sphere", "Square pyramid", "Cone"], answer: "Square pyramid",
    hints: [
      "The test is about faces: which shapes have ONLY flat polygonal faces?",
      "Cross off every shape with any curved surface.",
      "One shape remains: the one built from a square and triangles.",
    ],
    wrongFeedback:
      "A polyhedron's faces are ALL polygons. The square pyramid has a square base and triangular faces - all polygons. Cylinders, cones and spheres each have curved surfaces, so they are not polyhedrons.",
  },
  {
    n: 6, type: "short",
    question: "A gift box measures 10 cm by 8 cm by 4 cm. Wrapping paper covers all six faces exactly, with no overlap. How much paper is used?",
    answer: "304 cm2", accept: ["304 cm²", "304"],
    hints: [
      "\"Covers all six faces\" is the definition of which quantity?",
      "Three face-pairs: 10 x 8, 10 x 4, 8 x 4, each doubled.",
      "160 + 80 + 64 - add them.",
    ],
    wrongFeedback:
      "Paper = surface area: 2 x (10 x 8) + 2 x (10 x 4) + 2 x (8 x 4) = 160 + 80 + 64. Count all six faces - the bottom of the box gets wrapped too.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 10,
          h: 8,
          sideLabels: ["10 cm", "8 cm", "10 cm", "8 cm"],
          label: "the 10 × 8 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 10,
          h: 4,
          sideLabels: ["10 cm", "4 cm", "10 cm", "4 cm"],
          label: "the 10 × 4 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 8,
          h: 4,
          sideLabels: ["8 cm", "4 cm", "8 cm", "4 cm"],
          label: "the 8 × 4 face — appears twice",
        },
      ],
      caption: "Wrapping paper is a surface-area census: the gift box's three face pairs, drawn separately. Each pair is doubled — the bottom of the box gets wrapped too.",
    },
  },
  {
    n: 7, type: "short",
    question: "A right rectangular prism measures 7 cm by 2 cm by 3 cm. Find its surface area.",
    answer: "82 cm2", accept: ["82 cm²", "82"],
    hints: [
      "Which three dimension pairs make the three face types?",
      "7 x 2, 7 x 3, 2 x 3 - then double each.",
      "28 + 42 + 12 - add them.",
    ],
    wrongFeedback:
      "2 x (7 x 2) + 2 x (7 x 3) + 2 x (2 x 3) = 28 + 42 + 12. Match each dimension pair once, then double.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 7,
          h: 2,
          sideLabels: ["7 cm", "2 cm", "7 cm", "2 cm"],
          label: "the 7 × 2 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 7,
          h: 3,
          sideLabels: ["7 cm", "3 cm", "7 cm", "3 cm"],
          label: "the 7 × 3 face — appears twice",
        },
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          sideLabels: ["3 cm", "2 cm", "3 cm", "2 cm"],
          label: "the 2 × 3 face — appears twice",
        },
      ],
      caption: "The three face pairs of the 7 by 2 by 3 prism, drawn separately. Match each dimension pair once, find its area, then double — every face has an identical twin.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben's problem: \"Find the surface area of a rectangular prism 4 cm by 3 cm by 5 cm.\" Ben writes: SA = (4 x 3) + (4 x 5) + (3 x 5) = 12 + 20 + 15 = 47 cm2. Find Ben's mistake and write the correct surface area.",
    answer: "94 cm2", accept: ["94 cm²", "Ben counted only 3 faces - one of each kind. Every face has an identical opposite face, so each product must be doubled: SA = 2 x 12 + 2 x 20 + 2 x 15 = 94 cm2."],
    hints: [
      "Ben's arithmetic is right; his COUNT is wrong. How many faces does a closed prism have?",
      "Compare his list (3 products) with a net of the same box (6 faces). Each of his faces has a twin he skipped.",
      "Double each of Ben's products - 24, 40, 30 - and add.",
    ],
    wrongFeedback:
      "Ben's three face areas are all correct - his census is not. A closed box has 6 faces, and he priced 3. Opposite faces are identical, so the fix is to double each of his products.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 4,
          h: 3,
          sideLabels: ["4 cm", "3 cm", "4 cm", "3 cm"],
          label: "Ben's first face — it has a twin",
        },
        {
          preset: "rectangle",
          w: 4,
          h: 5,
          sideLabels: ["4 cm", "5 cm", "4 cm", "5 cm"],
          label: "Ben's second face — it has a twin",
        },
        {
          preset: "rectangle",
          w: 5,
          h: 3,
          sideLabels: ["5 cm", "3 cm", "5 cm", "3 cm"],
          label: "Ben's third face — it has a twin",
        },
      ],
      caption: "The three faces Ben priced, drawn separately. His areas are right — but look at the labels: every one of these faces has an identical twin on the opposite side of the box, and his sum never counted the twins.",
    },
  },
  {
    n: 9, type: "short",
    question: "A net of a cube shows squares with side length 8 cm. Using the net, find the cube's surface area.",
    answer: "384 cm2", accept: ["384 cm²", "384"],
    hints: [
      "A cube net contains how many squares, all the same size?",
      "Each square: 8 x 8. The surface area is that area, six times over.",
      "6 x 64 = ? Compute it.",
    ],
    wrongFeedback:
      "The net shows all 6 faces. Each square is 8 x 8 = 64 cm2; the census is 6 faces: 6 x 64. If you got 320, one face is missing from your count.",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["8 cm", "8 cm", "8 cm", "8 cm"], areaLabel: "?", label: "one square of the net" }],
      caption: "One square from the cube's net: 8 cm by 8 cm, area ?. The net holds six squares exactly like this one — the surface area is that area, six times over.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right triangular prism: the triangular bases have base 10 cm, height 12 cm, and side lengths 13 cm, 13 cm, 10 cm. The prism's length is 7 cm. Find the total surface area.",
    answer: "372 cm2", accept: ["372 cm²", "372"],
    hints: [
      "Write the census before any numbers: 2 triangles + 3 rectangles. Which lengths pair with the prism length 7?",
      "Triangles: 1/2 x 10 x 12 each. Rectangles: 10 x 7, 13 x 7, 13 x 7.",
      "Add the four products: 120 + 70 + 91 + 91.",
    ],
    wrongFeedback:
      "Full census: 2 triangles at 1/2 x 10 x 12 = 60 each (120); rectangles 10 x 7 = 70 and 13 x 7 = 91 twice (182). 120 + 70 + 91 + 91. If your total is 312, one triangle (60) went missing; if it is 281, a 91-rectangle did.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: ["13 cm", "10 cm", "13 cm"],
          dashedHeight: { label: "12 cm" },
          label: "triangular base — there are 2",
        },
        {
          preset: "rectangle",
          w: 10,
          h: 7,
          sideLabels: ["7 cm", "10 cm", "7 cm", "10 cm"],
          label: "rectangle on the 10 cm edge",
        },
        {
          preset: "rectangle",
          w: 13,
          h: 7,
          sideLabels: ["7 cm", "13 cm", "7 cm", "13 cm"],
          label: "rectangle on a 13 cm edge — there are 2",
        },
      ],
      caption: "The full census, drawn as separate faces: two triangles (base 10 cm, dashed height 12 cm) and three rectangles, each 7 cm long — the prism's length — and as wide as one triangle edge (10, 13, 13). Five faces; miss one and the total is short.",
    },
  },
];

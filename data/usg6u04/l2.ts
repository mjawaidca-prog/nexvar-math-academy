// Lesson USG6U04 L2 - US G6 6.G.A.4 surface area from nets
import type { PracticeItem } from "../u04";
import type { USG6U04LessonData } from "./index";

export const USG6U04L2_GOAL =
  "I can find the surface area of a rectangular prism, a triangular prism and a square pyramid by adding the areas of every face in its net.";

export const USG6U04L2_VOCAB = [
  { term: "Surface area", def: "the total area of all the faces of a 3-D figure - the area its net covers, measured in square units." },
  { term: "Slant height", def: "for a pyramid, the height of one triangular face, measured along the face from the base edge to the top point. It is the height you use in the triangle area formula." },
  { term: "Square units", def: "the units of area, like square inches (in^2): each unit is a 1-by-1 square." },
];

const PRISM_FACE_AREAS = {
  kind: "polygons" as const,
  shapes: [
    { preset: "rectangle" as const, w: 5, h: 3, sideLabels: ["5", "3", "5", "3"], areaLabel: "15", label: "Front / back: 5 by 3" },
    { preset: "rectangle" as const, w: 5, h: 2, sideLabels: ["5", "2", "5", "2"], areaLabel: "10", label: "Top / bottom: 5 by 2" },
    { preset: "rectangle" as const, w: 3, h: 2, sideLabels: ["3", "2", "3", "2"], areaLabel: "6", label: "Sides: 3 by 2" },
  ],
  caption: "The three face pairs of a 5 by 3 by 2 rectangular prism: front and back are 15 square units each, top and bottom are 10 each, and the two sides are 6 each. Surface area = 30 + 20 + 12 = 62 square units.",
};

export const USG6U04L2_TEACHING: USG6U04LessonData["teaching"] = {
  workedExample:
    "Find the surface area of a rectangular prism 5 units long, 3 units wide and 2 units high by unfolding its net. The net has 6 rectangles in 3 matching pairs. Front and back: 5 x 3 = 15 each, so 2 x 15 = 30. Top and bottom: 5 x 2 = 10 each, so 2 x 10 = 20. Left and right sides: 3 x 2 = 6 each, so 2 x 6 = 12. Add every face: 30 + 20 + 12 = 62 square units. That total is the surface area - the amount of material that would cover the prism exactly. The method never changes: draw or list every face, find each area (triangles use 1/2 x base x height), and add them all. Missing a face is the classic error - the net is your checklist.",
  selfExplanation: {
    prompt: "Surface area is found by adding the face areas because...",
    choices: [
      "The net covers the solid exactly, face by face",
      "Adding is always the first operation",
      "Every solid has exactly six faces, so adding six numbers always gives the surface area of any figure",
    ],
    answer: "The net covers the solid exactly, face by face",
  },
  paired:
    "Find the surface area of a cube with side 3 units. -> Each face is 3 x 3 = 9 square units, and a cube has 6 faces: 6 x 9 = 54 square units.",
  faded:
    "\"A rectangular prism is 4 by 2 by 2. Its face pairs are: 4 x 2 = ___ (twice), 4 x 2 = ___ (twice), 2 x 2 = ___ (twice). Total: ___ square units.\" -> 8; 8; 4; 40",
  visuals: {
    workedExample: PRISM_FACE_AREAS,
  },
};

export const USG6U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the surface area of a cube with side 4 inches. Give your answer in square inches.",
    answer: "96", accept: ["96 square inches", "96 in^2"],
    hints: [
      "Each face is a square: 4 x 4.",
      "One face has area 16 square inches, and a cube has 6 faces.",
      "Multiply the face area by 6.",
    ],
    wrongFeedback:
      "Each face is 4 x 4 = 16 square inches, and there are 6 faces: 6 x 16 = 96 square inches. Counting only one face (16) or only the visible faces leaves part of the surface uncovered.",
  },
  {
    n: 2, type: "short",
    question: "Find the surface area of a rectangular prism 6 by 2 by 3 inches. Give your answer in square inches.",
    answer: "72", accept: ["72 square inches", "72 in^2"],
    hints: [
      "List the 3 face pairs from the net first.",
      "Pairs: 6 x 2 = 12, 6 x 3 = 18, 2 x 3 = 6.",
      "Double each pair's area and add: 2 x (12 + 18 + 6).",
    ],
    wrongFeedback:
      "Face pairs: 6 x 2 = 12, 6 x 3 = 18, 2 x 3 = 6. Surface area = 2 x (12 + 18 + 6) = 2 x 36 = 72 square inches. Adding the pairs only once (36) counts half the solid.",
  },
  {
    n: 3, type: "short",
    question: "A triangular prism has right-triangle bases with legs 3 cm and 4 cm and hypotenuse 5 cm. The prism is 10 cm long. Find its surface area in square centimeters.",
    answer: "132", accept: ["132 square centimeters", "132 cm^2"],
    hints: [
      "List all 5 faces: 2 triangles and 3 rectangles.",
      "Each triangle: 1/2 x 3 x 4 = 6. The rectangles run along the prism's length: 3 x 10, 4 x 10, 5 x 10.",
      "Add: triangles 6 + 6, rectangles 30 + 40 + 50.",
    ],
    wrongFeedback:
      "Triangles: 2 x (1/2 x 3 x 4) = 12. Rectangles: 3 x 10 = 30, 4 x 10 = 40, 5 x 10 = 50. Total: 12 + 30 + 40 + 50 = 132 square centimeters. Every side of the triangle gets its own rectangle - that is why there are three.",
  },
  {
    n: 4, type: "short",
    question: "A square pyramid has a base with side 6 inches. Each triangular face has base 6 inches and slant height 5 inches. Find the surface area in square inches.",
    answer: "96", accept: ["96 square inches", "96 in^2"],
    hints: [
      "List the faces: 1 square base and 4 identical triangles.",
      "Base: 6 x 6. Each triangle: 1/2 x 6 x 5.",
      "Add the base to 4 times the triangle area.",
    ],
    wrongFeedback:
      "Base: 36. Each triangle: 1/2 x 6 x 5 = 15, and 4 x 15 = 60. Total: 36 + 60 = 96 square inches. Forgetting the base (60) leaves the bottom of the pyramid uncovered.",
  },
  {
    n: 5, type: "mc",
    question: "What is the surface area of a rectangular prism 4 by 4 by 2 inches?",
    choices: ["32 square inches", "48 square inches", "64 square inches", "80 square inches"], answer: "64 square inches",
    hints: [
      "Find the 3 face pairs first.",
      "Pairs: 4 x 4 = 16, 4 x 2 = 8, 4 x 2 = 8.",
      "Double the sum of the pairs: 2 x (16 + 8 + 8).",
    ],
    wrongFeedback:
      "Face pairs sum to 16 + 8 + 8 = 32, and both faces of each pair count: 2 x 32 = 64 square inches. The choice 32 counts each pair only once - half the surface.",
  },
  {
    n: 6, type: "short",
    question: "Find the surface area of a cube with side 5 inches. Give your answer in square inches.",
    answer: "150", accept: ["150 square inches", "150 in^2"],
    hints: [
      "One face: 5 x 5 = 25 square inches.",
      "A cube has 6 identical faces.",
      "Multiply 25 by 6.",
    ],
    wrongFeedback:
      "Each face is 25 square inches and there are 6 faces: 6 x 25 = 150 square inches. The answer 25 is the area of a single face, not the whole surface.",
  },
  {
    n: 7, type: "short",
    question: "Find the surface area of a rectangular prism 8 by 3 by 2 inches. Give your answer in square inches.",
    answer: "92", accept: ["92 square inches", "92 in^2"],
    hints: [
      "List the 3 face pairs from the net.",
      "Pairs: 8 x 3 = 24, 8 x 2 = 16, 3 x 2 = 6.",
      "Double each and add: 2 x (24 + 16 + 6).",
    ],
    wrongFeedback:
      "Pairs: 24, 16 and 6 sum to 46, and doubling gives 2 x 46 = 92 square inches. Every pair has a matching opposite face - the net shows both.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah finds the surface area of a 5 by 3 by 2 prism by adding one face from each pair: 15 + 10 + 6 = 31 square units, and stops. Find Noah's mistake: what is the correct surface area?",
    answer: "62", accept: ["62 square units"],
    hints: [
      "Noah's three areas are correct - but how many faces does the prism have?",
      "Each of those faces has a matching opposite face in the net.",
      "Double Noah's sum - or add all 6 faces.",
    ],
    wrongFeedback:
      "Noah counted only 3 of the 6 faces. Each face has an identical opposite face, so the surface area is 2 x 31 = 62 square units - exactly the worked example's total. Half a net covers only half the solid.",
  },
  {
    n: 9, type: "short",
    question: "A square pyramid has a base with side 4 inches. Each triangular face has base 4 inches and slant height 3 inches. Find the surface area in square inches.",
    answer: "40", accept: ["40 square inches", "40 in^2"],
    hints: [
      "Base first: 4 x 4. Then the 4 triangles.",
      "Each triangle: 1/2 x 4 x 3 = 6.",
      "Add: base + 4 x 6.",
    ],
    wrongFeedback:
      "Base: 16. Triangles: 4 x (1/2 x 4 x 3) = 4 x 6 = 24. Total: 16 + 24 = 40 square inches. Using the full base-times-height for the triangles (12 each) forgets the 1/2 in the triangle area formula.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A triangular prism has right-triangle bases with legs 6 cm and 8 cm and hypotenuse 10 cm. The prism is 5 cm long. (a) What is the combined area of the two triangular bases? (b) What is the total surface area? Give both answers in square centimeters.",
    answer: "(a) 48 (b) 168", accept: ["48; 168", "(a) 48. (b) 168"],
    hints: [
      "(a) One triangle: 1/2 x 6 x 8 - then double it for both bases.",
      "The rectangles are 6 x 5, 8 x 5 and 10 x 5.",
      "(b) Add the bases from (a) to all three rectangles.",
    ],
    wrongFeedback:
      "(a) Each triangle is 1/2 x 6 x 8 = 24, so both bases total 48. (b) Rectangles: 30 + 40 + 50 = 120, and 48 + 120 = 168 square centimeters in all.",
  },
];

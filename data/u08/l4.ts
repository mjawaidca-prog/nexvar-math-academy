// Lesson U08 L4 - transcribed from curriculum/content/U08-L4-composite-area.md
import type { PracticeItem } from "../u04";
import type { U08LessonData } from "./index";

export const U08L4_GOAL =
  "I can find the area of a composite shape by splitting it into parallelograms and triangles I already know, finding each part's area, and adding - without counting any part twice.";

export const U08L4_VOCAB = [
  { term: "Composite shape", def: "a shape made by joining two or more simpler shapes." },
  { term: "Decompose", def: "to split a composite shape into simpler parts whose areas you can find." },
  { term: "Section", def: "one part of the split; each section is counted exactly once." },
];

export const U08L4_TEACHING: U08LessonData["teaching"] = {
  workedExample:
    "A garden plot is made of two sections joined together: a rectangle 8 m long and 5 m wide, and next to it a parallelogram with base 8 m and height 3 m (the parallelogram sits on the rectangle's 8 m side). Step 1: Decompose. The split line is the shared 8 m side. Step 2: Rectangle: 8 x 5 = 40 m2. Parallelogram: 8 x 3 = 24 m2. Step 3: The sections do not overlap, so total area = 40 + 24 = 64 m2. Say it plainly: composite area is just area, one section at a time - then add.",
  selfExplanation: {
    prompt: "Why do we add the two section areas?",
    choices: [
      "The sections together cover the whole surface exactly once, so their areas add to the total",
      "Areas are always added, even for one shape",
      "Because the total area is the sum of every side length",
    ],
    answer: "The sections together cover the whole surface exactly once, so their areas add to the total",
  },
  paired:
    "A house front: a rectangle 6 m wide and 3 m tall (walls), with a triangular roof of base 6 m and height 4 m on top. -> Walls 6 x 3 = 18 m2; roof 6 x 4 / 2 = 12 m2; total 30 m2",
  faded:
    "\"A mat: rectangle 12 cm x 5 cm plus a triangle with base 12 cm and height 2 cm. Rectangle = 60 cm2; triangle = 12 x 2 / 2 = ___ cm2; total = ___ cm2\" -> 12 cm2; 72 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 8,
          h: 5,
          sideLabels: ["8 m", "5 m", "8 m", "5 m"],
          areaLabel: "40 m²",
          label: "rectangle section",
        },
        {
          preset: "parallelogram",
          w: 8,
          h: 3,
          sideLabels: ["b = 8 m", null, null, null],
          dashedHeight: { label: "h = 3 m" },
          areaLabel: "24 m²",
          label: "parallelogram section",
        },
      ],
      caption: "The plot split along its shared 8 m side. Rectangle section: 8 × 5 = 40 m². Parallelogram section: 8 × 3 = 24 m². The sections do not overlap, so the total area is 40 + 24 = 64 m².",
    },
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 3,
          sideLabels: ["6 m", "3 m", "6 m", "3 m"],
          areaLabel: "18 m²",
          label: "walls — rectangle",
        },
        {
          preset: "scaleneTriangle",
          w: 6,
          h: 4,
          sideLabels: [null, "b = 6 m", null],
          dashedHeight: { label: "h = 4 m" },
          areaLabel: "12 m²",
          label: "roof — triangle",
        },
      ],
      caption: "The house front in its two sections. Walls: 6 × 3 = 18 m². Roof: 6 × 4 ÷ 2 = 12 m². Total: 18 + 12 = 30 m².",
    },
  },
};

export const U08L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A shape is made of a rectangle 9 cm x 5 cm joined to a triangle with base 9 cm and height 4 cm. Find the total area.",
    answer: "63 cm2", accept: ["63 cm²", "63", "63 square cm"],
    hints: [
      "How many sections, and what is each one?",
      "Shade them on the grid separately: rectangle 9 x 5; triangle sitting on its 9 cm base.",
      "45 + (9 x 4 / 2 = 18) = 63 cm2.",
    ],
    wrongFeedback:
      "Section by section: rectangle 9 x 5 = 45; triangle is half of 9 x 4 = 18. Total 45 + 18 = 63 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 9,
          h: 5,
          sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"],
          areaLabel: "?",
          label: "rectangle section",
        },
        {
          preset: "scaleneTriangle",
          w: 9,
          h: 4,
          sideLabels: [null, "b = 9 cm", null],
          dashedHeight: { label: "h = 4 cm" },
          areaLabel: "?",
          label: "triangle section",
        },
      ],
      caption: "Two sections: a 9 cm by 5 cm rectangle, and a triangle standing on the shared 9 cm base with height 4 cm. Each section's area is marked ? — find both, then add.",
    },
  },
  {
    n: 2, type: "short",
    question: "A shape is made of a parallelogram with base 6 cm and height 4 cm joined to a rectangle 6 cm x 3 cm. Find the total area.",
    answer: "42 cm2", accept: ["42 cm²", "42", "42 square cm"],
    hints: [
      "Which formulas do the two sections need?",
      "Rearrange the parallelogram to 6 x 4; the rectangle is 6 x 3 - together a 6-wide strip.",
      "24 + 18 = 42 cm2.",
    ],
    wrongFeedback:
      "Each section keeps its formula: parallelogram 6 x 4 = 24; rectangle 6 x 3 = 18. Total 42 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 6,
          h: 4,
          sideLabels: ["b = 6 cm", null, null, null],
          dashedHeight: { label: "h = 4 cm" },
          areaLabel: "?",
          label: "parallelogram section",
        },
        {
          preset: "rectangle",
          w: 6,
          h: 3,
          sideLabels: ["6 cm", "3 cm", "6 cm", "3 cm"],
          areaLabel: "?",
          label: "rectangle section",
        },
      ],
      caption: "Two sections, each 6 cm wide: a parallelogram with height 4 cm, and a rectangle 6 cm by 3 cm. Each section's area is marked ?.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A shape is a rectangle 10 cm x 6 cm with a triangle of base 10 cm and height 3 cm on top. The total area is:",
    choices: ["75 cm2", "90 cm2", "60 cm2", "45 cm2"], answer: "75 cm2",
    hints: [
      "Two sections - what is each area before you look at the options?",
      "Rectangle 60; triangle is half of a 10 x 3 parallelogram, which is 30 - so the triangle is 15.",
      "60 + 15 = 75 cm2. (Option B forgets to halve the triangle.)",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 10 x 3 / 2 = 15, not 30 - so the total is 60 + 15 = 75 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 10,
          h: 6,
          sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"],
          areaLabel: "?",
          label: "rectangle section",
        },
        {
          preset: "scaleneTriangle",
          w: 10,
          h: 3,
          sideLabels: [null, "b = 10 cm", null],
          dashedHeight: { label: "h = 3 cm" },
          areaLabel: "?",
          label: "triangle on top",
        },
      ],
      caption: "Two sections: the rectangle, 10 cm by 6 cm, and the triangle on top of it, on the shared 10 cm base with height 3 cm. Each section keeps its own formula — the triangle is still half of its parallelogram.",
    },
  },
  {
    n: 4, type: "short",
    question: "A playground is a rectangle 20 m long and 12 m wide, with a triangular end section whose base is 12 m and height is 8 m. Find the total area of the playground.",
    answer: "288 m2", accept: ["288 m²", "288", "288 square m"],
    hints: [
      "Name the two sections and their dimensions.",
      "Rectangle: 20 x 12 = 240. Triangle stands on the 12 m end: half of 12 x 8.",
      "240 + 48 = 288 m2.",
    ],
    wrongFeedback:
      "Rectangle 20 x 12 = 240; the triangular end is half of 12 x 8 = 48. Total 288 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 5,
          h: 3,
          sideLabels: ["20 m", "12 m", "20 m", "12 m"],
          areaLabel: "?",
          label: "rectangle section",
        },
        {
          preset: "scaleneTriangle",
          w: 3,
          h: 2,
          sideLabels: [null, "b = 12 m", null],
          dashedHeight: { label: "h = 8 m" },
          areaLabel: "?",
          label: "triangular end",
        },
      ],
      caption: "The playground in two sections: a rectangle 20 m by 12 m, and a triangular end standing on the 12 m side, with height 8 m. Each section's area is marked ?.",
    },
  },
  {
    n: 5, type: "short",
    question: "A dollhouse front is a rectangle 10 cm x 7 cm with a triangular roof of base 10 cm and height 6 cm. Find the total area.",
    answer: "100 cm2", accept: ["100 cm²", "100", "100 square cm"],
    hints: [
      "Walls first or roof first - either way, list both before adding.",
      "Walls 10 x 7 = 70; roof is half of 10 x 6 = 60.",
      "70 + 30 = 100 cm2.",
    ],
    wrongFeedback:
      "Walls 10 x 7 = 70; roof is half of 10 x 6 = 30. Total 100 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 10,
          h: 7,
          sideLabels: ["10 cm", "7 cm", "10 cm", "7 cm"],
          areaLabel: "?",
          label: "walls — rectangle",
        },
        {
          preset: "scaleneTriangle",
          w: 10,
          h: 6,
          sideLabels: [null, "b = 10 cm", null],
          dashedHeight: { label: "h = 6 cm" },
          areaLabel: "?",
          label: "roof — triangle",
        },
      ],
      caption: "The dollhouse front in two sections: walls 10 cm by 7 cm, and a roof on the shared 10 cm base with height 6 cm. Each section's area is marked ?.",
    },
  },
  {
    n: 6, type: "mc",
    question: "A shape joins a parallelogram of base 8 cm and height 5 cm to a triangle of base 8 cm and height 5 cm. The total area is:",
    choices: ["80 cm2", "60 cm2", "40 cm2", "100 cm2"], answer: "60 cm2",
    hints: [
      "Same base and height - are the two sections the same area?",
      "Parallelogram 40; the triangle is its matching half, 20.",
      "40 + 20 = 60 cm2. (Option A counts the triangle as a whole parallelogram.)",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 8 x 5 / 2 = 20, not 40 - so the total is 40 + 20 = 60 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 8,
          h: 5,
          sideLabels: ["b = 8 cm", null, null, null],
          dashedHeight: { label: "h = 5 cm" },
          areaLabel: "?",
          label: "parallelogram section",
        },
        {
          preset: "scaleneTriangle",
          w: 8,
          h: 5,
          sideLabels: [null, "b = 8 cm", null],
          dashedHeight: { label: "h = 5 cm" },
          areaLabel: "?",
          label: "triangle section",
        },
      ],
      caption: "Same base, 8 cm, and same height, 5 cm — but the two sections are not the same area. The triangle is the matching half of a parallelogram this size; the parallelogram section is whole.",
    },
  },
  {
    n: 7, type: "short",
    question: "A banner is a rectangle 3 m x 2 m with a triangular pennant joined along its 2 m side; the triangle's base is 2 m and its height is 1.5 m. Find the total area of fabric.",
    answer: "7.5 m2", accept: ["7.5 m²", "7.5", "7.5 square m"],
    hints: [
      "Which side do the two sections share? That is the triangle's base.",
      "Rectangle 3 x 2 = 6; triangle: half of 2 x 1.5.",
      "6 + 1.5 = 7.5 m2.",
    ],
    wrongFeedback:
      "Rectangle 3 x 2 = 6; the pennant is half of 2 x 1.5 = 1.5. Total 7.5 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          sideLabels: ["3 m", "2 m", "3 m", "2 m"],
          areaLabel: "?",
          label: "rectangle section",
        },
        {
          preset: "scaleneTriangle",
          w: 4,
          h: 3,
          sideLabels: [null, "b = 2 m", null],
          dashedHeight: { label: "h = 1.5 m" },
          areaLabel: "?",
          label: "triangular pennant",
        },
      ],
      caption: "The banner in two sections, joined along the 2 m side: a rectangle 3 m by 2 m, and the pennant — a triangle whose base is that shared 2 m side, with height 1.5 m. Each section's area is marked ?.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon computes a shape made of a rectangle 9 cm x 5 cm and a triangle with base 8 cm and height 4 cm: “Rectangle 45, triangle 8 x 4 = 32, total 77 cm2.” Find Jon's mistake and write the correct total area.",
    answer: "61 cm2",
    accept: ["61 cm²", "61", "61 square cm", "Jon forgot to halve the triangular section; triangle = 8 x 4 / 2 = 16 cm2, total = 45 + 16 = 61 cm2", "45 + 16 = 61 cm2"],
    hints: [
      "Jon's rectangle is right. Check his triangle against the L3 model - what shape is 32 cm2 the area of?",
      "8 x 4 = 32 is the whole parallelogram; the section is one matching half of it.",
      "45 + 16 = 61 cm2.",
    ],
    wrongFeedback:
      "Each section keeps its own formula inside a composite shape. The triangle is still half of its parallelogram: 8 x 4 / 2 = 16, not 32, so the correct total is 45 + 16 = 61 cm2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 9,
          h: 5,
          sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"],
          areaLabel: "45 cm²",
          label: "rectangle section",
        },
        {
          preset: "scaleneTriangle",
          w: 8,
          h: 4,
          sideLabels: [null, "b = 8 cm", null],
          dashedHeight: { label: "h = 4 cm" },
          ghostParallelogram: true,
          areaLabel: "?",
          label: "triangle section",
        },
      ],
      caption: "Jon's rectangle is right: 45 cm². His triangle is not — the 32 cm² he used is the dashed parallelogram's area, 8 cm by 4 cm, and the triangle section is one matching half of it. The triangle's area, and so the total, are marked ?.",
    },
  },
  {
    n: 9, type: "short",
    question: "A garden has two sections: a parallelogram bed with base 7 m and height 4 m, and a triangular bed with base 7 m and height 6 m. Find the total planting area.",
    answer: "49 m2", accept: ["49 m²", "49", "49 square m"],
    hints: [
      "Compute each bed separately - which one gets the / 2?",
      "Parallelogram 7 x 4 = 28; triangle is half of 7 x 6 = 42.",
      "28 + 21 = 49 m2.",
    ],
    wrongFeedback:
      "Parallelogram bed 7 x 4 = 28; triangular bed is half of 7 x 6 = 21. Total 49 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 7,
          h: 4,
          sideLabels: ["b = 7 m", null, null, null],
          dashedHeight: { label: "h = 4 m" },
          areaLabel: "?",
          label: "parallelogram bed",
        },
        {
          preset: "scaleneTriangle",
          w: 7,
          h: 6,
          sideLabels: [null, "b = 7 m", null],
          dashedHeight: { label: "h = 6 m" },
          areaLabel: "?",
          label: "triangular bed",
        },
      ],
      caption: "Two beds, both on a 7 m base: the parallelogram bed with height 4 m, and the triangular bed with height 6 m. Only one of them gets the ÷ 2. Each bed's area is marked ?.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - three sections",
    question:
      "A fairground lot is made of three sections in a row: a rectangle 15 m x 8 m, a parallelogram with base 15 m and height 4 m, and a triangle with base 15 m and height 6 m. Find the total area.",
    answer: "225 m2", accept: ["225 m²", "225", "225 square m"],
    hints: [
      "List all three sections with their formulas before calculating anything.",
      "Rectangle 15 x 8 = 120; parallelogram 15 x 4 = 60; triangle is half of 15 x 6 = 90, so 45.",
      "120 + 60 + 45 = 225 m2.",
    ],
    wrongFeedback:
      "Price each section with its own formula, then add: rectangle 15 x 8 = 120; parallelogram 15 x 4 = 60; triangle half of 15 x 6 = 45. Total: 120 + 60 + 45 = 225 m2.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 15,
          h: 8,
          sideLabels: ["15 m", "8 m", "15 m", "8 m"],
          areaLabel: "?",
          label: "rectangle section",
        },
        {
          preset: "parallelogram",
          w: 15,
          h: 4,
          sideLabels: ["b = 15 m", null, null, null],
          dashedHeight: { label: "h = 4 m" },
          areaLabel: "?",
          label: "parallelogram section",
        },
        {
          preset: "scaleneTriangle",
          w: 15,
          h: 6,
          sideLabels: [null, "b = 15 m", null],
          dashedHeight: { label: "h = 6 m" },
          areaLabel: "?",
          label: "triangle section",
        },
      ],
      caption: "Three sections in a row, all on the shared 15 m measure: a rectangle 15 m by 8 m, a parallelogram with height 4 m, and a triangle with height 6 m. List all three areas, each marked ?, before adding anything.",
    },
  },
];

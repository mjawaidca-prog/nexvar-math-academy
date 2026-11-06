// Lesson U08 L6 - transcribed from curriculum/content/U08-L6-volume-of-a-right-rectangular-prism.md
import type { PracticeItem } from "../u04";
import type { U08LessonData } from "./index";

export const U08L6_GOAL =
  "I can find the volume of a right rectangular prism by multiplying the area of its base by its height (V = l x w x h) - and I can explain why the formula works with layers.";

export const U08L6_VOCAB = [
  { term: "Right rectangular prism", def: "a box shape with rectangle faces and square corners everywhere (the \"right\" means the sides go straight up from the base)." },
  { term: "Base area", def: "the area of the bottom face, in square units (cm2 or m2)." },
  { term: "Height (of a prism)", def: "how many layers tall the prism is; the distance from the base to the top face." },
  { term: "Volume formula", def: "V = base area x height, which is the same as V = length x width x height." },
];

export const U08L6_TEACHING: U08LessonData["teaching"] = {
  workedExample:
    "A box is 5 cm long, 3 cm wide, and 4 cm high. Step 1: The base is a 5 x 3 rectangle. Its area is 5 x 3 = 15 cm2 - so one layer holds 15 cubes. Step 2: The height is 4, so there are 4 layers: 15 x 4 = 60 cubes. Step 3: V = length x width x height = 5 x 3 x 4 = 60 cm3. Say it plainly: base area x height is the layers count from L5, written as a formula.",
  selfExplanation: {
    prompt: "Why do we multiply the base area by the height?",
    choices: [
      "Each layer has the same number of cubes as the base area, and the height says how many layers there are",
      "Formulas always have three numbers in them",
      "Because taller stacks always hold more, whatever the base",
    ],
    answer: "Each layer has the same number of cubes as the base area, and the height says how many layers there are",
  },
  paired: "A prism 6 cm x 2 cm x 3 cm. -> Base area 6 x 2 = 12; V = 12 x 3 = 36 cm3",
  faded:
    "\"Base 7 cm x 2 cm, height 5 cm: base area = ___ cm2; V = ___ x 5 = ___ cm3\" -> 14 cm2; 14; 70 cm3",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 5,
      cell: "tile",
      caption: "One layer of the box: the base is 5 cm by 3 cm, so each layer holds 5 × 3 = 15 cubes. The height is 4, so there are 4 layers: V = 15 × 4 = 60 cm³.",
    },
    paired: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 6,
      cell: "tile",
      caption: "One layer: base 6 cm by 2 cm, 12 cubes per layer. The prism stacks 3 layers: V = 12 × 3 = 36 cm³.",
    },
  },
};

export const U08L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the volume of a right rectangular prism 6 cm long, 3 cm wide, and 2 cm high.",
    answer: "36 cm3", accept: ["36 cm³", "36", "36 cubic cm"],
    hints: [
      "Start with the base: what is its area?",
      "One layer holds 6 x 3 = 18 cubes; there are 2 layers.",
      "V = 6 x 3 x 2 = 36 cm3.",
    ],
    wrongFeedback:
      "Base first: 6 x 3 = 18 cubes per layer; 2 layers: V = 36 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 6,
      cell: "tile",
      caption: "One layer: 6 cubes by 3 cubes, 18 cubes. The prism is 2 layers high — count both layers.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the volume of a prism 9 cm x 4 cm x 5 cm.",
    answer: "180 cm3", accept: ["180 cm³", "180", "180 cubic cm"],
    hints: [
      "Base area first, then layers.",
      "Base: 9 x 4 = 36 cubes per layer; 5 layers.",
      "V = 36 x 5 = 180 cm3.",
    ],
    wrongFeedback:
      "Base area 9 x 4 = 36 cubes per layer; 5 layers: V = 36 x 5 = 180 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 9,
      cell: "tile",
      caption: "One layer: 9 cubes by 4 cubes, 36 cubes per layer. The prism stacks 5 layers.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The volume of a prism 7 cm x 2 cm x 3 cm is:",
    choices: ["12 cm3", "42 cm3", "21 cm3", "28 cm3"], answer: "42 cm3",
    hints: [
      "How many numbers does the volume formula multiply?",
      "Layers: base 7 x 2 = 14 cubes, stacked 3 high.",
      "V = 14 x 3 = 42 cm3. (Option A adds the dimensions; option C multiplies only two of them and mislabels.)",
    ],
    wrongFeedback:
      "Adding lengths can never give a count of cubes - and multiplying only two dimensions gives just the base area, one layer. The layers model multiplies: cubes per layer x number of layers.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 7,
      cell: "tile",
      caption: "One layer: 7 cubes by 2 cubes, 14 cubes. The prism stacks 3 layers — a volume counts every layer, not just this one, and never just the lengths added together.",
    },
  },
  {
    n: 4, type: "short",
    question: "A cereal box is 20 cm long, 8 cm wide, and 30 cm tall. What is its volume?",
    answer: "4,800 cm3", accept: ["4800 cm3", "4,800", "4800", "4,800 cm³", "4,800 cubic cm"],
    hints: [
      "Which three dimensions, and which is the height?",
      "Base layer: 20 x 8 = 160 cubes; 30 layers.",
      "V = 160 x 30 = 4,800 cm3.",
    ],
    wrongFeedback:
      "Multiply all three dimensions: 20 x 8 = 160 per layer, x 30 layers = 4,800 cm3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 5,
          h: 2,
          sideLabels: ["20 cm", "8 cm", "20 cm", "8 cm"],
          areaLabel: "?",
          label: "base of the cereal box",
        },
      ],
      caption: "The base face of the cereal box: 20 cm by 8 cm. Its area, marked ?, is the number of cubes in one layer — and the box is 30 cm tall, so there are 30 layers. (The layer itself is too big to draw cube by cube; see §c G-F2.)",
    },
  },
  {
    n: 5, type: "short",
    question: "A prism has a base area of 24 cm2 and a height of 6 cm. Find its volume.",
    answer: "144 cm3", accept: ["144 cm³", "144", "144 cubic cm"],
    hints: [
      "Do you need the base's length and width if the base area is given?",
      "Every layer holds 24 cubes; count 6 layers.",
      "V = 24 x 6 = 144 cm3.",
    ],
    wrongFeedback:
      "The base area is already the cubes per layer - no length and width needed: V = 24 x 6 = 144 cm3.",
  },
  {
    n: 6, type: "mc",
    question: "Which prism has a volume of 96 cm3?",
    choices: ["8 cm x 3 cm x 4 cm", "6 cm x 6 cm x 3 cm", "10 cm x 2 cm x 4 cm", "5 cm x 5 cm x 4 cm"], answer: "8 cm x 3 cm x 4 cm",
    hints: [
      "Compute base area x height for each.",
      "A) 24 x 4 = 96; B) 36 x 3 = 108; C) 20 x 4 = 80; D) 25 x 4 = 100.",
      "Only A equals 96 cm3.",
    ],
    wrongFeedback:
      "Compute each: 96, 108, 80, 100 - only 8 x 3 x 4 gives 96 cm3.",
  },
  {
    n: 7, type: "short",
    question: "A fish tank is 50 cm long, 25 cm wide, and 30 cm high. What is the volume of the tank?",
    answer: "37,500 cm3", accept: ["37500 cm3", "37,500", "37500", "37,500 cm³", "37,500 cubic cm"],
    hints: [
      "Base area first - 50 x 25.",
      "One layer: 1,250 cubes; 30 layers: think 1,250 x 3 = 3,750, then x 10.",
      "V = 1,250 x 30 = 37,500 cm3.",
    ],
    wrongFeedback:
      "Base 50 x 25 = 1,250 cubes per layer; 30 layers: V = 37,500 cm3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 2,
          h: 1,
          sideLabels: ["50 cm", "25 cm", "50 cm", "25 cm"],
          areaLabel: "?",
          label: "base of the fish tank",
        },
      ],
      caption: "The base face of the tank: 50 cm by 25 cm. Its area, marked ?, is the number of cubes in one layer — and the tank is 30 cm high, so there are 30 layers. (The layer itself is too big to draw cube by cube; see §c G-F2.)",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya measures a box 6 cm x 3 cm x 2 cm and says: “Its volume is 18 cm3, because 6 x 3 = 18.” Find Priya's mistake and write the correct volume.",
    answer: "36 cm3",
    accept: ["36 cm³", "36", "36 cubic cm", "Priya found only the base area - one layer; V = 18 x 2 = 36 cm3", "6 x 3 x 2 = 36 cm3"],
    hints: [
      "What does 6 x 3 actually measure - a face or the filled space?",
      "Her 18 is the number of cubes in ONE layer. How many layers does a 2 cm height make?",
      "V = 6 x 3 x 2 = 36 cm3.",
    ],
    wrongFeedback:
      "You found the base area - one layer, measured in cm2. Volume needs every layer: multiply the base area by the height.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 6,
      cell: "tile",
      caption: "This is exactly what Priya measured: ONE layer of the box, 6 cubes by 3 cubes, 18 cubes. Her 18 counts this layer only — the box is 2 cm high, so this layer repeats.",
    },
  },
  {
    n: 9, type: "short",
    question: "A storage cube (a prism with all sides equal) is 4 cm on each side. Find its volume.",
    answer: "64 cm3", accept: ["64 cm³", "64", "64 cubic cm"],
    hints: [
      "All three dimensions are the same - what are they?",
      "Layers of 4 x 4 = 16 cubes, 4 layers high.",
      "V = 16 x 4 = 64 cm3.",
    ],
    wrongFeedback:
      "All sides equal: layers of 4 x 4 = 16, stacked 4 high: V = 64 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 4,
      cell: "tile",
      caption: "One layer of the storage cube: 4 cubes by 4 cubes, 16 cubes. The cube stacks 4 layers exactly like this one.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - missing height",
    question:
      "A right rectangular prism has a volume of 240 cm3. Its base is 8 cm by 5 cm. Find its height, and check by multiplying.",
    answer: "6 cm", accept: ["6"],
    hints: [
      "This is the L2 inverse idea with layers: volume = base area x height, so which operation finds the height?",
      "Each layer holds 8 x 5 = 40 cubes; 240 cubes make how many layers?",
      "Height = 240 / 40 = 6 cm.",
    ],
    wrongFeedback:
      "Work in layers: each layer holds the base area, 8 x 5 = 40 cubes. 240 cubes / 40 per layer = 6 layers, so the height is 6 cm. Check: 40 x 6 = 240.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 8,
      cell: "tile",
      caption: "One layer: the base is 8 cubes by 5 cubes, so each layer holds 40 cubes. The prism's volume is 240 cm³ in all — the height is the number of these layers that make 240.",
    },
  },
];

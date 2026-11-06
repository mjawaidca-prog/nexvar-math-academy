// Lesson U08 L7 - transcribed from curriculum/content/U08-L7-volume-problem-solving.md
import type { PracticeItem } from "../u04";
import type { U08LessonData } from "./index";

export const U08L7_GOAL =
  "I can solve volume problems in context: comparing containers, finding how much space is left, and counting how many small cubes or boxes fit inside a bigger prism - checking that my units and my method make sense.";

export const U08L7_VOCAB = [
  { term: "Capacity", def: "the volume a container can hold when completely full." },
  { term: "Remaining volume", def: "the space left in a container: capacity minus what is already in it." },
  { term: "Fit", def: "how many times a smaller volume divides exactly into a bigger one; the small solid's dimensions must divide the big prism's dimensions evenly for a clean fit." },
];

export const U08L7_TEACHING: U08LessonData["teaching"] = {
  workedExample:
    "Box A is 6 cm x 4 cm x 3 cm. Box B is 5 cm x 5 cm x 3 cm. Which holds more, and by how much? Step 1: Never judge by one dimension - compute both volumes. Step 2: A: 6 x 4 x 3 = 72 cm3. B: 5 x 5 x 3 = 75 cm3. Step 3: B holds more, by 75 - 72 = 3 cm3. Say it plainly: comparing volumes means computing volumes, then comparing the numbers.",
  selfExplanation: {
    prompt: "Box A is longer than Box B. Why is that not enough to say A holds more?",
    choices: [
      "Volume depends on all three dimensions multiplied together, not on any single length",
      "Longer boxes always hold less",
      "Because longer boxes are always thinner",
    ],
    answer: "Volume depends on all three dimensions multiplied together, not on any single length",
  },
  paired:
    "Box C: 8 x 3 x 3. Box D: 9 x 4 x 2. -> C: 72 cm3; D: 72 cm3 - they hold exactly the same amount.",
  faded:
    "\"A bin is 10 cm x 5 cm x 4 cm, so its capacity is ___ cm3. It already holds 150 cm3 of sand, so the space left is ___ cm3.\" -> 200 cm3; 50 cm3",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 4,
          sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"],
          areaLabel: "?",
          label: "Box A base — 3 cm high",
        },
        {
          preset: "rectangle",
          w: 5,
          h: 5,
          sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"],
          areaLabel: "?",
          label: "Box B base — 3 cm high",
        },
      ],
      sharedScale: true,
      caption: "The two bases, drawn to the same scale: Box A's base is 6 cm by 4 cm, Box B's is 5 cm by 5 cm, and both boxes are 3 cm high. Never judge by one dimension — find each base area, marked ?, multiply by the 3 layers, then compare.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 8,
          h: 3,
          sideLabels: ["8 cm", "3 cm", "8 cm", "3 cm"],
          areaLabel: "?",
          label: "Box C base — 3 cm high",
        },
        {
          preset: "rectangle",
          w: 9,
          h: 4,
          sideLabels: ["9 cm", "4 cm", "9 cm", "4 cm"],
          areaLabel: "?",
          label: "Box D base — 2 cm high",
        },
      ],
      sharedScale: true,
      caption: "The two bases, drawn to the same scale: Box C's base is 8 cm by 3 cm and it stacks 3 layers; Box D's base is 9 cm by 4 cm and it stacks only 2 layers. Each volume is its base area, marked ?, times its own number of layers.",
    },
  },
};

export const U08L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Tank A is 40 cm x 20 cm x 25 cm. Tank B is 50 cm x 20 cm x 18 cm. Which tank holds more water, and by how much?",
    answer: "Tank A, by 2,000 cm3",
    accept: ["Tank A by 2,000 cm3", "A, by 2,000 cm3", "Tank A holds more, by 2,000 cm3", "Tank A, by 2000 cm3", "Tank A, by 2,000 cm³", "2,000 cm3 more for Tank A"],
    hints: [
      "What must you compute for each tank before comparing?",
      "Base areas: A is 40 x 20 = 800 per layer, 25 layers; B is 50 x 20 = 1,000 per layer, 18 layers.",
      "A = 20,000 cm3; B = 18,000 cm3; A holds 2,000 cm3 more.",
    ],
    wrongFeedback:
      "Compute both volumes first: A = 40 x 20 x 25 = 20,000 cm3; B = 50 x 20 x 18 = 18,000 cm3. Tank A holds more, by 2,000 cm3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 4,
          h: 2,
          sideLabels: ["40 cm", "20 cm", "40 cm", "20 cm"],
          areaLabel: "?",
          label: "Tank A base — 25 cm high",
        },
        {
          preset: "rectangle",
          w: 5,
          h: 2,
          sideLabels: ["50 cm", "20 cm", "50 cm", "20 cm"],
          areaLabel: "?",
          label: "Tank B base — 18 cm high",
        },
      ],
      sharedScale: true,
      caption: "The two bases, drawn to the same scale: Tank A's base is 40 cm by 20 cm with 25 layers; Tank B's base is 50 cm by 20 cm with only 18 layers. Compute each tank's volume from its base area, marked ?, before comparing.",
    },
  },
  {
    n: 2, type: "short",
    question: "A box is 10 cm x 6 cm x 5 cm. How many 1 cm cubes are needed to fill it completely?",
    answer: "300 cubes", accept: ["300"],
    hints: [
      "With 1 cm cubes, what is the count equal to?",
      "Layers of 10 x 6 = 60 cubes, 5 layers.",
      "60 x 5 = 300 cm3, so 300 cubes.",
    ],
    wrongFeedback:
      "With 1 cm cubes the count IS the volume: layers of 60, five high - 300 cubes.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 10,
      cell: "tile",
      caption: "One layer of the box: 10 cubes by 6 cubes, 60 cubes. The box is 5 layers high — with 1 cm cubes, the number of cubes that fill it is its volume in cm³.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The volume of a shipping container 5 m x 5 m x 6 m is:",
    choices: ["90 m3", "150 m3", "125 m3", "60 m3"], answer: "150 m3",
    hints: [
      "Base area x height - in which units?",
      "Base 5 x 5 = 25 m2 per layer, 6 layers.",
      "V = 25 x 6 = 150 m3. (Option C is 5 x 5 x 5 - the height swapped for a third 5.)",
    ],
    wrongFeedback:
      "Base x height in metres: 5 x 5 = 25 per layer, 6 layers - 150 m3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["5 m", "5 m", "5 m", "5 m"],
          areaLabel: "?",
          label: "base of the container — 6 m high",
        },
      ],
      caption: "The container's base face: 5 m by 5 m. Its area, marked ?, is the number of cubic metres in one layer, and the container stacks 6 layers.",
    },
  },
  {
    n: 4, type: "short",
    question: "A storage unit is 3 m long, 2 m wide, and 2.5 m high. Find its volume.",
    answer: "15 m3", accept: ["15 m³", "15", "15 cubic m"],
    hints: [
      "All lengths are in metres - what unit will the volume carry?",
      "Base: 3 x 2 = 6 m2 per layer; height 2.5 layers: 6 x 2 = 12, plus 6 x 0.5 = 3.",
      "V = 6 x 2.5 = 15 m3.",
    ],
    wrongFeedback:
      "All lengths in metres: V = 3 x 2 x 2.5 = 15 m3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          sideLabels: ["3 m", "2 m", "3 m", "2 m"],
          areaLabel: "?",
          label: "base of the storage unit",
        },
      ],
      caption: "The base face: 3 m by 2 m, so each layer holds the base area in cubic metres — the area marked ?. The unit is 2.5 m high: two full layers and one half layer.",
    },
  },
  {
    n: 5, type: "short",
    question: "A crate is 8 cm x 5 cm x 6 cm. Books already inside take up 90 cm3. How much space is left in the crate?",
    answer: "150 cm3", accept: ["150 cm³", "150", "150 cubic cm"],
    hints: [
      "Two steps: first the crate's capacity, then what?",
      "Capacity = layers of 8 x 5 = 40, six high: 240 cm3. Remaining = capacity - used.",
      "240 - 90 = 150 cm3.",
    ],
    wrongFeedback:
      "Capacity first: 8 x 5 x 6 = 240 cm3; space left = 240 - 90 = 150 cm3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 8,
      cell: "tile",
      caption: "One layer of the crate: 8 cubes by 5 cubes, 40 cubes. The crate stacks 6 layers — that total is its capacity, before you take away the 90 cm³ the books already use.",
    },
  },
  {
    n: 6, type: "mc",
    question: "How many cubes of side 2 cm (each 8 cm3) fit in a box with a volume of 96 cm3?",
    choices: ["48", "12", "96", "8"], answer: "12",
    hints: [
      "Do you divide by the cube's side (2) or by the cube's volume (8)?",
      "Each small cube takes up 8 cm3 of the 96 cm3: count groups of 8.",
      "96 / 8 = 12 cubes. (Option A divides by the side length - the classic slip.)",
    ],
    wrongFeedback:
      "Each small cube takes up 2 x 2 x 2 = 8 cm3, not 2 cm3. Divide the box's volume by the cube's volume: 96 / 8 = 12.",
  },
  {
    n: 7, type: "short",
    question: "Two boxes are shipped together. Box 1 is 7 cm x 3 cm x 4 cm and Box 2 is 6 cm x 2 cm x 2 cm. What is their combined volume?",
    answer: "108 cm3", accept: ["108 cm³", "108", "108 cubic cm"],
    hints: [
      "Can you add the dimensions, or must you add the volumes?",
      "Box 1: layers of 21, four high = 84. Box 2: layers of 12, two high = 24.",
      "84 + 24 = 108 cm3.",
    ],
    wrongFeedback:
      "Add volumes, not dimensions: Box 1 = 84 cm3, Box 2 = 24 cm3 - 108 cm3 combined.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 7,
          h: 3,
          sideLabels: ["7 cm", "3 cm", "7 cm", "3 cm"],
          areaLabel: "?",
          label: "Box 1 base — 4 cm high",
        },
        {
          preset: "rectangle",
          w: 6,
          h: 2,
          sideLabels: ["6 cm", "2 cm", "6 cm", "2 cm"],
          areaLabel: "?",
          label: "Box 2 base — 2 cm high",
        },
      ],
      sharedScale: true,
      caption: "The two bases, drawn to the same scale: Box 1's base is 7 cm by 3 cm with 4 layers; Box 2's base is 6 cm by 2 cm with 2 layers. Volumes are added — dimensions never are. Each base area is marked ?.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis, units",
    question:
      "Marco says: \"This water tank is 2 m long, 1 m wide, and 1 m high, so it holds 2 cm3 of water.\" Find Marco's mistake and state the volume correctly in m3 and in cm3.",
    answer: "2 m3 = 2,000,000 cm3",
    accept: ["2,000,000 cm3", "2000000 cm3", "2 m3 and 2,000,000 cm3", "Marco used centimetre units for a metre measurement; the volume is 2 m3 = 2,000,000 cm3"],
    hints: [
      "Check the unit first: the lengths are in metres, so the volume unit is...?",
      "Picture L5's metre cube: one m3 is a million cm3 - Marco's \"2 cm3\" would be about two sugar cubes in a whole tank.",
      "V = 2 m3 = 2,000,000 cm3.",
    ],
    wrongFeedback:
      "The unit follows the lengths: metres give m3. And 1 m3 = 1,000,000 cm3, so 2 m3 is 2,000,000 cm3 - a tank, not two sugar cubes.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 1,
      cols: 2,
      cell: "tile",
      caption: "The tank one layer high, counted in METRE cubes: 2 cubes long and 1 cube wide. Each tile here is a whole 1 m cube, not a centimetre cube — the unit follows the lengths Marco measured.",
    },
  },
  {
    n: 9, type: "short",
    question: "A water tank is 60 cm x 30 cm x 40 cm. Find its volume.",
    answer: "72,000 cm3", accept: ["72000 cm3", "72,000", "72000", "72,000 cm³", "72,000 cubic cm"],
    hints: [
      "Base area first: 60 x 30.",
      "One layer holds 1,800 cubes; 40 layers: 1,800 x 4 = 7,200, then x 10.",
      "V = 1,800 x 40 = 72,000 cm3.",
    ],
    wrongFeedback:
      "Base 60 x 30 = 1,800 per layer; 40 layers: V = 72,000 cm3.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 2,
          h: 1,
          sideLabels: ["60 cm", "30 cm", "60 cm", "30 cm"],
          areaLabel: "?",
          label: "base of the water tank",
        },
      ],
      caption: "The base face of the tank: 60 cm by 30 cm. Its area, marked ?, is the number of cubes in one layer — and the tank is 40 cm high, so there are 40 layers. (The layer itself is too big to draw cube by cube; see §c G-F2.)",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - fitting cubes",
    question:
      "How many cubes of side 2 cm fit exactly inside a box 10 cm x 6 cm x 4 cm? Show both the volume division and the edge count.",
    answer: "30 cubes",
    accept: ["30", "240 / 8 = 30 cubes; edges fit 5 x 3 x 2 = 30", "30 cubes (240 cm3 / 8 cm3 = 30)"],
    hints: [
      "First, what is the volume of ONE small cube - its side or its cube-count?",
      "Box: 10 x 6 x 4 = 240 cm3. Small cube: 2 x 2 x 2 = 8 cm3. Divide.",
      "240 / 8 = 30; check along the edges: 5 x 3 x 2 = 30.",
    ],
    wrongFeedback:
      "Divide volumes, then check along the edges: box 240 cm3, one small cube 8 cm3, 240 / 8 = 30 cubes. The edges agree: 5 x 3 x 2 = 30.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 5,
      cell: "tile",
      caption: "One layer of the box, counted in 2 cm cubes: 5 cubes fit along the 10 cm length and 3 along the 6 cm width. The box is 4 cm high, so it holds 2 layers exactly like this one.",
    },
  },
];
